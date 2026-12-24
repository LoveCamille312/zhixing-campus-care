'use strict';
const {rows,one,insert,check}=require('./db');
const {getRules}=require('./state');

function csvRecords(text){
  check(typeof text==='string'&&text.length<=24000,'请上传不超过 24,000 字符的 CSV');
  const source=text.replace(/^\uFEFF/,'');
  const result=[];
  let cells=[],field='',quoted=false,afterQuote=false,line=1,startLine=1;
  const endField=()=>{cells.push(field.trim());field='';afterQuote=false;};
  const endRow=()=>{endField();if(cells.some(Boolean))result.push({line:startLine,cells});cells=[];};
  for(let i=0;i<source.length;i++){
    let ch=source[i];
    if(ch==='\r'){ if(source[i+1]==='\n')i++;ch='\n'; }
    if(quoted){
      if(ch==='"'){
        if(source[i+1]==='"'){field+='"';i++;}
        else {quoted=false;afterQuote=true;}
      }else {field+=ch;if(ch==='\n')line++;}
    }else if(ch===','){endField();}
    else if(ch==='\n'){endRow();startLine=++line;}
    else if(ch==='"'){
      check(!afterQuote&&!field,'第 '+line+' 行引号位置有误');
      quoted=true;
    }else{
      check(!afterQuote||ch===' '||ch==='\t','第 '+line+' 行引号后有多余内容');
      if(!afterQuote)field+=ch;
    }
  }
  check(!quoted,'第 '+startLine+' 行引号未闭合');
  endRow();
  check(result.length>=2&&result.length<=121,'CSV 需包含表头和 1 至 120 条指标记录');
  return result;
}

const metricMap=[
  ['gpa','GPA',4],['failed','挂科数',50],['credits','学分完成率',100],['attendance','出勤率',100]
];
const lc=s=>s.toLowerCase();
const hashPlan=async data=>{
  const buffer=await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(data)));
  return [...new Uint8Array(buffer)].map(value=>value.toString(16).padStart(2,'0')).join('');
};
async function importPlan(c,term,text){
  const [header,...records]=csvRecords(text);
  const aliases=[['学号','studentno','student_no'],['gpa','平均绩点'],['挂科数','failed'],['学分完成率','credits'],['出勤率','attendance']];
  const columns=aliases.map(names=>header.cells.findIndex(value=>names.includes(lc(value))));
  check(columns.every(i=>i>=0)&&new Set(header.cells.map(lc)).size===header.cells.length,'CSV 表头需包含学号、GPA、挂科数、学分完成率和出勤率，字段不可重复');
  const students=await rows(c,
    'SELECT s.id,s.student_no studentNo,u.name FROM students s JOIN users u ON u.id=s.id WHERE u.enabled=1');
  const byNo=new Map(students.map(s=>[lc(s.studentNo),s]));
  const latest=await rows(c,'SELECT * FROM v_latest_snapshot WHERE term_id=?',[term]);
  const prior=new Map(latest.map(s=>[s.student_id,s]));
  const seen=new Set();
  const preview=records.map(({line,cells})=>{
    const studentNo=cells[columns[0]]||'';
    const key=lc(studentNo), student=byNo.get(key);
    const row={line,studentNo,studentId:student?.id,name:student?.name,values:{}};
    const errors=[];
    if(cells.length!==header.cells.length)errors.push('列数与表头不一致');
    if(!student)errors.push('学号不存在或账号已停用');
    if(seen.has(key))errors.push('文件内学号重复');
    seen.add(key);
    for(const [i,[metric,label,max]] of metricMap.entries()){
      const raw=cells[columns[i+1]]??'';
      const value=Number(raw);
      if(!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(raw)||value>max||(metric==='failed'&&!Number.isInteger(value))){
        errors.push(label+'须在 0–'+max+(metric==='failed'?'，且为整数':'，最多两位小数'));
      }else row.values[metric]=value;
    }
    if(errors.length)return {...row,kind:'error',errors};
    const last=prior.get(student.id);
    const same=last&&metricMap.every(([name])=>last[name]===row.values[name]);
    return {...row,kind:same?'same':last?'update':'new',previousId:last?.id??null,version:same?last.version:(last?.version??0)+1};
  });
  return {rows:preview,token:await hashPlan([term,preview])};
}

