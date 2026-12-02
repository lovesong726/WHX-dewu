/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const crypto = require('crypto');

const whx_keyLength = 64;

function whx_hashPassword(whx_password) {
  const whx_salt = crypto.randomBytes(16).toString('hex');
  const whx_hash = crypto.scryptSync(String(whx_password), whx_salt, whx_keyLength).toString('hex');
  return 'scrypt$' + whx_salt + '$' + whx_hash;
}

function whx_verifyPassword(whx_password, whx_stored) {
  if (!whx_stored) {
    return false;
  }

  const whx_parts = String(whx_stored).split('$');
  if (whx_parts.length !== 3 || whx_parts[0] !== 'scrypt') {
    return false;
  }

  try {
    const whx_hash = crypto.scryptSync(String(whx_password), whx_parts[1], whx_keyLength);
    const whx_saved = Buffer.from(whx_parts[2], 'hex');
    return whx_saved.length === whx_hash.length && crypto.timingSafeEqual(whx_saved, whx_hash);
  } catch (whx_error) {
    return false;
  }
}

module.exports = { whx_hashPassword, whx_verifyPassword };
