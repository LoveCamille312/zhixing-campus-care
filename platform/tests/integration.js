'use strict';
const testCourseTools=require('./course-tools.cjs');
const runEnhancements=require('./enhancements.cjs');
// 在独立的 campus_care_test 数据库运行。保留前次测试历史，不清空演示库或测试库。
// 用法：启动应用后，在 platform 运行 node --env-file=.runtime/db.env tests/integration.js
process.env.DB_NAME='campus_care_test';
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {randomBytes}=require('node:crypto');
const {pool,one,rows,insert,transaction}=require('../lib/db');
const {hashPassword}=require('../lib/password');
const init=require('../db/init');
const app=require('../server');
let listener,base,checks=0;
const cookies=new Map();
const password='Campus@2026';

function pass(message){
  console.log('PASS '+String(++checks).padStart(2,'0')+' '+message);
}
async function request(who,route,body,expect=200){
  const headers={'Content-Type':'application/json'};
  if(cookies.has(who)) headers.Cookie=cookies.get(who);
  const response=await fetch(base+route,{method:body===undefined?'GET':'POST',headers,body:JSON.stringify(body)});
  const data=await response.json();
  const status=response.status;
  if(expect!==null) assert.equal(status,expect,route+' '+status+' '+(data.error||''));
  if(route==='login'&&status===200) cookies.set(who,response.headers.get('set-cookie').split(';')[0]);
  return expect===null?status:data;
}
const state=(who='admin')=>request(who,'state');
const admin=(route,data,status)=>request('admin',route,data,status);
const mentor=(route,data,status)=>request('mentor',route,data,status);
const student=(route,data,status)=>request('student',route,data,status);
const login=(username,as=username)=>request(as,'login',{username,password});
const find=async id=>(await state()).alerts.find(a=>a.id===id);
const parallel=async(route,body)=>{
  const responses=await Promise.all([admin(route,body,null),admin(route,body,null)]);
  assert.deepEqual(responses.sort(),[200,409]);
};

