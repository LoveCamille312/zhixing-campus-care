'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pool, config, one, rows } = require('../lib/db');
const seed = require('./seed');

// 逐条执行整份 SQL，包括使用 DELIMITER 包裹的触发器与存储过程。
// 不开启 multipleStatements，以免该选项泄漏到 Web 连接。
function statements(sql) {
  const result=[];
  let delimiter=';',buffer='';
  for (const line of sql.split(/\r?\n/)) {
    const s=line.trim();
    if (!s || s.startsWith('--')) continue;
    if (s.startsWith('DELIMITER ')) { delimiter=s.substring(10); continue; }
    buffer+=line+'\n';
    if (s.endsWith(delimiter)) {
      result.push(buffer.trim().slice(0,-delimiter.length));
      buffer='';
    }
  }
  if (buffer.trim()) throw Error('SQL 文件末尾缺少分隔符');
  return result;
}
async function init() {
  const c=await pool.getConnection();
  const key='campus_init_'+config.database;
  try {
    if ((await one(c,'SELECT GET_LOCK(?,30) AS ok',[key])).ok !== 1) throw Error('初始化锁等待超时');
    const sql=fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8');
    for (const statement of statements(sql)) await rows(c,statement);
    const extension=fs.readFileSync(path.join(__dirname,"workflow-extension.sql"),"utf8");
    for(const statement of statements(extension)) await rows(c,statement);
    const disputes=fs.readFileSync(path.join(__dirname,"dispute-extension.sql"),"utf8");
    for(const statement of statements(disputes)) await rows(c,statement);
    const legacy=await one(c,`SELECT INDEX_NAME FROM information_schema.STATISTICS
      WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='alerts' AND INDEX_NAME='uq_alert_student_term' LIMIT 1`);
    if(legacy)await rows(c,`ALTER TABLE alerts
      ADD COLUMN cycle INT NOT NULL DEFAULT 1,
      ADD COLUMN initial_snapshot_id INT,
      ADD COLUMN closed_snapshot_id INT,
      ADD COLUMN open_slot TINYINT GENERATED ALWAYS AS (CASE WHEN status='closed' THEN NULL ELSE 1 END) STORED,
      ADD CONSTRAINT chk_alert_cycle CHECK(cycle>=1),
      ADD UNIQUE KEY uq_alert_cycle(student_id,term_id,cycle),
      ADD UNIQUE KEY uq_alert_current(student_id,term_id,open_slot),
      DROP INDEX uq_alert_student_term`);
    if ((await one(c,'SELECT COUNT(*) AS n FROM users')).n>0) {
      console.log(config.database+' 已有账号，保留原始业务数据。');
      return;
    }
    await c.beginTransaction();
    await seed(c);
    await c.commit();
    console.log(config.database+' 初始化成功，已写入演示数据。');
  } catch(e) { await c.rollback(); throw e; }
  finally { await c.query('SELECT RELEASE_LOCK(?)',[key]); c.release(); }
}
if(require.main===module) init().catch(e=>{ console.error(e); process.exitCode=1; }).finally(()=>pool.end());
module.exports=init;

