/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const crypto = require('crypto');

function whx_getSecret() {
  return process.env.ADMIN_SECRET || 'whx_admin_fallback_secret';
}

function whx_signToken(whx_adminName) {
  const whx_payload = {
    whx_name: whx_adminName,
    whx_role: 'admin',
    whx_exp: Date.now() + 2 * 60 * 60 * 1000
  };
  const whx_body = Buffer.from(JSON.stringify(whx_payload)).toString('base64url');
  const whx_signature = crypto.createHmac('sha256', whx_getSecret()).update(whx_body).digest('base64url');
  return whx_body + '.' + whx_signature;
}

function whx_verifyToken(whx_token) {
  if (!whx_token || whx_token.indexOf('.') === -1) {
    return null;
  }

  const whx_parts = whx_token.split('.');
  const whx_body = whx_parts[0];
  const whx_signature = whx_parts[1];
  const whx_expected = crypto.createHmac('sha256', whx_getSecret()).update(whx_body).digest('base64url');

  const whx_left = Buffer.from(whx_signature);
  const whx_right = Buffer.from(whx_expected);
  if (whx_left.length !== whx_right.length || !crypto.timingSafeEqual(whx_left, whx_right)) {
    return null;
  }

  try {
    const whx_payload = JSON.parse(Buffer.from(whx_body, 'base64url').toString('utf8'));
    if (!whx_payload.whx_exp || whx_payload.whx_exp < Date.now()) {
      return null;
    }
    return whx_payload;
  } catch (whx_error) {
    return null;
  }
}

function whx_adminAuth(whx_req, whx_res, whx_next) {
  const whx_header = whx_req.headers.authorization || '';
  const whx_token = whx_header.indexOf('Bearer ') === 0 ? whx_header.slice(7) : '';
  const whx_payload = whx_verifyToken(whx_token);

  if (!whx_payload) {
    whx_res.status(401).json({ code: 401, message: '未登录或登录已过期', data: null });
    return;
  }

  whx_req.whx_admin = whx_payload;
  whx_next();
}

module.exports = { whx_signToken, whx_verifyToken, whx_adminAuth };
