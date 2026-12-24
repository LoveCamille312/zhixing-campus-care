'use strict';
const {rows,one,insert,check}=require('./db');
const {importPlan,scanPlan,reportSummary}=require('./enhancements');
const {whatIf,openDispute,previewDispute,resolveDispute}=require('./course-tools');
const levels=['','黄色','橙色','红色'];

function text(value,label,length=500){
  check(typeof value==='string'&&value.trim().length>0&&value.trim().length<=length,
    label+'不能为空且最多 '+length+' 字');
  return value.trim();
}
function numeric(n,label,min,max,integer=false){
  check(Number.isFinite(n)&&n>=min&&n<=max&&
    (integer?Number.isInteger(n):Math.abs(Math.round(n*100)-n*100)<1e-8),
    label+'应为 '+min+' 到 '+max+' 的'+(integer?'整数':'数值，最多两位小数'));
  return n;
}
const id=n=>numeric(n,'编号',1,2147483647,true);
const audit=(c,me,action,detail)=>insert(c,'audit_logs',{actor_id:me.id,action,detail});
const event=(c,me,alert_id,action,detail)=>insert(c,'alert_events',{actor_id:me.id,alert_id,action,detail});
async function notify(c,alert_id,targets,title,content) {
  for(const user_id of new Set(targets)){
    if(user_id==='admin'){
      await rows(c,"INSERT INTO notices(user_id,alert_id,title,content) SELECT id,?,?,? FROM users WHERE role='admin' AND enabled=1",
        [alert_id,title,content]);
    }else if(user_id) await insert(c,'notices',{user_id,alert_id,title,content});
  }
}
// 规则变更、快照和扫描都通过同一学期行串行化，批次内不混合两个规则版本。
async function current(c,termId) {
  const term=await one(c,'SELECT id FROM terms WHERE is_current=1 FOR UPDATE');
  check(term && (termId===undefined||term.id===id(termId)),'仅当前学期允许写入',409);
  return term.id;
}
async function saveRule(c,me,b){
  const name=text(b.name,'规则名称',60);
  const level_id=numeric(b.level,'预警等级',1,3,true);
  check(['all','any'].includes(b.mode)&&typeof b.enabled==='boolean','组合方式或启用标记不正确');
  check(Array.isArray(b.conditions)&&b.conditions.length>=1&&b.conditions.length<=8,'请设置 1 至 8 个条件');
  await current(c);
  const metrics=await rows(c,'SELECT code,name,max_value FROM indicators');
  const conditions=b.conditions.map(t=>{
    const metric=metrics.find(m=>m.code===t?.metric);
    check(metric&&['<','<=','=','>=','>'].includes(t.op),'指标或运算符不正确');
    const threshold=numeric(t.value,metric.name+'阈值',0,metric.max_value,t.metric==='failed');
    return {metric:metric.code,op:t.op,threshold};
  });
  let rule_id=b.id;
  const data={name,level_id,logic_mode:b.mode,enabled:b.enabled};
  if(rule_id==null){
    rule_id=await insert(c,'rules',data);
  }else{
    check(await one(c,'SELECT id FROM rules WHERE id=? FOR UPDATE',[id(rule_id)]),'规则不存在',404);
    await rows(c,'UPDATE rules SET ?,updated_at=NOW() WHERE id=?',[data,rule_id]);
    await rows(c,'DELETE FROM rule_conditions WHERE rule_id=?',[rule_id]);
  }
  for(const t of conditions) await insert(c,'rule_conditions',{rule_id,...t});
  await audit(c,me,'保存规则',name+' #'+rule_id+'，'+conditions.length+' 个条件');
  return {id:rule_id};
}
async function toggleRule(c,me,b){
  check(typeof b.enabled==='boolean','请指定启用状态');
  await current(c);
  const rule=await one(c,'SELECT name FROM rules WHERE id=? FOR UPDATE',[id(b.id)]);
  check(rule,'规则不存在',404);
  await rows(c,'UPDATE rules SET enabled=? WHERE id=?',[b.enabled,b.id]);
  await audit(c,me,b.enabled?'启用规则':'停用规则',rule.name);
}
async function snapshot(c,me,b){
  const term_id=await current(c,id(b.termId));
  const student_id=id(b.studentId);
  check(await one(c,'SELECT id FROM students WHERE id=?',[student_id]),'学生不存在',404);
  const values={
    failed:numeric(b.failed,'挂科数',0,50,true),gpa:numeric(b.gpa,'GPA',0,4),
    credits:numeric(b.credits,'学分完成率',0,100),attendance:numeric(b.attendance,'出勤率',0,100)
  };
  const last=await one(c,'SELECT version FROM v_latest_snapshot WHERE term_id=? AND student_id=?',[term_id,student_id]);
  const version=(last?.version||0)+1;
  const snapshotId=await insert(c,'snapshots',{term_id,student_id,created_by:me.id,version,...values});
  await audit(c,me,'新增快照','学生 #'+student_id+'，学期 #'+term_id+'，版本 '+version);
  return {id:snapshotId,version};
}

