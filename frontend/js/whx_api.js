/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

/* GitHub Pages 是纯静态托管，无法访问本机后端；在线版读取 api-data 下的数据快照 */
const WHX_STATIC_DATA = 'api-data/whx_data.json';
let whx_staticCache = null;

function whx_apiIsStatic() {
  return window.location.hostname.endsWith('github.io');
}

async function whx_apiRequest(whx_path, whx_options) {
  if (whx_apiIsStatic()) {
    return whx_staticRequest(whx_path, whx_options || {});
  }

  const whx_safeOptions = whx_options || {};
  const whx_response = await fetch(whx_apiBase() + whx_path, whx_safeOptions);
  const whx_result = await whx_response.json();
  console.log('[API] ' + whx_path, whx_result);

  if (whx_result.code !== 0) {
    throw new Error(whx_result.message || '接口请求失败');
  }
  return whx_result.data;
}

/* 通过 8213 服务访问时用相对路径；file:// 或其他端口预览时指向 8213 后端 */
function whx_apiBase() {
  const whx_onServer = window.location.protocol !== 'file:' && window.location.port === '8213';
  return whx_onServer ? '/api' : 'http://localhost:8213/api';
}

function whx_apiGet(whx_path) {
  return whx_apiRequest(whx_path, { method: 'GET' });
}

function whx_apiPost(whx_path, whx_body) {
  return whx_apiRequest(whx_path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(whx_body || {})
  });
}

function whx_apiAuthGet(whx_path) {
  const whx_token = whx_storageGet('whx_userToken', '');
  return whx_apiRequest(whx_path, {
    method: 'GET',
    headers: { Authorization: 'Bearer ' + whx_token }
  });
}

async function whx_staticLoad() {
  if (!whx_staticCache) {
    const whx_response = await fetch(WHX_STATIC_DATA);
    if (!whx_response.ok) {
      throw new Error('数据快照加载失败');
    }
    whx_staticCache = await whx_response.json();
  }
  return whx_staticCache;
}

function whx_staticFilter(whx_list, whx_category) {
  if (!whx_category || whx_category === '推荐' || whx_category === '全部') {
    return whx_list;
  }
  return whx_list.filter(function (whx_item) {
    return whx_item.whx_category === whx_category;
  });
}

function whx_staticMatch(whx_list, whx_keyword) {
  const whx_word = String(whx_keyword || '').trim().toLowerCase();
  if (!whx_word) {
    return [];
  }
  return whx_list.filter(function (whx_item) {
    const whx_text = (whx_item.whx_title || whx_item.whx_name || '').toLowerCase();
    return whx_text.indexOf(whx_word) !== -1;
  });
}

function whx_staticUser(whx_data, whx_phone) {
  const whx_found = whx_data.users.find(function (whx_item) {
    return whx_item.whx_phone === whx_phone;
  });
  if (whx_found) {
    return whx_found;
  }
  return {
    whx_id: 'static-' + whx_phone,
    whx_name: '得物用户' + whx_phone.slice(-4),
    whx_phone: whx_phone,
    whx_level: 'Lv1',
    whx_city: '未知',
    whx_status: '正常',
    whx_joinDays: 0
  };
}

async function whx_staticRequest(whx_path, whx_options) {
  const whx_data = await whx_staticLoad();
  const whx_query = new URLSearchParams(whx_path.split('?')[1] || '');
  const whx_parts = whx_path.split('?')[0].split('/').filter(Boolean);
  const whx_first = whx_parts[0] || '';
  const whx_second = whx_parts[1] || '';
  let whx_dataOut = null;

  if (whx_first === 'posts' && !whx_second) {
    const whx_category = whx_query.get('category') || '推荐';
    const whx_list = whx_staticFilter(whx_data.posts, whx_category);
    whx_dataOut = { whx_list: whx_list, whx_total: whx_list.length, whx_category: whx_category };
  } else if (whx_first === 'posts') {
    whx_dataOut = whx_data.posts.find(function (whx_item) { return whx_item.whx_id === whx_second; }) || null;
  } else if (whx_first === 'products' && !whx_second) {
    const whx_category = whx_query.get('category') || '推荐';
    const whx_list = whx_staticFilter(whx_data.products, whx_category);
    whx_dataOut = { whx_list: whx_list, whx_total: whx_list.length, whx_category: whx_category };
  } else if (whx_first === 'products') {
    whx_dataOut = whx_data.products.find(function (whx_item) { return whx_item.whx_id === whx_second; }) || null;
  } else if (whx_first === 'rankings') {
    whx_dataOut = {
      whx_hotList: whx_data.hotList,
      whx_activityList: whx_data.activityList,
      whx_suggestions: whx_data.suggestions
    };
  } else if (whx_first === 'search') {
    const whx_keyword = whx_query.get('keyword') || '';
    const whx_products = whx_staticMatch(whx_data.products, whx_keyword).map(function (whx_item) {
      return {
        whx_type: 'product',
        whx_id: whx_item.whx_id,
        whx_title: whx_item.whx_name,
        whx_image: whx_item.whx_image,
        whx_price: whx_item.whx_price,
        whx_tag: whx_item.whx_tag
      };
    });
    const whx_posts = whx_staticMatch(whx_data.posts, whx_keyword).map(function (whx_item) {
      return {
        whx_type: 'post',
        whx_id: whx_item.whx_id,
        whx_title: whx_item.whx_title,
        whx_image: whx_item.whx_image,
        whx_tag: whx_item.whx_category
      };
    });
    const whx_all = whx_products.concat(whx_posts);
    whx_dataOut = { whx_list: whx_all, whx_total: whx_all.length, whx_keyword: whx_keyword };
  } else if (whx_first === 'login') {
    let whx_body = {};
    try {
      whx_body = JSON.parse(whx_options.body || '{}');
    } catch (whx_error) {
      whx_body = {};
    }
    const whx_phone = String(whx_body.phone || '').trim();
    const whx_user = whx_staticUser(whx_data, whx_phone);
    whx_dataOut = {
      whx_token: 'static-' + whx_phone,
      whx_user: {
        whx_id: whx_user.whx_id,
        whx_name: whx_user.whx_name,
        whx_phone: whx_user.whx_phone,
        whx_level: whx_user.whx_level,
        whx_city: whx_user.whx_city,
        whx_status: whx_user.whx_status,
        whx_joinDays: whx_user.whx_joinDays
      }
    };
  } else if (whx_first === 'chat') {
    whx_dataOut = { whx_reply: '在线演示版未连接 AI 服务，请在本机运行后端后使用 AI 导购。' };
  } else if (whx_first === 'auth') {
    const whx_user = whx_storageGet('whx_user', null);
    if (!whx_user) {
      throw new Error('未登录或登录已过期');
    }
    whx_dataOut = whx_user;
  } else {
    throw new Error('接口不存在');
  }

  if (!whx_dataOut) {
    throw new Error('内容不存在');
  }

  console.log('[静态数据] ' + whx_path, whx_dataOut);
  return whx_dataOut;
}
