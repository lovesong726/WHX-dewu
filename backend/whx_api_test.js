/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
/* 接口自动化测试脚本：逐个调用接口，记录请求与响应，生成 JSON 结果和 HTML 报告 */
const fs = require('fs');
const path = require('path');

const whx_base = process.env.BASE_URL || 'http://localhost:8213';
const whx_outDir = path.join(__dirname, 'test-report');
if (!fs.existsSync(whx_outDir)) {
  fs.mkdirSync(whx_outDir, { recursive: true });
}

const whx_results = [];

async function whx_request(whx_case) {
  const whx_headers = {};
  const whx_options = { method: whx_case.method || 'GET', headers: whx_headers };
  if (whx_case.body !== undefined) {
    whx_headers['Content-Type'] = 'application/json';
    whx_options.body = JSON.stringify(whx_case.body);
  }
  if (whx_case.token) {
    whx_headers.Authorization = 'Bearer ' + whx_case.token;
  }

  const whx_started = Date.now();
  let whx_status = 0;
  let whx_json = null;
  let whx_raw = '';
  try {
    const whx_response = await fetch(whx_base + whx_case.path, whx_options);
    whx_status = whx_response.status;
    whx_raw = await whx_response.text();
    try {
      whx_json = JSON.parse(whx_raw);
    } catch (whx_error) {
      whx_json = { code: -1, message: '响应不是合法 JSON', data: whx_raw.slice(0, 200) };
    }
  } catch (whx_error) {
    whx_json = { code: -1, message: '请求失败：' + whx_error.message, data: null };
  }

  const whx_expectedStatus = whx_case.expectStatus || 200;
  const whx_expectedCode = whx_case.expectCode === undefined ? 0 : whx_case.expectCode;
  const whx_ok = whx_status === whx_expectedStatus && whx_json && whx_json.code === whx_expectedCode;

  const whx_record = {
    whx_group: whx_case.group,
    whx_name: whx_case.name,
    whx_method: whx_case.method || 'GET',
    whx_path: whx_case.path,
    whx_token: whx_case.token ? 'Bearer ***' : '',
    whx_requestBody: whx_case.body === undefined ? null : whx_case.body,
    whx_status: whx_status,
    whx_response: whx_json,
    whx_ms: Date.now() - whx_started,
    whx_ok: !!whx_ok
  };
  whx_results.push(whx_record);
  console.log((whx_ok ? 'PASS' : 'FAIL') + ' [' + whx_record.whx_status + '] ' + whx_record.whx_method + ' ' + whx_case.path);
  return whx_json;
}

