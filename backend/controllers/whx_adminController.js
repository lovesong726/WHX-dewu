/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const { whx_send } = require('../utils/whx_response');
const { whx_signToken } = require('../utils/whx_adminAuth');
const whx_model = require('../models/whx_dataModel');

function whx_parsePage(whx_query) {
  const whx_page = parseInt(whx_query.page, 10) || 1;
  const whx_pageSize = Math.min(50, Math.max(1, parseInt(whx_query.pageSize, 10) || 6));
  return { whx_page: whx_page, whx_pageSize: whx_pageSize };
}

function whx_listResponse(whx_res, whx_result) {
  whx_send(whx_res, 0, '查询成功', {
    whx_list: whx_result.whx_list,
    whx_total: whx_result.whx_total,
    whx_page: whx_result.whx_page,
    whx_pageSize: whx_result.whx_pageSize,
    whx_totalPages: whx_result.whx_totalPages
  });
}

/* 登录 */
function whx_adminLogin(whx_req, whx_res) {
  const whx_username = String((whx_req.body && whx_req.body.username) || '').trim();
  const whx_password = String((whx_req.body && whx_req.body.password) || '');
  const whx_envUser = process.env.ADMIN_USER || 'admin';
  const whx_envPassword = process.env.ADMIN_PASSWORD || 'whx123456';

  if (!whx_username || !whx_password) {
    whx_send(whx_res, 1, '请输入账号和密码', null, 400);
    return;
  }

  if (whx_username !== whx_envUser || whx_password !== whx_envPassword) {
    whx_send(whx_res, 1, '账号或密码错误', null, 401);
    return;
  }

  whx_send(whx_res, 0, '登录成功', {
    whx_token: whx_signToken(whx_username),
    whx_admin: whx_username
  });
}

function whx_adminProfile(whx_req, whx_res) {
  whx_send(whx_res, 0, '获取成功', {
    whx_name: whx_req.whx_admin.whx_name,
    whx_role: whx_req.whx_admin.whx_role
  });
}

async function whx_adminDashboard(whx_req, whx_res) {
  whx_send(whx_res, 0, '获取成功', await whx_model.whx_getDashboard());
}

/* 笔记 */
async function whx_adminPosts(whx_req, whx_res) {
  const whx_pageInfo = whx_parsePage(whx_req.query);
  const whx_result = await whx_model.whx_adminListPosts(whx_req.query.keyword, whx_pageInfo.whx_page, whx_pageInfo.whx_pageSize);
  whx_listResponse(whx_res, whx_result);
}

async function whx_adminCreatePost(whx_req, whx_res) {
  const whx_payload = whx_req.body || {};
  if (!String(whx_payload.whx_title || '').trim()) {
    whx_send(whx_res, 1, '笔记标题不能为空', null, 400);
    return;
  }
  if (!String(whx_payload.whx_author || '').trim()) {
    whx_send(whx_res, 1, '作者不能为空', null, 400);
    return;
  }
  whx_send(whx_res, 0, '新增成功', await whx_model.whx_createPost(whx_payload));
}