async function importSnapshots(c,me,b){
  const term_id=await current(c,id(b.termId));
  const plan=await importPlan(c,term_id,b.csv);
  const count=kind=>plan.rows.filter(row=>row.kind===kind).length;
  const totals={added:count('new'),changed:count('update'),unchanged:count('same'),errors:count('error')};
  if(!b.token)return {...plan,...totals};
  check(plan.token===b.token,'指标在预览后发生变化，请重新预览',409);
  check(totals.errors===0,'请修正 CSV 中的错误后再提交',409);
  const changed=plan.rows.filter(row=>row.kind==='new'||row.kind==='update');
  for(const row of changed){
    await insert(c,'snapshots',{term_id,student_id:row.studentId,created_by:me.id,version:row.version,...row.values});
  }
  if(changed.length)await audit(c,me,'批量导入指标','学期 #'+term_id+'，新增 '+totals.added+'，更新 '+totals.changed);
  return totals;
}

async function detect(c,me,b,preview){
  const term_id=await current(c,id(b.termId));
  const [hits]=await rows(c,'CALL sp_rule_hits(?)',[term_id]);
  const plan=await scanPlan(c,term_id,hits);
  if(preview)return plan;
  if(b.token!==undefined)check(plan.token===b.token,'规则或指标已变化，请重新预览检测',409);
  const scan_id=await insert(c,'scans',{term_id,created_by:me.id,total:plan.total,created:plan.created+plan.reopened,upgraded:plan.upgraded});
  const actionable=plan.items.filter(row=>['new','recurrence','upgrade'].includes(row.kind));
  for(const row of actionable){
    const {studentId,level,snapshotId,reason,scores}=row;
    let alertId=row.alertId,mentorId=null;
    if(row.kind==='upgrade'){
      const a=await lockAlert(c,me,{alertId},['pending','active','review']);
      mentorId=a.mentor;
      if(a.status==='review'){
        const evaluation=await pendingEval(c,a.assignmentId);
        await insert(c,'reviews',{evaluation_id:evaluation.id,reviewer_id:me.id,decision:'reject',comment:'扫描发现更高级别风险，自动退回继续帮扶。'});
      }
      await rows(c,"UPDATE alerts SET snapshot_id=?,level_id=?,reason=?,updated_at=NOW(),status=CASE WHEN status='review' THEN 'active' ELSE status END WHERE id=?",
        [snapshotId,level,reason,alertId]);
    }else{
      alertId=await insert(c,'alerts',{term_id,student_id:studentId,snapshot_id:snapshotId,initial_snapshot_id:snapshotId,level_id:level,reason,cycle:row.cycle+1});
    }
    for(const rule of row.rules){
      await insert(c,'alert_matches',{alert_id:alertId,scan_id,snapshot_id:snapshotId,rule_id:rule.id,evidence:JSON.stringify({rule,scores})});
    }
    const title={upgrade:'预警升级',recurrence:'同学期再次预警',new:'生成预警'}[row.kind];
    const detail=levels[level]+'预警 · '+reason+(row.kind==='recurrence'?' · 上一轮工单 #'+row.alertId:'')+
      (row.previousStatus==='review'?' · 原解除申请已退回':'');
    await event(c,me,alertId,title,detail);
    await notify(c,alertId,[studentId,mentorId,'admin'],title,row.name+' · '+detail);
  }
  await audit(c,me,'执行扫描','批次 #'+scan_id+'，检测 '+plan.total+' 人，新增 '+plan.created+'，复发 '+plan.reopened+'，升级 '+plan.upgraded);
  return {total:plan.total,created:plan.created+plan.reopened,reopened:plan.reopened,upgraded:plan.upgraded,hit:plan.hit,missing:plan.missing};
}

async function sendReminder(c,me,b){
  const a=await lockAlert(c,me,b,['active']);
  const {today}=await one(c,'SELECT CURRENT_DATE AS today');
  check(!await one(c,"SELECT id FROM alert_events WHERE alert_id=? AND action='催办帮扶' AND SUBSTR(created_at,1,10)=?",[a.id,today]),'今天已经发过催办提醒',409);
  const message=text(b.message,'提醒内容',300);
  await event(c,me,a.id,'催办帮扶',message);
  await notify(c,a.id,[a.mentor],'帮扶任务提醒',a.name+' · '+message);
}