function whx_escape(whx_text) {
  return String(whx_text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function whx_run() {
  await whx_request({ group: '公共接口', name: '健康检查', path: '/api/health' });
  await whx_request({ group: '公共接口', name: '笔记列表（分页）', path: '/api/posts?page=1&pageSize=6' });
  await whx_request({ group: '公共接口', name: '笔记列表（分类筛选）', path: '/api/posts?category=' + encodeURIComponent('穿搭') });
  await whx_request({ group: '公共接口', name: '笔记详情', path: '/api/posts/p1' });
  await whx_request({ group: '公共接口', name: '笔记详情不存在', path: '/api/posts/not_exist', expectStatus: 404, expectCode: 1 });
  await whx_request({ group: '公共接口', name: '商品列表（分页）', path: '/api/products?page=1&pageSize=8' });
  await whx_request({ group: '公共接口', name: '商品列表（分类筛选）', path: '/api/products?category=' + encodeURIComponent('包袋') });
  await whx_request({ group: '公共接口', name: '商品详情', path: '/api/products/pr1' });
  await whx_request({ group: '公共接口', name: '综合搜索', path: '/api/search?keyword=' + encodeURIComponent('包') });
  await whx_request({ group: '公共接口', name: '热搜与推荐词', path: '/api/rankings' });

  await whx_request({ group: '用户鉴权', name: '未登录读取资料', path: '/api/auth/profile', expectStatus: 401, expectCode: 401 });
  const whx_login = await whx_request({
    group: '用户鉴权', name: '用户登录', method: 'POST', path: '/api/login',
    body: { phone: '13800138000', password: 'whx123456' }
  });
  const whx_userToken = whx_login && whx_login.data ? whx_login.data.whx_token : '';
  await whx_request({ group: '用户鉴权', name: '密码错误登录', method: 'POST', path: '/api/login', body: { phone: '13800138000', password: 'wrong123' }, expectStatus: 401, expectCode: 1 });
  await whx_request({ group: '用户鉴权', name: '手机号一键登录', method: 'POST', path: '/api/login/phone', body: { phone: '13800138000' } });
  const whx_quickReg = await whx_request({ group: '用户鉴权', name: '新手机号一键注册登录', method: 'POST', path: '/api/login/phone', body: { phone: '13100000010' } });
  const whx_quickRegId = whx_quickReg && whx_quickReg.data ? whx_quickReg.data.whx_user.whx_id : '';
  await whx_request({ group: '用户鉴权', name: '携带 token 读取资料', path: '/api/auth/profile', token: whx_userToken });
  const whx_reg = await whx_request({
    group: '用户鉴权', name: '注册新用户', method: 'POST', path: '/api/register',
    body: { name: '接口测试号', phone: '13100000009', password: 'test123456', confirmPassword: 'test123456' }
  });
  await whx_request({
    group: '用户鉴权', name: '重复手机号注册', method: 'POST', path: '/api/register',
    body: { name: '接口测试号', phone: '13100000009', password: 'test123456', confirmPassword: 'test123456' },
    expectStatus: 409, expectCode: 1
  });
  await whx_request({
    group: '用户鉴权', name: '昵称正则校验', method: 'POST', path: '/api/register',
    body: { name: 'a!', phone: '13100000007', password: 'test123456', confirmPassword: 'test123456' },
    expectStatus: 400, expectCode: 1
  });
  await whx_request({
    group: '用户鉴权', name: '手机号正则校验', method: 'POST', path: '/api/register',
    body: { name: '测试用户', phone: '123456', password: 'test123456', confirmPassword: 'test123456' },
    expectStatus: 400, expectCode: 1
  });
  const whx_regId = whx_reg && whx_reg.data ? whx_reg.data.whx_user.whx_id : '';

  await whx_request({ group: '后台管理', name: '未登录访问管理接口', path: '/api/admin/posts', expectStatus: 401, expectCode: 401 });
  const whx_adminLogin = await whx_request({
    group: '后台管理', name: '管理员登录', method: 'POST', path: '/api/admin/login',
    body: { username: 'admin', password: 'whx123456' }
  });
  const whx_adminToken = whx_adminLogin && whx_adminLogin.data ? whx_adminLogin.data.whx_token : '';
  await whx_request({ group: '后台管理', name: '后台笔记列表（搜索分页）', path: '/api/admin/posts?keyword=' + encodeURIComponent('包') + '&page=1&pageSize=6', token: whx_adminToken });
  await whx_request({ group: '后台管理', name: '后台商品列表', path: '/api/admin/products?page=1&pageSize=6', token: whx_adminToken });
  await whx_request({ group: '后台管理', name: '后台用户列表', path: '/api/admin/users?page=1&pageSize=6', token: whx_adminToken });
  await whx_request({ group: '后台管理', name: '数据仪表盘', path: '/api/admin/dashboard', token: whx_adminToken });

  const whx_postCreate = await whx_request({
    group: '后台增删改', name: '新增笔记', method: 'POST', path: '/api/admin/posts', token: whx_adminToken,
    body: { whx_title: '接口测试笔记', whx_author: '接口测试', whx_category: '穿搭', whx_body: '接口自动化测试创建', whx_image: 'images/whx_asset_01.jpg' }
  });
  const whx_newPostId = whx_postCreate && whx_postCreate.data ? whx_postCreate.data.whx_id : '';
  await whx_request({ group: '后台增删改', name: '修改笔记', method: 'PUT', path: '/api/admin/posts/' + whx_newPostId, token: whx_adminToken, body: { whx_title: '接口测试笔记（已改）', whx_likes: 66, whx_image: 'images/whx_asset_02.jpg' } });
  await whx_request({ group: '后台增删改', name: '删除笔记', method: 'DELETE', path: '/api/admin/posts/' + whx_newPostId, token: whx_adminToken });

  const whx_productCreate = await whx_request({
    group: '后台增删改', name: '新增商品', method: 'POST', path: '/api/admin/products', token: whx_adminToken,
    body: { whx_name: '接口测试商品', whx_price: 199, whx_origin: 299, whx_rating: '9.0', whx_reviews: '10', whx_paid: '0人付款', whx_tag: '测试', whx_category: '包袋', whx_image: 'images/whx_asset_05.jpg' }
  });
  const whx_newProductId = whx_productCreate && whx_productCreate.data ? whx_productCreate.data.whx_id : '';
  await whx_request({ group: '后台增删改', name: '修改商品', method: 'PUT', path: '/api/admin/products/' + whx_newProductId, token: whx_adminToken, body: { whx_name: '接口测试商品（已改）', whx_price: 188, whx_tag: '已改价', whx_rating: '9.2', whx_reviews: '20', whx_image: 'images/whx_asset_06.jpg' } });
  await whx_request({ group: '后台增删改', name: '删除商品', method: 'DELETE', path: '/api/admin/products/' + whx_newProductId, token: whx_adminToken });

  const whx_userCreate = await whx_request({
    group: '后台增删改', name: '新增用户', method: 'POST', path: '/api/admin/users', token: whx_adminToken,
    body: { whx_name: '后台测试用户', whx_phone: '13100000008', whx_level: 'Lv1', whx_status: '正常', whx_city: '测试' }
  });
  const whx_newUserId = whx_userCreate && whx_userCreate.data ? whx_userCreate.data.whx_id : '';
  await whx_request({ group: '后台增删改', name: '修改用户', method: 'PUT', path: '/api/admin/users/' + whx_newUserId, token: whx_adminToken, body: { whx_name: '后台测试用户（已改）', whx_phone: '13100000008', whx_city: '上海', whx_status: '正常' } });
  await whx_request({ group: '后台增删改', name: '删除用户', method: 'DELETE', path: '/api/admin/users/' + whx_newUserId, token: whx_adminToken });

  await whx_request({ group: 'AI 能力', name: 'AI 导购对话', method: 'POST', path: '/api/chat', body: { message: '推荐一只通勤包' } });

  if (whx_regId) {
    await whx_request({ group: '清理测试数据', name: '删除注册测试账号', method: 'DELETE', path: '/api/admin/users/' + whx_regId, token: whx_adminToken });
  }
  if (whx_quickRegId) {
    await whx_request({ group: '清理测试数据', name: '删除一键登录测试账号', method: 'DELETE', path: '/api/admin/users/' + whx_quickRegId, token: whx_adminToken });
  }

  let whx_counts = { whx_posts: 0, whx_products: 0, whx_users: 0 };
  try {
    const whx_postsRes = await (await fetch(whx_base + '/api/posts')).json();
    const whx_productsRes = await (await fetch(whx_base + '/api/products')).json();
    const whx_usersRes = await (await fetch(whx_base + '/api/admin/users?page=1&pageSize=1', {
      headers: { Authorization: 'Bearer ' + whx_adminToken }
    })).json();
    whx_counts = {
      whx_posts: whx_postsRes.data.whx_total,
      whx_products: whx_productsRes.data.whx_total,
      whx_users: whx_usersRes.data.whx_total
    };
  } catch (whx_error) {
    console.error('读取测试后数据量失败：', whx_error.message);
  }

  const whx_summary = {
    whx_total: whx_results.length,
    whx_passed: whx_results.filter(function (whx_item) { return whx_item.whx_ok; }).length,
    whx_failed: whx_results.filter(function (whx_item) { return !whx_item.whx_ok; }).length,
    whx_time: new Date().toLocaleString('zh-CN', { hour12: false }),
    whx_counts: whx_counts
  };

  fs.writeFileSync(path.join(whx_outDir, 'whx_api_test_result.json'), JSON.stringify({ whx_summary, whx_results }, null, 2), 'utf8');
  whx_writeHtml(whx_summary);
  const whx_groupNames = [];
  whx_results.forEach(function (whx_item) {
    if (whx_groupNames.indexOf(whx_item.whx_group) === -1) {
      whx_groupNames.push(whx_item.whx_group);
    }
  });
  whx_groupNames.forEach(function (whx_group, whx_index) {
    whx_writeHtml(whx_summary, whx_group, 'whx_api_test_group_' + (whx_index + 1) + '.html');
  });
  console.log('\n测试完成：' + whx_summary.whx_passed + '/' + whx_summary.whx_total + ' 通过');
  if (whx_summary.whx_failed > 0) {
    process.exitCode = 1;
  }
}

function whx_writeHtml(whx_summary, whx_filterGroup, whx_fileName) {
  const whx_groups = [];
  whx_results.forEach(function (whx_item) {
    if (whx_groups.indexOf(whx_item.whx_group) === -1) {
      whx_groups.push(whx_item.whx_group);
    }
  });

  const whx_visibleGroups = whx_filterGroup ? whx_groups.filter(function (whx_group) {
    return whx_group === whx_filterGroup;
  }) : whx_groups;

  const whx_cards = whx_visibleGroups.map(function (whx_group) {
    const whx_items = whx_results.filter(function (whx_item) { return whx_item.whx_group === whx_group; });
    return '<section class="group"><h2>' + whx_escape(whx_group) + '</h2>' +
      whx_items.map(function (whx_item) {
        return '<article class="card ' + (whx_item.whx_ok ? 'ok' : 'fail') + '">' +
          '<div class="card-head"><span class="badge">' + (whx_item.whx_ok ? 'PASS' : 'FAIL') + '</span>' +
          '<span class="method">' + whx_escape(whx_item.whx_method) + '</span>' +
          '<code>' + whx_escape(whx_item.whx_path) + '</code>' +
          '<span class="status">HTTP ' + whx_item.whx_status + '</span>' +
          '<span class="ms">' + whx_item.whx_ms + ' ms</span>' +
          '<strong>' + whx_escape(whx_item.whx_name) + '</strong></div>' +
          (whx_item.whx_requestBody ? '<div class="block"><label>请求体</label><pre>' + whx_escape(JSON.stringify(whx_item.whx_requestBody, null, 2)) + '</pre></div>' : '') +
          '<div class="block"><label>响应</label><pre>' + whx_escape(JSON.stringify(whx_item.whx_response, null, 2).slice(0, 1600)) + '</pre></div>' +
          '</article>';
      }).join('') + '</section>';
  }).join('');

  const whx_html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>得物项目接口测试报告' + (whx_filterGroup ? ' · ' + whx_escape(whx_filterGroup) : '') + '</title><style>' +
    '*{box-sizing:border-box}body{margin:0;padding:32px;background:#f5f6f8;font-family:"Microsoft YaHei",Arial,sans-serif;color:#1f2329}' +
    'header{background:#111;color:#fff;border-radius:16px;padding:24px 28px;margin-bottom:20px}' +
    'h1{margin:0 0 8px;font-size:22px}header p{margin:4px 0;color:#c9c9c9;font-size:13px}' +
    '.summary{display:flex;gap:12px;margin-top:16px}.pill{background:rgba(255,255,255,.12);padding:8px 14px;border-radius:20px;font-size:13px}' +
    '.group{margin-bottom:18px}.group h2{font-size:15px;margin:0 0 10px;color:#555}' +
    '.card{background:#fff;border-radius:12px;padding:14px 16px;margin-bottom:10px;border-left:4px solid #18a058;box-shadow:0 2px 10px rgba(0,0,0,.04)}' +
    '.card.fail{border-left-color:#d03050}.card-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13px}' +
    '.card-head strong{margin-left:auto;font-size:13px}.badge{font-size:11px;font-weight:700;color:#fff;background:#18a058;padding:3px 8px;border-radius:6px}' +
    '.card.fail .badge{background:#d03050}.method{font-weight:700;color:#b07c00}.card-head code{background:#f2f3f5;padding:2px 6px;border-radius:4px;font-size:12px}' +
    '.status,.ms{color:#666;font-size:12px}.block{display:grid;grid-template-columns:56px 1fr;gap:10px;margin-top:10px}' +
    '.block label{font-size:12px;color:#8a8f99;padding-top:6px}.block pre{margin:0;background:#0f1419;color:#d7e0ea;padding:10px 12px;border-radius:8px;font-size:11px;line-height:1.5;white-space:pre-wrap;word-break:break-all;max-height:220px;overflow:hidden}' +
    '</style></head><body><header><h1>得物 App 网页还原 · 接口测试报告' + (whx_filterGroup ? '（' + whx_escape(whx_filterGroup) + '）' : '') + '</h1>' +
    '<p>姓名：吴慧贤 | 学号：24002120213 | 测试时间：' + whx_escape(whx_summary.whx_time) + '</p>' +
    '<p>服务地址：' + whx_escape(whx_base) + ' | 数据规模：笔记 ' + whx_summary.whx_counts.whx_posts + ' 条 / 商品 ' + whx_summary.whx_counts.whx_products + ' 个 / 用户 ' + whx_summary.whx_counts.whx_users + ' 个</p>' +
    '<div class="summary"><span class="pill">用例 ' + whx_summary.whx_total + '</span><span class="pill">通过 ' + whx_summary.whx_passed + '</span><span class="pill">失败 ' + whx_summary.whx_failed + '</span><span class="pill">响应格式 code / message / data</span></div></header>' +
    whx_cards + '</body></html>';

  fs.writeFileSync(path.join(whx_outDir, whx_fileName || 'whx_api_test_report.html'), whx_html, 'utf8');
}

whx_run();
