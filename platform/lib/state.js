'use strict';
const {rows,one,check}=require('./db');

async function getRules(c){
  const rules=await rows(c,'SELECT id,name,level_id level,logic_mode mode,enabled,updated_at updatedAt FROM rules ORDER BY id');
  const conditions=await rows(c,'SELECT rule_id ruleId,metric,op,threshold value FROM rule_conditions ORDER BY id');
  return rules.map(r=>({...r,enabled:Boolean(r.enabled),conditions:conditions
    .filter(t=>t.ruleId===r.id).map(({metric,op,value})=>({metric,op,value}))}));
}

async function state(c,me,selected){
  const terms=await rows(c,'SELECT id,name,start_date startDate,end_date endDate,is_current as isCurrent FROM terms ORDER BY start_date DESC');
  const termId=selected===undefined?terms.find(t=>t.isCurrent)?.id:Number(selected);
  check(terms.some(t=>t.id===termId),'找不到所选学期');
  const admin=me.role==='admin',student=me.role==='student';
  const filter=admin?'':student?' AND a.student_id=?':' AND d.mentor_id=?';
  const alerts=await rows(c,`
    SELECT a.id,a.student_id studentId,a.level_id level,a.status,a.reason,a.snapshot_id snapshotId,a.cycle,
           a.created_at createdAt,a.updated_at updatedAt,a.closed_at closedAt,
           d.id assignmentId,d.mentor_id mentorId,d.measure_id measureId,d.plan,d.due_date dueDate,d.created_at assignedAt
    FROM alerts a LEFT JOIN assignments d ON d.alert_id=a.id
    WHERE a.term_id=?${filter}
    ORDER BY a.updated_at DESC,a.id DESC`,admin?[termId]:[termId,me.id]);
  const ids=alerts.map(a=>a.id);
  const owned=student?[me.id]:alerts.map(a=>a.studentId);
  const students=await rows(c,`
    SELECT s.id,u.name,s.student_no studentNo,s.class_id classId,b.name className
    FROM students s JOIN users u ON u.id=s.id JOIN classes b ON b.id=s.class_id
    WHERE u.enabled=1${admin?'':' AND s.id IN (?)'} ORDER BY s.student_no`,admin?[]:[owned.length?owned:[0]]);
  const classes=await rows(c,'SELECT id,name FROM classes WHERE id IN (?) ORDER BY id',
    [students.length?students.map(s=>s.classId):[0]]);
  const mentorIds=student?alerts.map(a=>a.mentorId):[me.id];
  const mentors=await rows(c,`SELECT m.id,u.name,m.title FROM mentors m JOIN users u ON u.id=m.id
    WHERE u.enabled=1${admin?'':' AND m.id IN (?)'} ORDER BY m.id`,admin?[]:[mentorIds.length?mentorIds:[0]]);
  const snapshots=await rows(c,`
    SELECT id,student_id studentId,gpa,failed,credits,attendance,created_at createdAt,version FROM snapshots
    WHERE term_id=?${admin?'':' AND student_id IN (?)'} ORDER BY id DESC`,
    admin?[termId]:[termId,owned.length?owned:[0]]);
  const rules=admin?await getRules(c):[];
  const scans=admin?await rows(c,'SELECT id,created_at createdAt,total,created,upgraded FROM scans WHERE term_id=? ORDER BY created_at DESC,id DESC',[termId]):[];
  const measures=await rows(c,'SELECT id,name FROM measures ORDER BY id');
  const notices=await rows(c,`
    SELECT n.id,n.title,n.content,n.alert_id alertId,n.read_at readAt,n.created_at createdAt
    FROM notices n JOIN alerts a ON a.id=n.alert_id
    WHERE n.user_id=? AND a.term_id=? ORDER BY n.created_at DESC,n.id DESC`,[me.id,termId]);
  const child=async sql=>ids.length?rows(c,sql,[ids]):[];
  // 历史证据读取扫描时保存的 JSON，避免后续编辑规则改变当初的判定理由。
  const matches=admin?(await child(`
    SELECT m.alert_id parent, m.scan_id scanId, m.snapshot_id snapshotId, m.evidence,
           sc.created_at createdAt
    FROM alert_matches m JOIN scans sc ON sc.id=m.scan_id
    WHERE m.alert_id IN (?) ORDER BY m.scan_id DESC,m.id`)).map(({evidence,...item})=>{
      const {rule,scores}=typeof evidence==='string'?JSON.parse(evidence):evidence;
      if(!Array.isArray(rule))return {...item,rule,scores};
      const [name,level,mode,conditions]=rule;
      return {...item,rule:{name,level,mode,conditions:conditions.map(([metric,op,value])=>({metric,op,value}))},scores};
    }):[];
  const events=await child(`
    SELECT e.alert_id parent,e.id,u.name actorName,e.action,e.detail,e.created_at createdAt
    FROM alert_events e JOIN users u ON u.id=e.actor_id WHERE e.alert_id IN (?) ORDER BY e.created_at,e.id`);
  const records=await child(`
    SELECT d.alert_id parent,r.id,r.content,r.progress,r.created_at createdAt
    FROM records r JOIN assignments d ON d.id=r.assignment_id WHERE d.alert_id IN (?) ORDER BY r.created_at,r.id`);
  const feedback=await child(`
    SELECT d.alert_id parent,f.id,f.content,f.rating,f.created_at createdAt
    FROM feedback f JOIN assignments d ON d.id=f.assignment_id WHERE d.alert_id IN (?) ORDER BY f.created_at,f.id`);
  const evaluations=await child(`
    SELECT d.alert_id parent,e.id,e.summary,e.score,e.created_at createdAt,
           r.decision,r.comment,r.created_at reviewedAt,u.name reviewerName
    FROM evaluations e JOIN assignments d ON d.id=e.assignment_id
    LEFT JOIN reviews r ON r.evaluation_id=e.id LEFT JOIN users u ON u.id=r.reviewer_id
    WHERE d.alert_id IN (?) ORDER BY e.created_at,e.id`);
  const goals=await child(`SELECT d.alert_id parent,g.id,g.title,g.evidence,g.completed_at completedAt
    FROM assignment_goals g JOIN assignments d ON d.id=g.assignment_id WHERE d.alert_id IN (?) ORDER BY g.id`);
  const {taskTiming}=require('./enhancements');
  const {courseDisputes}=require('./course-tools');
  const group=(list,id)=>list.filter(v=>v.parent===id).map(({parent,...rest})=>rest);
  const cases=alerts.map(({assignmentId,mentorId,measureId,plan,dueDate,assignedAt,...a})=>({
    ...a,assignment:assignmentId?{id:assignmentId,mentorId,measureId,plan,dueDate,createdAt:assignedAt}:null,
    matches:group(matches,a.id),events:group(events,a.id),records:group(records,a.id),feedback:group(feedback,a.id),evaluations:group(evaluations,a.id),goals:group(goals,a.id)
  }));
  const {today}=await one(c,'SELECT CURRENT_DATE AS today');
  for(const a of cases)a.timing=terms.find(t=>t.id===termId).isCurrent?taskTiming(a,today):[];
  let currentHitIds=[];
  if(admin&&terms.find(t=>t.id===termId).isCurrent){
    const hits=await rows(c,'CALL sp_rule_hits(?)',[termId]);
    const enabled=new Set(students.map(s=>s.id));
    currentHitIds=[...new Set(hits[0].map(hit=>hit.student_id).filter(id=>enabled.has(id)))];
  }
  return {
    me,terms:terms.map(({isCurrent,...t})=>({...t,current:Boolean(isCurrent)})),termId,
    classes,students,mentors,snapshots,rules,alerts:cases,measures,currentHitIds,
    disputes:await courseDisputes(c,termId,me),
    notices:notices.map(({readAt,...n})=>({...n,read:Boolean(readAt)})),scans
  };
}
module.exports={state,getRules};

