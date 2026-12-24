// Start a private, loopback-only MySQL 8 instance. Never start or modify a Windows service.
const fs = require('node:fs'), path = require('node:path'), net = require('node:net')
const { spawn, spawnSync } = require('node:child_process')
const mysql = require('mysql2/promise')
const secret = () => require('node:crypto').randomBytes(24).toString('hex')
const sleep = ms => new Promise(resolve => setTimeout(resolve,ms))
process.chdir(__dirname)
const dir = path.resolve('.runtime'), datadir = path.join(dir,'data'), config = path.join(dir,'db.env')
fs.mkdirSync(dir,{recursive:true})
const save = (name,value) => fs.writeFileSync(name,value,{mode:0o600})
const host = '127.0.0.1', port = 33317, url = 'http://127.0.0.1:5178'
const server = process.env.MYSQLD || (process.platform==='win32' && fs.existsSync('C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqld.exe') ? 'C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqld.exe':'mysqld')
const run = (exe,args) => {
  const p = spawnSync(exe,args,{stdio:'inherit',windowsHide:true})
  if(p.error) throw p.error
  if(p.status!==0) throw Error('执行失败 '+path.basename(exe))
}
async function listening(n) {
  return new Promise(resolve=>{
    const s=net.connect(n,host)
    s.once('connect',()=>{s.destroy();resolve(true)})
    s.once('error',()=>resolve(false))
  })
}
const marker=path.join(dir,'running'), request=path.join(dir,'shutdown')
async function waitShutdown(){
  for(let i=0;i<120;i++){
    if(!(await listening(port)) && (!fs.existsSync(datadir)||!fs.readdirSync(datadir).some(x=>x.endsWith('.pid')))){
      await sleep(600)
      return
    }
    await sleep(250)
  }
  throw Error('数据库仍在退出，请查看 .runtime/mysql.log 后重试。')
}
async function startDB(){
  if (!fs.existsSync(config)) {
    if(fs.existsSync(datadir)) throw Error('本地实例已有数据，但 db.env 缺失。请先恢复原配置。')
    save(config,'DB_HOST=127.0.0.1\nDB_PORT=33317\nDB_USER=campus_app\nDB_PASSWORD='+secret()+'\nDB_NAME=campus_care\nPORT=5178\n')
    save(path.join(dir,'admin.key'),secret())
  }
  const env=Object.fromEntries(fs.readFileSync(config,'utf8').trim().split(/\r?\n/).map(l=>l.split('=')))
  Object.assign(process.env,env,{DB_PUBLIC_KEY:path.join(datadir,'public_key.pem')})
  const client = ()=>({host,port,serverPublicKey:fs.readFileSync(path.join(datadir,'public_key.pem'),'utf8'),user:env.DB_USER,password:env.DB_PASSWORD,database:env.DB_NAME,connectTimeout:1500})
  if (await listening(port)){
    if(!fs.existsSync(path.join(datadir,'public_key.pem'))) throw Error('端口 33317 已被占用，请先关闭另一份演示实例。')
    const db=await mysql.createConnection(client()).catch(()=>{throw Error('33317 端口被其他服务占用或项目配置不匹配。')})
    await db.end()
    return
  }
  if(fs.existsSync(datadir)&&fs.readdirSync(datadir).some(x=>x.endsWith('.pid')))await sleep(2200)
  const initFile=path.join(dir,'bootstrap.sql')
  const args=['--no-defaults','--datadir='+datadir.replaceAll('\\','/'),'--console','--innodb-buffer-pool-size=64M','--skip-log-bin','--character-set-server=utf8mb4','--collation-server=utf8mb4_0900_ai_ci','--default-time-zone=+08:00']
  if(!fs.existsSync(path.join(datadir,'mysql'))){
    console.log('首次运行，初始化独立的 MySQL 数据目录…')
    run(server,[...args,'--initialize-insecure'])
  }
  const admin=fs.readFileSync(path.join(dir,'admin.key'),'utf8').trim()
  if(!fs.existsSync(path.join(dir,'ready'))) {
    save(initFile,`ALTER USER 'root'@'localhost' IDENTIFIED BY '${admin}';
CREATE USER IF NOT EXISTS 'local_stop'@'127.0.0.1' IDENTIFIED BY '${admin}';
GRANT SHUTDOWN ON *.* TO 'local_stop'@'127.0.0.1';
CREATE DATABASE IF NOT EXISTS campus_care CHARACTER SET utf8mb4;
CREATE DATABASE IF NOT EXISTS campus_care_test CHARACTER SET utf8mb4;
CREATE USER IF NOT EXISTS 'campus_app'@'127.0.0.1' IDENTIFIED BY '${env.DB_PASSWORD}';
GRANT ALL ON \`campus\\_care\`.* TO 'campus_app'@'127.0.0.1';
GRANT ALL ON \`campus\\_care\\_test\`.* TO 'campus_app'@'127.0.0.1';
`)
    args.push('--init-file='+initFile.replaceAll('\\','/'))
  }
  const log=fs.openSync(path.join(dir,'mysql.log'),'a')
  const p=spawn(server,[...args,...(process.platform==='win32'?['--no-monitor']:[]),'--bind-address='+host,'--port='+port,'--mysqlx=OFF','--local-infile=0','--secure-file-priv=NULL','--skip-name-resolve'],{stdio:['ignore',log,log],windowsHide:true,detached:!process.argv.includes('--attached')})
  p.on('error',e=>{console.error(e);process.exitCode=1});p.unref()
  for(let i=0;i<150;i++){
    await sleep(400)
    if (p.exitCode!=null) break
    if(await listening(port)) {
      const db=await mysql.createConnection(client())
      await db.end()
      save(path.join(dir,'ready'),'1')
      if(fs.existsSync(initFile)) fs.unlinkSync(initFile)
      console.log('MySQL 已连接，数据保存在 platform/.runtime/data')
      return
    }
  }
  throw Error('MySQL 启动失败，退出码 '+p.exitCode+' '+fs.readFileSync(path.join(dir,'mysql.log'),'utf8').slice(-1800))
}
async function stop(){
  if(!(await listening(port))) return
  const c=await mysql.createConnection({host,port,serverPublicKey:fs.readFileSync(path.join(datadir,'public_key.pem'),'utf8'),user:'local_stop',password:fs.readFileSync(path.join(dir,'admin.key'),'utf8').trim()})
  try{ await c.query('SHUTDOWN') }finally{await c.end()}
  await waitShutdown()
}
function browse(){
  if(process.platform==='win32' && !process.argv.includes('--headless'))
    spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true,stdio:'ignore'}).unref()
}
async function main(){
  if(process.argv.includes('--stop-db')) return stop()
  if(process.argv.includes('--stop')){
    if(await listening(5178)){
      if(!fs.existsSync(marker))throw Error('请在开启本服务的终端按 Ctrl+C 退出。')
      save(request,fs.readFileSync(marker,'utf8'))
      for(let i=0; i<120 && fs.existsSync(marker); i++)await sleep(250)
      if(fs.existsSync(marker))throw Error('服务未响应关闭请求，请在原窗口按 Ctrl+C。')
    }else if(fs.existsSync(config)) await stop()
    console.log('平台已关闭。')
    return
  }
  await startDB()
  if(process.argv.includes('--db-only'))return
  if(await listening(5178)){
    const r=await fetch(url+'/api/state')
    if (r.status!==401 || !r.headers.get('content-type')?.includes('application/json')) throw Error('端口 5178 正被其他程序使用。')
    console.log('平台已在运行，'+url)
    browse()
    return
  }
  run(process.execPath,['db/init.js'])
  const app=spawn(process.execPath,['server.js'],{stdio:'inherit',windowsHide:true})
  const id=secret()
  save(marker,id)
  let closing=false
  const timer=setInterval(()=>{
    if(fs.existsSync(request)&&fs.readFileSync(request,'utf8')===id)close()
  },300)
  const close=async()=>{
    if(closing) return
    closing=true
    clearInterval(timer)
    if(app.exitCode==null&&!app.killed)app.kill()
    try {await stop()}catch(e){console.error(e.message);process.exitCode=1}
    if(fs.existsSync(request))fs.unlinkSync(request)
    if(fs.existsSync(marker))fs.unlinkSync(marker)
    console.log('本次演示已结束。')
  }
  process.on('SIGINT',close)
  process.on('SIGTERM',close)
  app.once('exit',code=>{if(!closing){process.exitCode=code||0;close()}})
  for(let i=0;i<80&&!closing;i++){
    await sleep(180)
    if(await listening(5178)){
      console.log('知行平台 '+url+'   按 Ctrl+C 关闭应用与独立数据库。')
      browse()
      break
    }
  }
}
main().catch(e=>{console.error(e.message);process.exitCode=1})



