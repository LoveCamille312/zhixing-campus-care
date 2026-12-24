const assert=require('node:assert/strict');

module.exports=async function testCourseTools({admin,mentor,student,state,learner,pass}){
  const termId=3;
  const original=await state();
  const rule=original.rules.find(r=>r.enabled&&r.conditions.some(c=>c.metric==='attendance'));
  const thresholds=rule.conditions.map(c=>c.value);
  const base={termId,ruleId:rule.id,asOf:'2026-12-14',thresholds};
  await student('rules/backtest',base,403);
  await admin('rules/backtest',{...base,asOf:'2026-11-31'},400);
  await admin('rules/backtest',{...base,thresholds:thresholds.map(()=>999)},400);
  const baseline=await admin('rules/backtest',base);
  assert.equal(baseline.counts.before,baseline.counts.after);
  assert.equal(baseline.counts.changes,0);
  const historical=await admin('rules/backtest',{...base,termId:1,asOf:'2025-12-15',
    thresholds:rule.conditions.map(c=>c.metric==='attendance'?80:c.value)});
  assert.equal(historical.term,'2025 秋季学期');
  assert(historical.details.length>0);
  const empty=await admin('rules/backtest',{...base,termId:1,asOf:'2025-09-01'});
  assert.equal(empty.details.length,0);
  assert(empty.counts.uncollected>0);
  assert.equal((await state()).alerts.length,original.alerts.length);
  assert.equal((await state()).scans.length,original.scans.length);
  assert.deepEqual((await state()).rules,original.rules);
  pass('跨学期和截止日规则回测、输入与权限校验、规则和工单双重只读');

  const view=await state('student');
  const snapshot=view.snapshots.at(-1);
  const foreign=(await state('learner')).snapshots[0];
  const latest=view.snapshots[0];
  const value=latest.attendance===98?97:98;
  const body={termId,snapshotId:snapshot.id,metric:'attendance',value,reason:'课堂考勤已补签'};
  await student('disputes/open',{...body,snapshotId:foreign.id},404);
  await student('disputes/open',{...body,value:snapshot.attendance},400);
  await mentor('disputes/open',body,403);
  const opened=await student('disputes/open',body);
  await student('disputes/open',body,409);
  assert((await state()).disputes.some(d=>d.id===opened.id));
  assert.equal((await state('learner')).disputes.length,0);
  assert.equal((await state('mentor')).disputes.length,0);
  const target={termId,disputeId:opened.id};
  await student('disputes/preview',target,403);
  let preview=await admin('disputes/preview',target);
  assert.equal(preview.proposed,value);
  assert.equal(preview.latestId,latest.id);
  assert.equal(preview.source,snapshot.attendance);

  const newer={termId,studentId:view.me.id,gpa:latest.gpa===3.31?3.32:3.31,
    failed:latest.failed,credits:latest.credits,attendance:latest.attendance};
  await admin('snapshots',newer);
  const approve={...target,latestId:preview.latestId,decision:'approved',comment:'核对记录后采纳'};
  await admin('disputes/resolve',approve,409);
  preview=await admin('disputes/preview',target);
  const results=await Promise.all([admin('disputes/resolve',{...approve,latestId:preview.latestId},null),
    admin('disputes/resolve',{...approve,latestId:preview.latestId},null)]);
  assert.deepEqual(results.sort(),[200,409]);
  const updated=await state('student');
  assert.equal(updated.snapshots.length,view.snapshots.length+2);
  assert.equal(updated.snapshots[0].attendance,value);
  assert.equal(updated.snapshots[0].gpa,newer.gpa);
  assert.equal(updated.snapshots.find(s=>s.id===snapshot.id).attendance,snapshot.attendance);
  const resolved=updated.disputes.find(d=>d.id===opened.id);
  assert.equal(resolved.status,'approved');
  assert.equal(resolved.resultId,updated.snapshots[0].id);
  assert.equal(resolved.reviewComment,approve.comment);
  const other=await student('disputes/open',{...body,metric:'failed',value:snapshot.failed+1});
  await admin('disputes/resolve',{termId,disputeId:other.id,decision:'rejected',comment:'补充相关材料后可重新提交'});
  const final=await state('student');
  assert.equal(final.disputes.find(d=>d.id===other.id).status,'rejected');
  assert.equal(final.snapshots.length,updated.snapshots.length);
  pass('异议数据隔离、待审去重、过期审批和并发拦截、追加更正及驳回留痕');
};

