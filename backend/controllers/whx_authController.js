/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const { whx_send } = require('../utils/whx_response');

function whx_login(whx_req, whx_res) {
  const whx_phone = String((whx_req.body && whx_req.body.phone) || '').trim();

  if (!/^1[3-9]\d{9}$/.test(whx_phone)) {
    whx_send(whx_res, 1, '请输入正确的 11 位手机号', null, 400);
    return;
  }

  whx_send(whx_res, 0, '登录成功', {
    whx_user: {
      whx_phone: whx_phone,
      whx_nickname: '不爱吃香菜Queen',
      whx_loginTime: new Date().toISOString()
    }
  });
}

module.exports = { whx_login };