async function run(){
  const {db,version}=await one(pool,'SELECT DATABASE() db,VERSION() version');
  assert.equal(db,'campus_care_test');
  console.log('Node '+process.version+' / MySQL '+version+' / '+db);
  await init();
  const tables=await rows(pool,"SELECT TABLE_NAME FROM information_schema.tables WHERE table_schema=DATABASE() AND TABLE_TYPE='BASE TABLE'");
  assert.equal(tables.length,25);
  const foreignKeys=await one(pool,'SELECT COUNT(*) n FROM information_schema.referential_constraints WHERE constraint_schema=DATABASE()');
  assert.equal(foreignKeys.n,38);
  pass('25 张基本表，'+foreignKeys.n+' 个外键');
  listener=app.listen(0,'127.0.0.1');
  await once(listener,'listening');
  base='http://127.0.0.1:'+listener.address().port+'/api/';
  await request('guest','state',undefined,401);
  await request('guest','login',{username:'admin',password:'错误密码'},401);
  await Promise.all(['student','mentor','admin'].map(x=>login(x)));
  const [a,m,s]=await Promise.all([state(),state('mentor'),state('student')]);
  assert.equal(a.termId,3);
  assert.ok(a.students.length>=72);
  assert.equal(s.students.length,1);
  assert.ok(s.snapshots.every(x=>x.studentId===s.me.id));
  assert.ok(m.alerts.length>1 && m.alerts.every(x=>x.assignment.mentorId===m.me.id));
  assert.equal(m.rules.length+s.rules.length,0);
  assert.ok([...m.alerts,...s.alerts].every(a=>a.matches.length===0));
  const example=a.alerts.find(x=>x.id===77).matches;
  assert.ok(example.some(hit=>hit.rule.level===2&&hit.scores.gpa===1.83&&hit.rule.conditions.length===2));
  assert.equal(JSON.stringify(a).includes('password_hash'),false);
  pass('登录、匿名拦截及三个角色的数据范围');
  const prior=await request('admin','state?termId=2');
  assert.equal(prior.alerts.length,28);
  await admin('scan',{termId:2},409);
  await student('scan',{termId:3},403);
  const other=a.alerts.find(x=>x.status==='active'&&x.assignment.mentorId!==m.me.id);
  await mentor('records',{alertId:other.id,content:'越权记录',progress:100},403);
  await student('feedback',{alertId:other.id,content:'越权反馈',rating:5},403);
  await student('read',{id:a.notices[0].id},404);
  pass('往期只读及跨角色、跨工单、跨通知访问拦截');

  const demo=s.alerts[0];
  if(demo.status==='active'){
    if(demo.level===1) await admin('escalate',{alertId:demo.id,reason:'连续两周出勤未改善'});
    const submitted=await mentor('evaluate',{alertId:demo.id,score:72,summary:'补课完成，申请复核'});
    await admin('review',{alertId:demo.id,evaluationId:submitted.evaluationId,decision:'reject',comment:'补充两周出勤证明后再申请'});
    const updated=await find(demo.id);
    assert.equal(updated.status,'active');
    assert.equal(updated.level,2);
    assert.equal(updated.evaluations.at(-1).decision,'reject');
    pass('演示单 #'+demo.id+'，出勤率 78%，升级后橙色，评分 72，审批驳回后 active');
  }
  await assert.rejects(rows(pool,'UPDATE snapshots SET gpa=3 WHERE id=?',[s.snapshots[0].id]),{sqlState:'45000'});
  await assert.rejects(rows(pool,'DELETE FROM snapshots WHERE id=?',[s.snapshots[0].id]),{sqlState:'45000'});
  await assert.rejects(rows(pool,"UPDATE alerts SET status='closed' WHERE id=?",[demo.id]),{sqlState:'45000'});
  pass('数据库拒绝修改、删除快照和越级解除');

  // 每轮新建一个虚构测试学生，验证首次定级、升级、并发、解除。
  const username='T'+randomBytes(6).toString('hex');
  const studentId=await transaction(async c=>{
    const uid=await insert(c,'users',{username,name:'回归测试',role:'student',password_hash:await hashPassword(password)});
    await insert(c,'students',{id:uid,class_id:1,student_no:username});
    return uid;
  });
  await login(username,'learner');
  const sample={studentId,termId:3,gpa:2.01,failed:0,credits:98.67,attendance:99};
  await admin('snapshots',{...sample,failed:1.5},400);
  await admin('snapshots',{...sample,attendance:101},400);
  await admin('snapshots',{...sample,termId:1},409);
  const first=await admin('snapshots',sample);
  assert.equal(first.version,1);
  pass('学期、百分数与整数边界校验，首次追加快照版本 1');
  const rule={name:'边界验证'+username,level:1,mode:'all',enabled:true,
    conditions:[{metric:'credits',op:'=',value:98.67},{metric:'gpa',op:'<=',value:2.01}]};
  const {id}=await admin('rules',rule);
  await admin('rules',{...rule,id,conditions:[rule.conditions[0],rule.conditions[0]]},409);
  assert.equal((await state()).rules.find(r=>r.id===id).conditions.length,2);
  await admin('rules',{...rule,id,mode:'any',enabled:false});
  await admin('rules',{...rule,id,enabled:false});
  await admin('scan',{termId:3});
  assert.equal((await state('learner')).alerts.length,0);
  await admin('rules/toggle',{id,enabled:true});
  pass('规则新增修改及启停，重复条件导致整笔事务回滚');
  const scans=await Promise.all([admin('scan',{termId:3}),admin('scan',{termId:3})]);
  assert.deepEqual(scans.map(t=>t.created).sort(),[0,1]);
  assert.equal(scans[0].total,a.students.length+1);
  const alert=(await state('learner')).alerts[0];
  const alertId=alert.id;
  assert.equal(alert.level,1);
  assert.equal(alert.status,'pending');
  await admin('rules/toggle',{id,enabled:false});
  pass('组合条件在等值边界命中，并发两次扫描只创建一单');
  const dueDate=new Date(Date.now()+10*86400000).toISOString().slice(0,10);
  const assign={alertId,mentorId:m.me.id,measureId:1,plan:'每周三答疑',dueDate};
  await admin('assign',{...assign,dueDate:'2026-02-30'},400);
  await parallel('assign',assign);
  assert.equal((await find(alertId)).status,'active');
  await mentor('evaluate',{alertId,score:85,summary:'无记录，不允许提交'},409);
  pass('非法日期、并发派发和未登记记录的提前申请');
  await mentor('records',{alertId,content:'基础练习已完成',progress:80});
  await request('learner','feedback',{alertId,rating:5,content:'已完成阶段复习'});
  const proposal=await mentor('evaluate',{alertId,score:86,summary:'补考前复习进展顺利'});
  const submitted=await find(alertId);
  assert.equal(submitted.status,'review');
  assert.equal(submitted.records.length,1);
  assert.equal(submitted.feedback.length,1);
  pass('帮扶记录、学生反馈及效果评估提交');
  const second=await admin('snapshots',{...sample,gpa:1.9,failed:2});
  assert.equal(second.version,2);
  const up=await admin('scan',{termId:3});
  assert.equal(up.upgraded,1);
  const escalated=await find(alertId);
  assert.equal(escalated.status,'active');
  assert.equal(escalated.level,2);
  assert.equal(escalated.evaluations.at(-1).decision,'reject');
  assert.equal(escalated.snapshotId,second.id);
  pass('待审批时命中橙色规则，自动升级并退回原申请');
  await admin('escalate',{alertId,reason:'长期缺课'});
  await admin('escalate',{alertId,reason:'已是红色'},409);
  await admin('snapshots',{...sample,gpa:3.2});
  assert.equal((await admin('scan',{termId:3})).upgraded,0);
  assert.equal((await find(alertId)).level,3);
  pass('人工升级封顶，指标改善不自动降级或解除');
  const again=await mentor('evaluate',{alertId,score:95,summary:'本阶段目标均已改善'});
  const review={alertId,evaluationId:again.evaluationId,decision:'approve',comment:'核对最新指标，同意解除'};
  await admin('review',{...review,evaluationId:proposal.evaluationId},409);
  await parallel('review',review);
  const closed=await find(alertId);
  assert.equal(closed.status,'closed');
  assert.ok(closed.closedAt);
  assert.deepEqual(closed.evaluations.map(x=>x.decision),['reject','approve']);
  await mentor('records',{alertId,progress:100,content:'归档后不能更新'},409);
  pass('重新提交、旧申请拦截、并发审批和归档只读');
  await request('learner','read',{termId:3});
  assert.ok((await state('learner')).notices.every(n=>n.read));
  await login(username,'another');
  await request('learner','password',{oldPassword:password,newPassword:'Temporary@2026'});
  await request('another','state',undefined,401);
  await request('learner','logout',{});
  await request('learner','state',undefined,401);
  pass('已读状态、改密吊销其他会话和登出');
  await request('learner','login',{username,password:'Temporary@2026'});
  await runEnhancements({admin,mentor,student,state,learner:(route,body,status)=>request('learner',route,body,status),username,alertId,pass});
  await testCourseTools({admin,mentor,student,state,learner:(route,body,status)=>request('learner',route,body,status),pass});
  console.log('完成 '+checks+' 组集成测试。');
}
run().catch(e=>{ console.error(e); process.exitCode=1; }).finally(async()=>{
  if(listener) listener.close();
  await pool.end();
});

