'use strict';
const crypto=require('node:crypto');
const path=require('node:path');
const express=require('express');
const {pool,transaction,rows,one,insert,check}=require('./lib/db');
const {hashPassword,matches,digest}=require('./lib/password');
const {state}=require('./lib/state');
const app=express();
const cookie={httpOnly:true,sameSite:'strict',path:'/'};
const sid=req=>digest((req.headers.cookie||'').match(/(?:^|;\s*)campus_sid=([a-f0-9]{64})(?:;|$)/)?.[1]||'');
app.disable('x-powered-by');
app.use((req,res,next)=>{
  res.set('X-Content-Type-Options','nosniff');
  res.set('X-Frame-Options','DENY');
  next();
});
app.use('/api',(req,res,next)=>{
  res.set('Cache-Control','no-store');
  if(req.method==='POST'){
    check(req.is('application/json'),'请使用 JSON 请求',415);
    if(req.headers.origin) check(req.headers.origin==='http://'+req.headers.host,'不允许跨站提交',403);
  }
  next();
},express.json({limit:'32kb'}),(req,res,next)=>{
  if(req.method==='POST') check(req.body&&typeof req.body==='object'&&!Array.isArray(req.body),'请求参数有误');
  next();
});

app.post('/api/login',async(req,res)=>{
  const {username,password}=req.body;
  check(typeof username==='string'&&username.trim().length>0&&username.length<=40&&
        typeof password==='string'&&password.length>0&&password.length<=64,'请正确输入用户名和密码');
  const user=await one(pool,'SELECT id,username,name,role,password_hash FROM users WHERE username=? AND enabled=1',[username.trim()]);
  check(user&&await matches(password,user.password_hash),'用户名或密码错误',401);
  const raw=crypto.randomBytes(32).toString('hex');
  const {password_hash,...me}=user;
  await transaction(async c=>{
    const row=await one(c,'SELECT password_hash FROM users WHERE id=? FOR UPDATE',[me.id]);
    check(row.password_hash===password_hash,'账号信息已变化，请重新登录',401);
    await rows(c,'DELETE FROM sessions WHERE token_hash=? OR expires_at<=NOW()',[sid(req)]);
    await rows(c,'INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,NOW()+INTERVAL 8 HOUR)',[digest(raw),me.id]);
  });
  res.cookie('campus_sid',raw,{...cookie,maxAge:8*3600*1000}).json({ok:true,me});
});
app.post('/api/logout',async(req,res)=>{
  await rows(pool,'DELETE FROM sessions WHERE token_hash=?',[sid(req)]);
  res.clearCookie('campus_sid',cookie).json({ok:true});
});
app.use('/api',async(req,res,next)=>{
  const me=await one(pool,`
    SELECT u.id,u.username,u.name,u.role FROM sessions s JOIN users u ON u.id=s.user_id
    WHERE s.token_hash=? AND s.expires_at>NOW() AND u.enabled=1`,[sid(req)]);
  check(me,'请先登录',401);
  req.me=me;
  next();
});
app.get('/api/state',async(req,res)=>{
  res.json(await transaction(c=>state(c,req.me,req.query.termId)));
});
app.post('/api/password',async(req,res)=>{
  const {oldPassword,newPassword}=req.body;
  check(typeof oldPassword==='string'&&oldPassword.length<=64,'请填写原密码');
  check(typeof newPassword==='string'&&newPassword.trim().length>=8&&newPassword.length<=64&&oldPassword!==newPassword,'新密码须为 8 至 64 位，且与原密码不同');
  await transaction(async c=>{
    const uid=req.me.id;
    const row=await one(c,'SELECT password_hash FROM users WHERE id=? FOR UPDATE',[uid]);
    check(await matches(oldPassword,row.password_hash),'原密码错误');
    await rows(c,'UPDATE users SET password_hash=? WHERE id=?',[await hashPassword(newPassword),uid]);
    await rows(c,'DELETE FROM sessions WHERE user_id=? AND token_hash<>?',[uid,sid(req)]);
    await insert(c,'audit_logs',{actor_id:uid,action:'修改密码',detail:'其余登录会话已失效'});
  });
  res.json({ok:true});
});
for(const [route,[role,handler]] of Object.entries(require('./lib/actions'))){
  app.post('/api/'+route,async(req,res)=>{
    check(!role||req.me.role===role,'没有执行此操作的权限',403);
    const result=await transaction(c=>handler(c,req.me,req.body));
    res.json({ok:true,...result});
  });
}
app.use('/api',(req,res)=>res.status(404).json({error:'接口不存在'}));
app.use(express.static(path.join(__dirname,'public')));
app.use((err,req,res,next)=>{
  if(err.httpStatus) return res.status(err.httpStatus).json({error:err.message});
  if(err.status===400||err.status===413) return res.status(err.status).json({error:'请求格式有误或内容过长'});
  if(err.code==='ER_DUP_ENTRY') return res.status(409).json({error:'名称、条件或业务记录已存在，请检查后重试'});
  if(err.code==='ER_LOCK_DEADLOCK'||err.code==='ER_LOCK_WAIT_TIMEOUT') return res.status(409).json({error:'数据正在更新，请刷新后重试'});
  if(err.sqlState==='45000') return res.status(409).json({error:err.sqlMessage});
  console.error('请求处理失败',req.method,req.path,err.code||err.message);
  res.status(500).json({error:'系统暂时无法处理请求，请检查数据库连接'});
});
if(require.main===module){
  const port=Number(process.env.PORT||5178);
  app.listen(port,'127.0.0.1',()=>console.log('知行平台已就绪 http://127.0.0.1:'+port));
}
module.exports=app;
