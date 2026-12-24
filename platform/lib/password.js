'use strict';
const crypto = require('node:crypto');
const scrypt = require('node:util').promisify(crypto.scrypt);
async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = await scrypt(password,salt,64);
  return salt+':'+key.toString('hex');
}
async function matches(password,encoded) {
  const [salt,stored]=encoded.split(':');
  return crypto.timingSafeEqual(await scrypt(password,salt,64),Buffer.from(stored,'hex'));
}
function digest(raw) { return crypto.createHash('sha256').update(raw).digest('hex'); }
module.exports={hashPassword,matches,digest};

