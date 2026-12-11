/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

async function whx_apiRequest(whx_path, whx_options) {
  const whx_safeOptions = whx_options || {};
  const whx_headers = Object.assign(
    { 'X-Pinggy-No-Screen': '1' },
    whx_safeOptions.headers || {}
  );
  const whx_response = await fetch(whx_apiBase() + whx_path, Object.assign({}, whx_safeOptions, { headers: whx_headers }));
  const whx_result = await whx_response.json();
  console.log('[API] ' + whx_path, whx_result);

  if (whx_result.code !== 0) {
    throw new Error(whx_result.message || '接口请求失败');
  }
  return whx_result.data;
}

/* 通过 8213 服务访问时用相对路径；file:// 或其他端口预览时指向 8213 后端 */
/* GitHub Pages 静态托管时，接口由本机后端隧道提供；隧道地址变化时同步修改此处 */
const WHX_PAGES_API = 'https://wopgs-2409-8915-2234-16ec-e126-43b8-4b96-ab7c.free.pinggy.net/api';

function whx_apiBase() {
  if (window.location.hostname.endsWith('github.io')) {
    return WHX_PAGES_API;
  }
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
