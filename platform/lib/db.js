'use strict';
const mysql = require('mysql2/promise');
const env = process.env;
const config = {
  host: env.DB_HOST || '127.0.0.1', port: Number(env.DB_PORT || 33317),
  user: env.DB_USER || 'campus_app', password: env.DB_PASSWORD,
  database: env.DB_NAME || 'campus_care', charset: 'utf8mb4', dateStrings: true,
  decimalNumbers: true, timezone:'+08:00', connectionLimit: 10,
};
if (env.DB_PUBLIC_KEY) config.serverPublicKey = require('node:fs').readFileSync(env.DB_PUBLIC_KEY,'utf8');
const pool = mysql.createPool(config);
pool.on('connection', c => c.query("SET time_zone = '+08:00'"));
async function transaction(fn) {
  const c = await pool.getConnection();
  try {
    await c.beginTransaction();
    const result = await fn(c);
    await c.commit();
    return result;
  } catch (e) {
    await c.rollback();
    throw e;
  } finally { c.release(); }
}
async function rows(c,sql,params=[]) { return (await c.query(sql,params))[0]; }
async function one(c,sql,params=[]) { return (await rows(c,sql,params))[0]; }
async function insert(c,table,data) {
  return (await rows(c,'INSERT INTO ?? SET ?', [table,data])).insertId;
}
function check(condition,message,status=400) {
  if (!condition) throw Object.assign(new Error(message),{httpStatus:status});
}
module.exports={config,pool,transaction,rows,one,insert,check};
