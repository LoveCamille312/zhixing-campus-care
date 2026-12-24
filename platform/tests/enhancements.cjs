const assert=require('node:assert/strict');

module.exports=async function runEnhancements({admin,mentor,student,state,learner,username,alertId,pass}){
  const termId=3;
  const header='学号,GPA,挂科数,学分完成率,出勤率\n';
  const missing=header+'不存在,1.1,1,80,80';
  const bad=await admin('snapshots/import',{termId,csv:missing});
  assert.equal(bad.errors,1);
  assert.equal(bad.rows[0].line,2);
  await admin('snapshots/import',{termId,csv:missing,token:bad.token},409);
  await student('snapshots/import',{termId,csv:missing},403);
  const cvs=header+'"'+username+'",1.10,2,79,78';
  const before=(await state('learner')).snapshots.length;
  const first=await admin('snapshots/import',{termId,csv:cvs});
  assert.equal(first.changed,1);
  assert.equal((await state('learner')).snapshots.length,before);
  await admin('snapshots/import',{termId,csv:cvs,token:first.token});
  assert.equal((await state('learner')).snapshots.length,before+1);
  await admin('snapshots/import',{termId,csv:cvs,token:first.token},409);
  assert.equal((await admin('snapshots/import',{termId,csv:cvs})).unchanged,1);
  pass('CSV 行级校验、角色授权、无副作用预览、原子追加及过期预览');

  const plan=await admin('scan/preview',{termId});
  assert(plan.items.some(x=>x.kind==='recurrence'&&x.alertId===alertId&&x.scores.gpa===1.1));
  assert.equal((await state('learner')).alerts.length,1);
  await admin('scan',{termId,token:'stale'},409);
  const run=await admin('scan',{termId,token:plan.token});
  assert(run.reopened>=1);
  const cycles=(await state('learner')).alerts;
  const next=cycles.find(a=>a.cycle===2);
  assert(next&&next.status==='pending');
  assert(cycles.some(a=>a.id===alertId&&a.status==='closed'));
  await admin('scan',{termId});
  assert.equal((await state('learner')).alerts.length,2);
  pass('检测预览含快照实测、旧轮保留、新快照复发及重复检测不建单');

  const dueDate=new Date(Date.now()+864e5).toISOString().slice(0,10);
  const mentorId=(await state('mentor')).me.id;
  await admin('assign',{alertId:next.id,mentorId,measureId:1,plan:'按周答疑',dueDate});
  await admin('care/remind',{alertId:next.id,message:'请核对近期到课情况'});
  await admin('care/remind',{alertId:next.id,message:'重复提醒'},409);
  const m=await state('mentor');
  assert(m.notices.some(n=>n.alertId===next.id&&n.title==='帮扶任务提醒'));
  assert(m.alerts.find(a=>a.id===next.id).timing.includes('soon'));
  pass('到期提示、站内催办和当日去重');

  await mentor('care/goal',{alertId:next.id,title:'完成两次课程答疑'});
  const target=(await state('mentor')).alerts.find(a=>a.id===next.id).goals[0];
  await student('care/goal',{alertId:next.id,goalId:target.id,done:true,note:'试图代办'},403);
  await mentor('care/goal',{alertId:next.id,goalId:target.id,done:true,note:'两次答疑均有记录'});
  assert((await state('learner')).alerts.find(a=>a.id===next.id).goals[0].completedAt);
  await mentor('care/goal',{alertId:next.id,goalId:target.id,done:false,note:'下一周期复核'});
  assert.equal((await state('learner')).alerts.find(a=>a.id===next.id).goals[0].completedAt,null);
  pass('阶段目标添加、完成、重新开启、学生可见及越权拦截');

  const report=await admin('reports',{termId});
  assert.equal(report.classes.length,3);
  assert.equal(report.terms.length,3);
  assert(report.classes.some(r=>r.ids.includes(next.id)&&r.pairedIds.includes(alertId)));
  assert(report.terms.find(r=>r.id===termId).ids.includes(next.id));
  await mentor('reports',{termId},403);
  await learner('reports',{termId},403);
  pass('跨班级和跨学期报表、工单追溯、指标配对及管理员授权');
};