async function whx_adminUpdatePost(whx_req, whx_res) {
  if (!String((whx_req.body && whx_req.body.whx_title) || '').trim()) {
    whx_send(whx_res, 1, '笔记标题不能为空', null, 400);
    return;
  }
  const whx_result = await whx_model.whx_updatePost(whx_req.params.id, whx_req.body || {});
  if (!whx_result) {
    whx_send(whx_res, 1, '笔记不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '修改成功', whx_result);
}

async function whx_adminDeletePost(whx_req, whx_res) {
  if (!(await whx_model.whx_deletePost(whx_req.params.id))) {
    whx_send(whx_res, 1, '笔记不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '删除成功', { whx_id: whx_req.params.id });
}

/* 商品 */
async function whx_adminProducts(whx_req, whx_res) {
  const whx_pageInfo = whx_parsePage(whx_req.query);
  const whx_result = await whx_model.whx_adminListProducts(whx_req.query.keyword, whx_pageInfo.whx_page, whx_pageInfo.whx_pageSize);
  whx_listResponse(whx_res, whx_result);
}

async function whx_adminCreateProduct(whx_req, whx_res) {
  const whx_payload = whx_req.body || {};
  if (!String(whx_payload.whx_name || '').trim()) {
    whx_send(whx_res, 1, '商品名称不能为空', null, 400);
    return;
  }
  if (!(Number(whx_payload.whx_price) > 0)) {
    whx_send(whx_res, 1, '商品价格必须大于 0', null, 400);
    return;
  }
  whx_send(whx_res, 0, '新增成功', await whx_model.whx_createProduct(whx_payload));
}

async function whx_adminUpdateProduct(whx_req, whx_res) {
  const whx_payload = whx_req.body || {};
  if (!String(whx_payload.whx_name || '').trim()) {
    whx_send(whx_res, 1, '商品名称不能为空', null, 400);
    return;
  }
  if (!(Number(whx_payload.whx_price) > 0)) {
    whx_send(whx_res, 1, '商品价格必须大于 0', null, 400);
    return;
  }
  const whx_result = await whx_model.whx_updateProduct(whx_req.params.id, whx_payload);
  if (!whx_result) {
    whx_send(whx_res, 1, '商品不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '修改成功', whx_result);
}

async function whx_adminDeleteProduct(whx_req, whx_res) {
  if (!(await whx_model.whx_deleteProduct(whx_req.params.id))) {
    whx_send(whx_res, 1, '商品不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '删除成功', { whx_id: whx_req.params.id });
}

/* 用户 */
async function whx_adminUsers(whx_req, whx_res) {
  const whx_pageInfo = whx_parsePage(whx_req.query);
  const whx_result = await whx_model.whx_adminListUsers(whx_req.query.keyword, whx_pageInfo.whx_page, whx_pageInfo.whx_pageSize);
  whx_result.whx_list = whx_result.whx_list.map(function (whx_user) {
    return {
      whx_id: whx_user.whx_id,
      whx_name: whx_user.whx_name,
      whx_phone: whx_user.whx_phone,
      whx_level: whx_user.whx_level,
      whx_status: whx_user.whx_status,
      whx_city: whx_user.whx_city,
      whx_joinDays: whx_user.whx_joinDays
    };
  });
  whx_listResponse(whx_res, whx_result);
}

async function whx_adminCreateUser(whx_req, whx_res) {
  const whx_payload = whx_req.body || {};
  if (!String(whx_payload.whx_name || '').trim()) {
    whx_send(whx_res, 1, '用户昵称不能为空', null, 400);
    return;
  }
  if (!/^1\d{10}$/.test(String(whx_payload.whx_phone || ''))) {
    whx_send(whx_res, 1, '请输入正确的 11 位手机号', null, 400);
    return;
  }
  whx_send(whx_res, 0, '新增成功', await whx_model.whx_createUser(whx_payload));
}

async function whx_adminUpdateUser(whx_req, whx_res) {
  const whx_payload = whx_req.body || {};
  if (!String(whx_payload.whx_name || '').trim()) {
    whx_send(whx_res, 1, '用户昵称不能为空', null, 400);
    return;
  }
  if (!/^1\d{10}$/.test(String(whx_payload.whx_phone || ''))) {
    whx_send(whx_res, 1, '请输入正确的 11 位手机号', null, 400);
    return;
  }
  const whx_result = await whx_model.whx_updateUser(whx_req.params.id, whx_payload);
  if (!whx_result) {
    whx_send(whx_res, 1, '用户不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '修改成功', whx_result);
}

async function whx_adminDeleteUser(whx_req, whx_res) {
  if (!(await whx_model.whx_deleteUser(whx_req.params.id))) {
    whx_send(whx_res, 1, '用户不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '删除成功', { whx_id: whx_req.params.id });
}

module.exports = {
  whx_adminLogin,
  whx_adminProfile,
  whx_adminDashboard,
  whx_adminPosts,
  whx_adminCreatePost,
  whx_adminUpdatePost,
  whx_adminDeletePost,
  whx_adminProducts,
  whx_adminCreateProduct,
  whx_adminUpdateProduct,
  whx_adminDeleteProduct,
  whx_adminUsers,
  whx_adminCreateUser,
  whx_adminUpdateUser,
  whx_adminDeleteUser
};
