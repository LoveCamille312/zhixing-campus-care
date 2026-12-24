'use strict'
// 只读取 MySQL 元数据，不读取账号或应用业务表的数据。
const assert=require('node:assert/strict')
const fs=require('node:fs'), path=require('node:path')
const mysql=require('../../platform/node_modules/mysql2/promise')
const dir=path.resolve(__dirname,'../../platform/.runtime')
const model=JSON.parse(fs.readFileSync(path.join(__dirname,'model-data.js'),'utf8').trim().slice('window.campusModel='.length,-1))
async function verify(db,exchange=false) {
  const sql=async str=>(await db.query(str))[0]
  const get=async (name,fields,clause='')=>sql('SELECT '+fields+' FROM information_schema.'+name+' WHERE table_schema=DATABASE() '+clause)
  const version=await sql('SELECT VERSION() AS dbver')
  const tables=await get('tables','table_name AS t',"AND table_type='BASE TABLE'")
  const extended=!exchange&&tables.some(v=>v.t==='assignment_goals')
  const hasDisputes=!exchange&&tables.some(v=>v.t==='snapshot_disputes')
  const disputeKeys=['fk_dispute_source','fk_dispute_result','fk_dispute_reviewer']
  const extensionColumns=['cycle','initial_snapshot_id','closed_snapshot_id','open_slot']
  const expectedTables=[...Object.keys(model.tables),...(extended?['assignment_goals']:[]),...(hasDisputes?['snapshot_disputes']:[])]
  assert.deepEqual(tables.map(v=>v.t).sort(),expectedTables.sort())
  const cols=await get('columns','table_name AS t,column_name AS c,column_type AS d,is_nullable AS nu,column_comment AS cc','ORDER BY table_name,ordinal_position')
  const keys=await get('key_column_usage','table_name AS t,column_name AS c,constraint_name AS k,referenced_table_name AS p,referenced_column_name AS pc','AND referenced_table_name IS NOT NULL ORDER BY constraint_name, ordinal_position')
  const indices=await get('statistics','table_name AS t,index_name AS k,column_name AS c,non_unique AS nx','ORDER BY table_name,index_name,seq_in_index')
  const fks=new Set(keys.map(i=>i.k))
  assert.deepEqual([...fks].sort(),[...Object.keys(model.relations),...(extended?['fk_goal_assignment']:[]),...(hasDisputes?disputeKeys:[])].sort())
  let ncols=0,nunique=0,nidx=0
  const exchangeTypes=d=>{
    if(d.startsWith('ENUM'))return 'VARCHAR('+Math.max(...[...d.matchAll(/'([^']*)'/g)].map(m=>m[1].length))+')'
    return {JSON:'LONGTEXT',BOOLEAN:'TINYINT'}[d]||d
  }
  for(const [n,t] of Object.entries(model.tables)){
    const actual=cols.filter(c=>c.t===n&&!(extended&&n==='alerts'&&extensionColumns.includes(c.c)))
    assert.deepEqual(actual.map(v=>v.c),Object.keys(t.cols),n)
    for(const item of actual){
      const col=t.cols[item.c],d=exchange?exchangeTypes(col.type):col.type.replace('BOOLEAN','TINYINT(1)')
      assert.equal(item.d.toUpperCase(),d.toUpperCase(),n+'.'+col.code+' 类型不一致')
      assert.equal(item.nu==='YES',col.null,n+'.'+col.code+' 可空性不一致')
      if(!exchange)assert.equal(item.cc,col.desc,n+'.'+col.code+' 中文定义不一致')
      ncols++
    }
    const idx=indices.filter(i=>i.t===n)
    const group=k=>idx.filter(i=>i.k===k).map(i=>i.c)
    assert.deepEqual(group('PRIMARY'),t.pk)
    const unique=[...new Set(idx.filter(i=>i.k!=='PRIMARY'&&!i.nx).map(i=>i.k))].map(k=>group(k).join(',')).sort()
    const expectedUnique=extended&&n==='alerts'
      ? Object.values(t.uk).filter(k=>k.join(',')!=='student_id,term_id').concat([['student_id','term_id','cycle'],['student_id','term_id','open_slot']])
      : Object.values(t.uk)
    assert.deepEqual(unique,expectedUnique.map(cols=>cols.join(',')).sort(),n+' 唯一约束')
    nunique+=unique.length
    for(const [k,columns] of Object.entries(t.idx)){assert.deepEqual(group(k),columns,k);nidx++}
    for(const f of Object.values(t.fks)){
      const links=keys.filter(i=>i.k===f.name)
      assert.deepEqual(links.map(i=>i.t+'.'+i.c+'->'+i.p+'.'+i.pc),f.local.map((c,k)=>f.child+'.'+c+'->'+f.parent+'.'+f.remote[k]),f.name)
    }
  }
  if(extended){
    assert.deepEqual(cols.filter(c=>c.t==='alerts'&&extensionColumns.includes(c.c)).map(c=>c.c),extensionColumns)
    assert.deepEqual(cols.filter(c=>c.t==='assignment_goals').map(c=>c.c),['id','assignment_id','title','evidence','completed_at','created_at'])
    assert.deepEqual(keys.filter(k=>k.k==='fk_goal_assignment').map(k=>[k.t,k.c,k.p,k.pc]),[['assignment_goals','assignment_id','assignments','id']])
    const goalIndex=name=>indices.filter(i=>i.t==='assignment_goals'&&i.k===name).map(i=>i.c)
    assert.deepEqual(goalIndex('PRIMARY'),['id'])
    assert.deepEqual(goalIndex('uq_assignment_goal'),['assignment_id','title'])
    ncols+=10
    nunique++
  }
  if(hasDisputes){
    const names=['id','term_id','student_id','snapshot_id','metric','proposed_value','reason','status','reviewer_id',
      'review_comment','reviewed_at','result_snapshot_id','created_at','pending_slot']
    assert.deepEqual(cols.filter(c=>c.t==='snapshot_disputes').map(c=>c.c),names)
    for(const [constraint,local] of [['fk_dispute_source','snapshot_id'],['fk_dispute_result','result_snapshot_id']]){
      const links=keys.filter(k=>k.k===constraint)
      assert.deepEqual(links.map(k=>[k.t,k.c,k.p,k.pc]),[
        ['snapshot_disputes',local,'snapshots','id'],['snapshot_disputes','term_id','snapshots','term_id'],
        ['snapshot_disputes','student_id','snapshots','student_id']])
    }
    assert.deepEqual(keys.filter(k=>k.k==='fk_dispute_reviewer').map(k=>[k.t,k.c,k.p,k.pc]),
      [['snapshot_disputes','reviewer_id','users','id']])
    const disputeIndex=name=>indices.filter(i=>i.t==='snapshot_disputes'&&i.k===name).map(i=>i.c)
    assert.deepEqual(disputeIndex('PRIMARY'),['id'])
    assert.deepEqual(disputeIndex('uq_dispute_active'),['term_id','student_id','metric','pending_slot'])
    assert.deepEqual(disputeIndex('idx_disputes_term_queue'),['term_id','status','id'])
    ncols+=names.length
    nunique++
    nidx++
  }
  console.log('MySQL '+version[0].dbver+' '+(exchange?'PowerDesigner.sql':'平台数据库')+' 核对通过')
  console.log('表 '+tables.length+'，列 '+ncols+'，主键 '+tables.length+'，唯一约束 '+nunique+'，外键 '+fks.size+'，独立索引 '+nidx)
  if(!exchange){
    const expected=[
      ['SELECT table_name AS k FROM information_schema.views WHERE table_schema=DATABASE()',['v_latest_snapshot']],
      ['SELECT trigger_name AS k FROM information_schema.triggers WHERE trigger_schema=DATABASE()',['tr_alert_transition','tr_snapshot_immutable','tr_snapshot_no_delete']],
      ['SELECT routine_name AS k FROM information_schema.routines WHERE routine_schema=DATABASE()',['sp_rule_hits']],
    ]
    for(const [q,names] of expected)assert.deepEqual((await sql(q)).map(i=>i.k).sort(),names.sort())
    const checks=(await get('table_constraints','constraint_name AS k',"AND constraint_type='CHECK'")).length
    assert.equal(checks,(extended?12:11)+(hasDisputes?3:0))
    console.log('检查约束 '+checks+'，视图 1，触发器 3，存储过程 1')
  }
}
async function main(){
  const env=process.env.DB_NAME?process.env:Object.fromEntries(fs.readFileSync(path.join(dir,'db.env'),'utf8').trim().split(/\r?\n/).map(s=>s.split(/=(.*)/s)))
  const pem=env.DB_PUBLIC_KEY||(!process.env.DB_NAME&&path.join(dir,'data','public_key.pem'))
  const db=await mysql.createConnection({host:env.DB_HOST||'127.0.0.1',port:Number(env.DB_PORT||33317),user:env.DB_USER,password:env.DB_PASSWORD,database:env.DB_NAME,serverPublicKey:pem&&fs.existsSync(pem)?fs.readFileSync(pem,'utf8'):undefined,connectTimeout:4000})
  try{await verify(db)}finally{await db.end()}
}
if(require.main===module)main().catch(err=>{console.error(err.message);process.exitCode=1})
module.exports=verify
