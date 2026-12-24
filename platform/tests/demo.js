'use strict';
// 在同一连接中运行预置查询，保留 SQL 中的 @term、@student、@alert 变量。
const fs=require('node:fs');
const path=require('node:path');
const {pool,rows}=require('../lib/db');
async function demo(){
  const sql=fs.readFileSync(path.join(__dirname,'demo.sql'),'utf8')
    .split(/\r?\n/).filter(line=>!line.trim().startsWith('--')).join('\n');
  const c=await pool.getConnection();
  try{
    await c.query('START TRANSACTION READ ONLY');
    for(const statement of sql.split(';').map(s=>s.trim()).filter(Boolean)){
      const result=await rows(c,statement);
      if(Array.isArray(result)) console.table(/^CALL/i.test(statement)?result[0]:result);
    }
  }finally{
    await c.rollback();
    c.release();
  }
}
demo().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>pool.end());
