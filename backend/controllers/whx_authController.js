/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const crypto = require('crypto');
const { whx_send } = require('../utils/whx_response');
const { whx_hashPassword, whx_verifyPassword } = require('../utils/whx_password');
const { whx_signUserToken } = require('../utils/whx_userToken');
const whx_model = require('../models/whx_dataModel');

function whx_safeUser(whx_user) {
  return {
    whx_id: whx_user.whx_id,
    whx_name: whx_user.whx_name,
    whx_phone: whx_user.whx_phone,
    whx_level: whx_user.whx_level,
    whx_city: whx_user.whx_city,
    whx_status: whx_user.whx_status,
    whx_joinDays: whx_user.whx_joinDays
  };
}

async function whx_login(whx_req, whx_res) {
  const whx_phone = String((whx_req.body && whx_req.body.phone) || '').trim();
  const whx_password = String((whx_req.body && whx_req.body.password) || '');

  if (!/^1[3-9]\d{9}$/.test(whx_phone)) {
    whx_send(whx_res, 1, '请输入正确的 11 位手机号', null, 400);
    return;
  }

  if (whx_password.length < 6 || whx_password.length > 20) {
    whx_send(whx_res, 1, '密码长度需为 6-20 位', null, 400);
    return;
  }

  const whx_user = await whx_model.whx_findUserByPhone(whx_phone);
  if (!whx_user) {
    whx_send(whx_res, 1, '该手机号尚未注册，请先注册', null, 404);
    return;
  }

  if (whx_user.whx_status === '禁言') {
    whx_send(whx_res, 1, '该账号已被限制登录，请联系客服', null, 403);
    return;
  }

  if (!whx_verifyPassword(whx_password, whx_user.whx_passwordHash)) {
    whx_send(whx_res, 1, '手机号或密码错误', null, 401);
    return;
  }

  whx_send(whx_res, 0, '登录成功', {
    whx_token: whx_signUserToken(whx_user),
    whx_user: whx_safeUser(whx_user)
  });
}

async function whx_phoneLogin(whx_req, whx_res) {
  const whx_phone = String((whx_req.body && whx_req.body.phone) || '').trim();

  if (!/^1[3-9]\d{9}$/.test(whx_phone)) {
    whx_send(whx_res, 1, '请输入正确的 11 位手机号', null, 400);
    return;
  }

  let whx_user = await whx_model.whx_findUserByPhone(whx_phone);

  if (whx_user && whx_user.whx_status === '禁言') {
    whx_send(whx_res, 1, '该账号已被限制登录，请联系客服', null, 403);
    return;
  }

  if (!whx_user) {
    whx_user = await whx_model.whx_registerUser({
      whx_name: '得物用户' + whx_phone.slice(-4),
      whx_phone: whx_phone,
      whx_passwordHash: whx_hashPassword(crypto.randomBytes(16).toString('hex'))
    });
  }

  whx_send(whx_res, 0, '登录成功', {
    whx_token: whx_signUserToken(whx_user),
    whx_user: whx_safeUser(whx_user)
  });
}

async function whx_register(whx_req, whx_res) {
  const whx_body = whx_req.body || {};
  const whx_name = String(whx_body.name || '').trim();
  const whx_phone = String(whx_body.phone || '').trim();
  const whx_password = String(whx_body.password || '');
  const whx_confirm = String(whx_body.confirmPassword || '');

  if (!/^[\u4e00-\u9fa5A-Za-z0-9_]{2,16}$/.test(whx_name)) {
    whx_send(whx_res, 1, '昵称需为 2-16 位中文、字母、数字或下划线', null, 400);
    return;
  }

  if (!/^1[3-9]\d{9}$/.test(whx_phone)) {
    whx_send(whx_res, 1, '请输入正确的 11 位手机号', null, 400);
    return;
  }

  if (whx_password.length < 6 || whx_password.length > 20) {
    whx_send(whx_res, 1, '密码长度需为 6-20 位', null, 400);
    return;
  }

  if (whx_confirm && whx_confirm !== whx_password) {
    whx_send(whx_res, 1, '两次输入的密码不一致', null, 400);
    return;
  }

  if (await whx_model.whx_findUserByPhone(whx_phone)) {
    whx_send(whx_res, 1, '该手机号已注册，请直接登录', null, 409);
    return;
  }

  const whx_user = await whx_model.whx_registerUser({
    whx_name: whx_name,
    whx_phone: whx_phone,
    whx_passwordHash: whx_hashPassword(whx_password)
  });

  whx_send(whx_res, 0, '注册成功', {
    whx_token: whx_signUserToken(whx_user),
    whx_user: whx_safeUser(whx_user)
  });
}

async function whx_profile(whx_req, whx_res) {
  const whx_user = await whx_model.whx_findUserById(whx_req.whx_auth.whx_sub);
  if (!whx_user) {
    whx_send(whx_res, 1, '账号不存在，请重新登录', null, 401);
    return;
  }
  whx_send(whx_res, 0, '获取成功', { whx_user: whx_safeUser(whx_user) });
}

module.exports = { whx_login, whx_phoneLogin, whx_register, whx_profile };