async function saveGoal(c,me,b){
  check(me.role==='admin'||me.role==='mentor','没有管理帮扶目标的权限',403);
  const a=await lockAlert(c,me,b,['active']);
  if(b.goalId==null){
    const {n}=await one(c,'SELECT COUNT(*) n FROM assignment_goals WHERE assignment_id=?',[a.assignmentId]);
    check(n<12,'每个帮扶任务最多有 12 项阶段目标',409);
    const title=text(b.title,'阶段目标',100);
    await insert(c,'assignment_goals',{assignment_id:a.assignmentId,title});
    await event(c,me,a.id,'新增阶段目标',title);
    await notify(c,a.id,[a.student_id],'新增帮扶目标',title);
    return;
  }
  const goal=await one(c,'SELECT id,title,completed_at FROM assignment_goals WHERE id=? AND assignment_id=?',[id(b.goalId),a.assignmentId]);
  check(goal,'阶段目标不存在',404);
  check(typeof b.done==='boolean'&&b.done!==Boolean(goal.completed_at),'阶段目标状态已更新，请刷新',409);
  const note=text(b.note,b.done?'完成依据':'重新开启原因',300);
  await rows(c,'UPDATE assignment_goals SET evidence=?,completed_at=CASE WHEN ?=1 THEN NOW() ELSE NULL END WHERE id=?',
    [note,+b.done,goal.id]);
  const action=b.done?'完成阶段目标':'重新开启阶段目标';
  await event(c,me,a.id,action,goal.title+' · '+note);
  await notify(c,a.id,[a.student_id],action,goal.title);
}


