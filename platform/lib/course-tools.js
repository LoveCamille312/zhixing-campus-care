'use strict';
const {rows,one,insert,check}=require('./db');
const {getRules}=require('./state');

const academicMetrics={
  gpa:{label:'GPA',max:4},failed:{label:'挂科数',max:50,integer:true},
  credits:{label:'学分完成率',max:100},attendance:{label:'出勤率',max:100}
};
const compareThreshold={
  '<':(actual,value)=>actual<value,'<=':(actual,value)=>actual<=value,
  '=':(actual,value)=>actual===value,'>=':(actual,value)=>actual>=value,
  '>':(actual,value)=>actual>value
};
function academicValue(metric,value){
  const definition=academicMetrics[metric];
  check(Object.hasOwn(academicMetrics,metric)&&Number.isFinite(value)&&value>=0&&value<=definition.max&&
    (definition.integer?Number.isInteger(value):Math.abs(Math.round(value*100)-value*100)<1e-8),'指标超出允许范围');
  return value;
}
function courseId(value){
  check(Number.isSafeInteger(value)&&value>0&&value<=2147483647,'记录编号不正确');
  return value;
}
function courseText(value,label){
  check(typeof value==='string'&&value.trim()&&value.trim().length<=500,label+'必须填写，最多 500 字');
  return value.trim();
}
function academicResult(rules,scores){
  const found=rules.filter(rule=>{
    const meets=condition=>compareThreshold[condition.op](scores[condition.metric],condition.value);
    return rule.mode==='all'?rule.conditions.every(meets):rule.conditions.some(meets);
  }).sort((a,b)=>b.level-a.level||a.id-b.id);
  return {level:found[0]?.level??0,names:found.map(rule=>rule.name)};
}
async function whatIf(c,me,b){
  const term=await one(c,'SELECT id,name,start_date startDate,end_date endDate FROM terms WHERE id=?',[courseId(b.termId)]);
  check(term,'找不到所选学期',404);
  const day=b.asOf;
  check(typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&
    new Date(day).toISOString().slice(0,10)===day&&day>=term.startDate&&day<=term.endDate,'请选择所选学期内有效的截止日期');
  const rules=(await getRules(c)).filter(rule=>rule.enabled);
  const selected=rules.find(rule=>rule.id===courseId(b.ruleId));
  check(selected,'请选择一条已启用的规则',404);
  check(Array.isArray(b.thresholds)&&b.thresholds.length===selected.conditions.length,'规则条件已变化，请刷新后重试',409);
  const revised={...selected,conditions:selected.conditions.map((condition,i)=>({
    ...condition,value:academicValue(condition.metric,b.thresholds[i])
  }))};
  const trial=rules.map(rule=>rule.id===selected.id?revised:rule);
  const end=day+' 23:59:59';
  const students=await rows(c,`SELECT st.id studentId,st.student_no studentNo,u.name,cl.name className,
    s.id snapshotId,s.version,s.gpa,s.failed,s.credits,s.attendance
    FROM students st JOIN users u ON u.id=st.id JOIN classes cl ON cl.id=st.class_id
    LEFT JOIN snapshots s ON s.student_id=st.id AND s.term_id=? AND s.created_at<=?
    AND NOT EXISTS(SELECT 1 FROM snapshots newer WHERE newer.student_id=s.student_id AND newer.term_id=s.term_id
      AND newer.version>s.version AND newer.created_at<=?)
    WHERE u.enabled=1 ORDER BY st.student_no`,[term.id,end,end]);
  const counts={before:0,after:0,increase:0,decrease:0,same:0,uncollected:0,changes:0};
  const details=[];
  for(const {snapshotId,version,name,studentNo,className,studentId,...scores} of students){
    if(!snapshotId){counts.uncollected++;continue;}
    const before=academicResult(rules,scores),after=academicResult(trial,scores);
    if(before.level)counts.before++;
    if(after.level)counts.after++;
    if(after.level>before.level)counts.increase++;
    else if(after.level<before.level)counts.decrease++;
    else counts.same++;
    if(after.level!==before.level||before.names.join('\0')!==after.names.join('\0'))counts.changes++;
    details.push({name,studentNo,className,studentId,version,before,after,scores});
  }
  return {term:term.name,asOf:day,rule:revised,counts,details};
}
async function courseDisputes(c,termId,me){
  if(me.role==='mentor')return [];
  const own=me.role==='student';
  return rows(c,`SELECT d.id,d.student_id studentId,d.snapshot_id snapshotId,o.version sourceVersion,
    d.metric,d.proposed_value proposedValue,d.reason,d.status,d.created_at createdAt,
    d.review_comment reviewComment,d.reviewed_at reviewedAt,d.result_snapshot_id resultId,
    r.version resultVersion,a.name reviewerName
    FROM snapshot_disputes d JOIN snapshots o ON o.id=d.snapshot_id
    LEFT JOIN snapshots r ON r.id=d.result_snapshot_id LEFT JOIN users a ON a.id=d.reviewer_id
    WHERE d.term_id=?${own?' AND d.student_id=?':''}
    ORDER BY CASE WHEN d.status='pending' THEN 0 ELSE 1 END,d.id DESC`,own?[termId,me.id]:[termId]);
}
async function openDispute(c,me,b,current,audit){
  const termId=await current(c,courseId(b.termId));
  const snapshot=await one(c,'SELECT * FROM snapshots WHERE term_id=? AND student_id=? AND id=?',[termId,me.id,courseId(b.snapshotId)]);
  check(snapshot,'找不到本人的采集记录',404);
  const value=academicValue(b.metric,b.value);
  check(value!==snapshot[b.metric],'建议值应与所选采集记录不同');
  const reason=courseText(b.reason,'异议说明');
  const existing=await one(c,"SELECT id FROM snapshot_disputes WHERE term_id=? AND student_id=? AND metric=? AND status='pending'",[termId,me.id,b.metric]);
  check(!existing,'该指标已有待审核异议',409);
  const id=await insert(c,'snapshot_disputes',{term_id:termId,student_id:me.id,snapshot_id:snapshot.id,metric:b.metric,proposed_value:value,reason});
  await audit(c,me,'提交指标异议',academicMetrics[b.metric].label+'，来源采集 #'+snapshot.id);
  return {id};
}
async function disputeContext(c,b,current){
  const termId=await current(c,courseId(b.termId));
  const entry=await one(c,`SELECT d.*,s.version sourceVersion,s.gpa sourceGpa,s.failed sourceFailed,s.credits sourceCredits,
    s.attendance sourceAttendance FROM snapshot_disputes d JOIN snapshots s ON s.id=d.snapshot_id
    WHERE d.id=? AND d.term_id=?`,[courseId(b.disputeId),termId]);
  check(entry,'找不到该异议',404);
  check(entry.status==='pending','这条异议已审核',409);
  const latest=await one(c,'SELECT * FROM v_latest_snapshot WHERE term_id=? AND student_id=?',[termId,entry.student_id]);
  check(latest,'未找到该学生的最新采集记录',409);
  return {entry,latest};
}
async function previewDispute(c,me,b,current){
  const {entry,latest}=await disputeContext(c,b,current);
  const rules=(await getRules(c)).filter(rule=>rule.enabled);
  const {metric,proposed_value:proposed}=entry;
  const source=entry['source'+metric[0].toUpperCase()+metric.slice(1)];
  const after=academicResult(rules,{...latest,[metric]:proposed});
  const active=await one(c,"SELECT level_id,status FROM alerts WHERE student_id=? AND term_id=? ORDER BY cycle DESC LIMIT 1",[entry.student_id,entry.term_id]);
  const impact=!after.level?'更正后不再命中当前规则。已有工单仍需按原流程处理。':
    active?.status==='closed'?'更正后仍命中规则，下一次检测可能生成新一轮预警。':
    !active?'更正后命中规则，下一次检测将生成预警。':
    after.level>active.level_id?'更正后命中更高等级，下一次检测将升级工单。':'更正后仍命中规则，已有工单继续处理。';
  return {latestId:latest.id,latestVersion:latest.version,sourceVersion:entry.sourceVersion,source,latest:latest[metric],proposed,
    before:academicResult(rules,latest),after,impact};
}
async function resolveDispute(c,me,b,current,audit){
  const {entry,latest}=await disputeContext(c,b,current);
  check(['approved','rejected'].includes(b.decision),'请选择审核结果');
  const reason=courseText(b.comment,'审核意见');
  let resultId=null,nextVersion=null;
  if(b.decision==='approved'){
    check(courseId(b.latestId)===latest.id,'审核期间又录入了新的数据，请重新打开审核',409);
    check(entry.proposed_value!==latest[entry.metric],'最新采集已经是建议值，可说明情况后驳回重复更正',409);
    const metrics=Object.fromEntries(Object.keys(academicMetrics).map(k=>[k,latest[k]]));
    metrics[entry.metric]=entry.proposed_value;
    nextVersion=latest.version+1;
    resultId=await insert(c,'snapshots',{term_id:entry.term_id,student_id:entry.student_id,version:nextVersion,created_by:me.id,...metrics});
    await rows(c,"UPDATE snapshot_disputes SET status='approved',reviewer_id=?,review_comment=?,reviewed_at=NOW(),result_snapshot_id=? WHERE id=?",
      [me.id,reason,resultId,entry.id]);
  }else{
    await rows(c,"UPDATE snapshot_disputes SET status='rejected',reviewer_id=?,review_comment=?,reviewed_at=NOW() WHERE id=?",
      [me.id,reason,entry.id]);
  }
  await audit(c,me,'审核指标异议','异议 #'+entry.id+' · '+(b.decision==='approved'?'采纳，更正采集 #'+resultId:'驳回'));
  return {resultId,version:nextVersion};
}
module.exports={whatIf,courseDisputes,openDispute,previewDispute,resolveDispute};