async function scanPlan(c,term,hits){
  const definitions=await getRules(c);
  const rules=new Map(definitions.map(r=>[r.id,r]));
  const indicators=await rows(c,'SELECT code,name,unit FROM indicators');
  const metrics=new Map(indicators.map(m=>[m.code,m]));
  const students=await rows(c,
    'SELECT s.id,u.name,s.student_no studentNo FROM students s JOIN users u ON u.id=s.id WHERE u.enabled=1 ORDER BY s.id');
  const snapshots=await rows(c,'SELECT * FROM v_latest_snapshot WHERE term_id=? ORDER BY student_id',[term]);
  const latest=new Map(snapshots.map(s=>[s.student_id,s]));
  const previous=await rows(c,'SELECT id,student_id,cycle,status,level_id,snapshot_id,closed_snapshot_id,closed_at FROM alerts WHERE term_id=? ORDER BY cycle,id',[term]);
  const cases=new Map(previous.map(a=>[a.student_id,a]));
  const matches=new Map();
  for(const hit of hits){
    if(!matches.has(hit.student_id))matches.set(hit.student_id,[]);
    matches.get(hit.student_id).push(rules.get(hit.rule_id));
  }
  const items=[];
  for(const student of students){
    const snapshot=latest.get(student.id);
    if(!snapshot){items.push({name:student.name,studentNo:student.studentNo,studentId:student.id,kind:'missing'});continue;}
    const matched=matches.get(student.id);
    if(!matched?.length)continue;
    const [rule]=matched;
    const prior=cases.get(student.id);
    const scores=Object.fromEntries(metricMap.map(([metric])=>[metric,snapshot[metric]]));
    const reason=rule.name+'（'+[...new Set(rule.conditions.map(x=>x.metric))].map(code=>{
      const m=metrics.get(code);
      return m.name+' '+scores[code]+m.unit;
    }).join('、')+'）';
    let kind='new';
    if(prior?.status==='closed'){
      const fresh=prior.closed_snapshot_id==null
        ? snapshot.id>prior.snapshot_id && snapshot.created_at>prior.closed_at
        : snapshot.id>prior.closed_snapshot_id;
      kind=fresh?'recurrence':'unchanged';
    }else if(prior){ kind=prior.level_id<rule.level?'upgrade':'unchanged'; }
    items.push({kind,studentId:student.id,studentNo:student.studentNo,name:student.name,
      alertId:prior?.id??null,previousStatus:prior?.status??null,cycle:prior?.cycle??0,level:rule.level,
      snapshotId:snapshot.id,version:snapshot.version,reason,scores,rules:matched});
  }
  const count=kind=>items.filter(x=>x.kind===kind).length;
  return {items,total:students.length-count('missing'),hit:items.length-count('missing'),missing:count('missing'),
    created:count('new'),reopened:count('recurrence'),upgraded:count('upgrade'),unchanged:count('unchanged'),
    token:await hashPlan([term,students.map(s=>[s.id,latest.get(s.id)?.id]),definitions,items])};
}

function taskTiming(a,today){
  const due=a.assignment?.dueDate;
  if(a.status!=='active'||!due)return [];
  const days=Math.round((Date.parse(due)-Date.parse(today))/864e5);
  const last=(a.records.at(-1)?.createdAt||a.assignment.createdAt).slice(0,10);
  const gap=Math.floor((Date.parse(today)-Date.parse(last))/864e5);
  return [...(days<0?['late']:days<=3?['soon']:[]),...(gap>=7?['stale']:[])];
}

async function reportSummary(c,termId){
  const terms=await rows(c,'SELECT id,name,end_date endDate,is_current currentFlag FROM terms ORDER BY start_date DESC');
  check(terms.some(t=>t.id===termId),'找不到所选学期');
  const {today}=await one(c,'SELECT CURRENT_DATE AS today');
  const cases=await rows(c,
    'SELECT a.id,a.term_id termId,a.status,a.cycle,s.class_id classId,d.due_date dueDate,d.created_at assignedAt,'+
    ' (SELECT MIN(r.created_at) FROM records r WHERE r.assignment_id=d.id) firstRecord,'+
    ' (SELECT MIN(e.created_at) FROM evaluations e WHERE e.assignment_id=d.id) firstEvaluation,'+
    ' before_s.gpa beforeGpa, after_s.gpa afterGpa, before_s.attendance beforeAttendance, after_s.attendance afterAttendance'+
    ' FROM alerts a JOIN students s ON s.id=a.student_id LEFT JOIN assignments d ON d.alert_id=a.id'+
    ' JOIN snapshots before_s ON before_s.id=COALESCE(a.initial_snapshot_id,(SELECT h.snapshot_id FROM alert_matches h WHERE h.alert_id=a.id ORDER BY h.scan_id,h.id LIMIT 1),a.snapshot_id)'+
    ' LEFT JOIN snapshots after_s ON after_s.id=COALESCE(a.closed_snapshot_id,(SELECT v.id FROM snapshots v WHERE v.student_id=a.student_id AND v.term_id=a.term_id AND v.created_at<=a.closed_at ORDER BY v.version DESC LIMIT 1))'+
    ' ORDER BY a.id');
  const classes=await rows(c,'SELECT id,name FROM classes ORDER BY name');
  function summarise(cases,asOf){
    const assigned=cases.filter(a=>a.assignedAt);
    const finished=cases.filter(a=>a.status==='closed'&&a.afterGpa!=null);
    const hours=assigned.filter(a=>a.firstRecord&&a.firstRecord>=a.assignedAt)
      .map(a=>(Date.parse(a.firstRecord.replace(' ','T')+'+08:00')-Date.parse(a.assignedAt.replace(' ','T')+'+08:00'))/36e5);
    const late=assigned.filter(a=>(a.firstEvaluation?.slice(0,10)??asOf)>a.dueDate);
    const avg=values=>values.length?Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(2)):null;
    return {cases:cases.length,assigned:assigned.length,closed:cases.filter(a=>a.status==='closed').length,
      late:late.length,lateRate:assigned.length?Math.round(late.length*1000/assigned.length)/10:null,
      firstResponseHours:avg(hours),responseSample:hours.length,paired:finished.length,
      gpaDelta:avg(finished.map(a=>a.afterGpa-a.beforeGpa)),
      attendanceDelta:avg(finished.map(a=>a.afterAttendance-a.beforeAttendance)),
      ids:cases.map(a=>a.id),lateIds:late.map(a=>a.id),
      responseIds:assigned.filter(a=>a.firstRecord&&a.firstRecord>=a.assignedAt).map(a=>a.id),pairedIds:finished.map(a=>a.id)};
  }
  const classGroups=classes.map(cls=>{
    const term=terms.find(t=>t.id===termId);
    return {id:cls.id,name:cls.name,...summarise(cases.filter(a=>a.termId===termId&&a.classId===cls.id),term.currentFlag?today:term.endDate)};
  });
  return {classes:classGroups,terms:terms.map(t=>({id:t.id,name:t.name,...summarise(cases.filter(a=>a.termId===t.id),t.currentFlag?today:t.endDate)}))};
}
module.exports={hashPlan,importPlan,scanPlan,taskTiming,reportSummary};