async function lockAlert(c,me,b,allowed) {
  const a=await one(c,'SELECT id,student_id,level_id,term_id,status,snapshot_id FROM alerts WHERE id=? FOR UPDATE',[id(b.alertId)]);
  check(a,'预警单不存在',404);
  const d=await one(c,'SELECT id,mentor_id FROM assignments WHERE alert_id=? FOR UPDATE',[a.id]);
  check(me.role==='admin'||(me.role==='student'?me.id===a.student_id:me.id===d?.mentor_id),'无权处理其他人的预警单',403);
  check(await one(c,'SELECT id FROM terms WHERE id=? AND is_current=1',[a.term_id]),'往期预警已归档',409);
  check(allowed.includes(a.status),'当前状态不允许此操作，请刷新后重试',409);
  const {name}=await one(c,'SELECT name FROM users WHERE id=?',[a.student_id]);
  return {...a,name,assignmentId:d?.id,mentor:d?.mentor_id};
}
async function pendingEval(c,assignmentId){
  const ev=await one(c,`SELECT e.id FROM evaluations e LEFT JOIN reviews r ON r.evaluation_id=e.id
    WHERE e.assignment_id=? AND r.id IS NULL ORDER BY e.id DESC LIMIT 1 FOR UPDATE`,[assignmentId]);
  check(ev,'未找到待审批的申请',409);
  return ev;
}
async function assign(c,me,b){
  const a=await lockAlert(c,me,b,['pending']);
  const mentor=await one(c,'SELECT m.id,u.name FROM mentors m JOIN users u ON u.id=m.id WHERE m.id=? AND u.enabled=1',[id(b.mentorId)]);
  const measure=await one(c,'SELECT id,name FROM measures WHERE id=?',[id(b.measureId)]);
  check(mentor&&measure,'帮扶人或措施不存在');
  const day=b.dueDate;
  const today=(await one(c,'SELECT CURRENT_DATE AS today')).today;
  check(typeof day==='string'&&/^\d{4}-\d\d-\d\d$/.test(day)&&Number.isFinite(Date.parse(day))&&
        new Date(day).toISOString().slice(0,10)===day&&day>=today,'请填写有效的截止日期，不能早于今天');
  const plan=text(b.plan,'帮扶计划');
  await insert(c,'assignments',{alert_id:a.id,mentor_id:mentor.id,measure_id:measure.id,assigned_by:me.id,plan,due_date:day});
  await rows(c,"UPDATE alerts SET status='active' WHERE id=?",[a.id]);
  const detail=mentor.name+' · '+measure.name+'，截止 '+day;
  await event(c,me,a.id,'派发帮扶',detail);
  await notify(c,a.id,[a.student_id,mentor.id],'已安排帮扶',a.name+' · '+detail);
}
async function escalate(c,me,b){
  const a=await lockAlert(c,me,b,['pending','active']);
  check(a.level_id<3,'已达最高预警等级',409);
  const reason=text(b.reason,'升级原因');
  await rows(c,'UPDATE alerts SET level_id=level_id+1,reason=? WHERE id=?',[reason,a.id]);
  const detail=levels[a.level_id]+' → '+levels[a.level_id+1]+' · '+reason;
  await event(c,me,a.id,'预警升级',detail);
  await notify(c,a.id,[a.student_id,a.mentor],'预警升级',a.name+' · '+detail);
}
async function record(c,me,b){
  const a=await lockAlert(c,me,b,['active']);
  const content=text(b.content,'跟踪内容'),progress=numeric(b.progress,'进度',0,100,true);
  await insert(c,'records',{assignment_id:a.assignmentId,content,progress});
  await rows(c,'UPDATE alerts SET updated_at=NOW() WHERE id=?',[a.id]);
  await event(c,me,a.id,'更新记录',content);
  await notify(c,a.id,[a.student_id],'帮扶进度更新',me.name+' · '+content);
}
async function feedback(c,me,b){
  const a=await lockAlert(c,me,b,['active','review']);
  const content=text(b.content,'反馈内容'),rating=numeric(b.rating,'评分',1,5,true);
  await insert(c,'feedback',{assignment_id:a.assignmentId,content,rating});
  await rows(c,'UPDATE alerts SET updated_at=NOW() WHERE id=?',[a.id]);
  await event(c,me,a.id,'学生反馈',content);
  await notify(c,a.id,[a.mentor],'收到学生反馈',me.name+' · '+content);
}
async function evaluate(c,me,b){
  const a=await lockAlert(c,me,b,['active']);
  const summary=text(b.summary,'评估说明'),score=numeric(b.score,'效果评分',0,100,true);
  check(await one(c,'SELECT id FROM records WHERE assignment_id=? LIMIT 1',[a.assignmentId]),'请先填写至少一次跟踪记录',409);
  const evaluationId=await insert(c,'evaluations',{assignment_id:a.assignmentId,score,summary});
  await rows(c,"UPDATE alerts SET status='review' WHERE id=?",[a.id]);
  await event(c,me,a.id,'申请解除',summary);
  await notify(c,a.id,['admin',a.student_id],'解除申请待审核',a.name+' · '+summary);
  return {evaluationId};
}
async function review(c,me,b){
  await current(c);
  const a=await lockAlert(c,me,b,['review']);
  const decision=b.decision,comment=text(b.comment,'审批意见');
  check(['approve','reject'].includes(decision),'审批决定不正确');
  const ev=await pendingEval(c,a.assignmentId);
  check(ev.id===id(b.evaluationId),'申请记录不匹配或已被处理，请刷新重试',409);
  await insert(c,'reviews',{evaluation_id:ev.id,reviewer_id:me.id,decision,comment});
  const approved=decision==='approve';
  const last=approved?await one(c,'SELECT id FROM v_latest_snapshot WHERE term_id=? AND student_id=?',[a.term_id,a.student_id]):null;
  await rows(c,"UPDATE alerts SET status=?,updated_at=NOW(),closed_snapshot_id=? WHERE id=?",[approved?'closed':'active',approved?(last?.id??a.snapshot_id):null,a.id]);
  const title=approved?'解除预警':'驳回申请';
  await event(c,me,a.id,title,comment);
  await notify(c,a.id,[a.student_id,a.mentor],title,a.name+' · '+comment);
}
async function read(c,me,b){
  if(b.id!=null){
    const n=await rows(c,'UPDATE notices SET read_at=COALESCE(read_at,NOW()) WHERE user_id=? AND id=?',[me.id,id(b.id)]);
    check(n.affectedRows,'通知不存在',404);
  }else{
    await rows(c,`UPDATE notices n JOIN alerts a ON a.id=n.alert_id SET n.read_at=NOW()
      WHERE n.user_id=? AND a.term_id=? AND n.read_at IS NULL`,[me.id,id(b.termId)]);
  }
}
module.exports={
  rules:['admin',saveRule],'rules/toggle':['admin',toggleRule],snapshots:['admin',snapshot],
  'snapshots/import':['admin',importSnapshots],
  'rules/backtest':['admin',whatIf],
  'disputes/open':['student',(c,me,b)=>openDispute(c,me,b,current,audit)],
  'disputes/preview':['admin',(c,me,b)=>previewDispute(c,me,b,current)],
  'disputes/resolve':['admin',(c,me,b)=>resolveDispute(c,me,b,current,audit)],
  'scan/preview':['admin',(c,me,b)=>detect(c,me,b,true)],
  scan:['admin',(c,me,b)=>detect(c,me,b,false)],
  'care/remind':['admin',sendReminder],
  'care/goal':[null,saveGoal],
  'reports':['admin',(c,me,b)=>reportSummary(c,id(b.termId))],assign:['admin',assign],escalate:['admin',escalate],
  records:['mentor',record],feedback:['student',feedback],evaluate:['mentor',evaluate],
  review:['admin',review],read:[null,read]
};
