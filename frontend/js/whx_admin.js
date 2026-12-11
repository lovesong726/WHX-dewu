/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

const whx_adminState = {
  token: sessionStorage.getItem('whx_adminToken') || '',
  adminName: sessionStorage.getItem('whx_adminName') || 'admin',
  view: 'dashboard',
  entity: 'posts',
  page: 1,
  pageSize: 6,
  keyword: '',
  total: 0,
  totalPages: 1,
  list: [],
  editing: null,
  dashboard: null
};

const whx_entityConfig = {
  posts: {
    title: '笔记管理',
    desc: '覆盖前台首页推荐流与笔记详情页内容',
    endpoint: '/admin/posts',
    addLabel: '+ 新增笔记',
    searchPlaceholder: '搜索标题 / 作者 / 分类',
    columns: [
      { key: 'whx_title', label: '标题' },
      { key: 'whx_author', label: '作者' },
      { key: 'whx_category', label: '分类' },
      { key: 'whx_likes', label: '点赞' }
    ],
    fields: [
      { key: 'whx_title', label: '标题', type: 'text', required: true },
      { key: 'whx_author', label: '作者', type: 'text', required: true },
      { key: 'whx_category', label: '分类', type: 'select', options: ['穿搭', '球鞋', '美妆', '潮玩', '生活'] },
      { key: 'whx_likes', label: '点赞数', type: 'number' },
      { key: 'whx_image', label: '封面图路径', type: 'text' },
      { key: 'whx_body', label: '正文', type: 'textarea' }
    ]
  },
  products: {
    title: '商品管理',
    desc: '覆盖前台购买页与商品详情页内容',
    endpoint: '/admin/products',
    addLabel: '+ 新增商品',
    searchPlaceholder: '搜索商品名 / 分类 / 标签',
    columns: [
      { key: 'whx_name', label: '商品名称' },
      { key: 'whx_category', label: '分类' },
      { key: 'whx_price', label: '价格' },
      { key: 'whx_tag', label: '标签' }
    ],
    fields: [
      { key: 'whx_name', label: '商品名称', type: 'text', required: true },
      { key: 'whx_price', label: '价格（元）', type: 'number', required: true },
      { key: 'whx_category', label: '分类', type: 'select', options: ['包袋', '球鞋', '服饰', '美妆', '潮玩', '腕表'] },
      { key: 'whx_tag', label: '标签', type: 'text' },
      { key: 'whx_origin', label: '划线价（元）', type: 'number' },
      { key: 'whx_rating', label: '评分', type: 'text' },
      { key: 'whx_reviews', label: '评价数', type: 'text' },
      { key: 'whx_paid', label: '付款文案', type: 'text' },
      { key: 'whx_image', label: '商品图路径', type: 'text' },
      { key: 'whx_body', label: '商品描述', type: 'textarea' }
    ]
  },
  users: {
    title: '用户管理',
    desc: '管理注册用户、等级与账号状态',
    endpoint: '/admin/users',
    addLabel: '+ 新增用户',
    searchPlaceholder: '搜索昵称 / 手机号 / 城市',
    columns: [
      { key: 'whx_name', label: '昵称' },
      { key: 'whx_phone', label: '手机号' },
      { key: 'whx_level', label: '等级' },
      { key: 'whx_status', label: '状态' },
      { key: 'whx_city', label: '城市' }
    ],
    fields: [
      { key: 'whx_name', label: '昵称', type: 'text', required: true },
      { key: 'whx_phone', label: '手机号', type: 'text', required: true },
      { key: 'whx_level', label: '等级', type: 'select', options: ['Lv1', 'Lv2', 'Lv3', 'Lv4', 'Lv5'] },
      { key: 'whx_status', label: '状态', type: 'select', options: ['正常', '禁言'] },
      { key: 'whx_city', label: '城市', type: 'text' },
      { key: 'whx_joinDays', label: '加入天数', type: 'number' }
    ]
  }
};

let whx_toastTimer = null;

function whx_adminToast(whx_message) {
  const whx_toast = document.getElementById('whx_adminToast');
  whx_toast.textContent = whx_message;
  whx_toast.classList.add('whx_toast--show');
  clearTimeout(whx_toastTimer);
  whx_toastTimer = setTimeout(function () {
    whx_toast.classList.remove('whx_toast--show');
  }, 2200);
}

/* GitHub Pages 静态托管时，接口由本机后端隧道提供；隧道地址变化时同步修改此处 */
const WHX_PAGES_API = 'https://wopgs-2409-8915-2234-16ec-e126-43b8-4b96-ab7c.free.pinggy.net/api';

/* 通过 8213 服务访问时用相对路径；file:// 或 IDE 其他端口预览时指向 8213 后端 */
function whx_adminApiBase() {
  if (window.location.hostname.endsWith('github.io')) {
    return WHX_PAGES_API;
  }
  const whx_onServer = window.location.protocol !== 'file:' && window.location.port === '8213';
  return whx_onServer ? '/api' : 'http://localhost:8213/api';
}

async function whx_adminApi(whx_path, whx_options) {
  const whx_optionsSafe = whx_options || {};
  const whx_headers = Object.assign({ 'X-Pinggy-No-Screen': '1' }, whx_optionsSafe.headers || {});
  if (whx_optionsSafe.body) {
    whx_headers['Content-Type'] = 'application/json';
  }
  if (whx_adminState.token) {
    whx_headers.Authorization = 'Bearer ' + whx_adminState.token;
  }

  const whx_response = await fetch(whx_adminApiBase() + whx_path, Object.assign({}, whx_optionsSafe, { headers: whx_headers }));
  let whx_json = null;
  try {
    whx_json = await whx_response.json();
  } catch (whx_error) {
    whx_json = null;
  }

  if (whx_response.status === 401) {
    whx_adminLogout();
    throw new Error('登录已过期，请重新登录');
  }

  if (!whx_json || whx_json.code !== 0) {
    throw new Error((whx_json && whx_json.message) || '请求失败');
  }

  return whx_json.data;
}

function whx_adminShowApp() {
  document.getElementById('whx_adminLogin').hidden = true;
  document.getElementById('whx_adminApp').hidden = false;
  document.getElementById('whx_adminName').textContent = whx_adminState.adminName;
  whx_adminSwitchView('dashboard');
}

function whx_adminLogout() {
  whx_adminState.token = '';
  sessionStorage.removeItem('whx_adminToken');
  sessionStorage.removeItem('whx_adminName');
  document.getElementById('whx_adminApp').hidden = true;
  document.getElementById('whx_adminLogin').hidden = false;
  document.getElementById('whx_adminPass').value = '';
  document.getElementById('whx_adminError').textContent = '';
}

async function whx_adminLogin() {
  const whx_btn = document.getElementById('whx_adminLoginBtn');
  const whx_errorBox = document.getElementById('whx_adminError');
  whx_errorBox.textContent = '';
  whx_btn.disabled = true;
  whx_btn.textContent = '登录中…';

  try {
    const whx_response = await fetch(whx_adminApiBase() + '/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Pinggy-No-Screen': '1' },
      body: JSON.stringify({
        username: document.getElementById('whx_adminUser').value.trim(),
        password: document.getElementById('whx_adminPass').value
      })
    });
    const whx_json = await whx_response.json();

    if (!whx_json || whx_json.code !== 0) {
      whx_errorBox.textContent = (whx_json && whx_json.message) || '登录失败';
      return;
    }

    whx_adminState.token = whx_json.data.whx_token;
    whx_adminState.adminName = whx_json.data.whx_admin;
    sessionStorage.setItem('whx_adminToken', whx_adminState.token);
    sessionStorage.setItem('whx_adminName', whx_adminState.adminName);
    whx_adminShowApp();
  } catch (whx_error) {
    console.error('管理员登录失败：', whx_error);
    whx_errorBox.textContent = whx_error instanceof TypeError
      ? '后端服务未连接，请先在 backend 目录执行 npm start 后重试'
      : (whx_error.message || '登录失败，请重试');
  } finally {
    whx_btn.disabled = false;
    whx_btn.textContent = '登 录';
  }
}

function whx_adminSwitchView(whx_view) {
  whx_adminState.view = whx_view;
  document.querySelectorAll('.whx_sideNav__item').forEach(function (whx_btn) {
    whx_btn.classList.toggle('whx_sideNav__item--active', whx_btn.getAttribute('data-whx-view') === whx_view);
  });

  const whx_dashboard = document.getElementById('whx_viewDashboard');
  const whx_entity = document.getElementById('whx_viewEntity');

  if (whx_view === 'dashboard') {
    document.getElementById('whx_viewTitle').textContent = '仪表盘';
    document.getElementById('whx_viewDesc').textContent = '数据来自 /api/admin/dashboard 实时接口';
    whx_dashboard.hidden = false;
    whx_entity.hidden = true;
    whx_adminLoadDashboard();
    return;
  }

  const whx_config = whx_entityConfig[whx_view];
  whx_adminState.entity = whx_view;
  whx_adminState.page = 1;
  whx_adminState.keyword = '';
  document.getElementById('whx_viewTitle').textContent = whx_config.title;
  document.getElementById('whx_viewDesc').textContent = whx_config.desc;
  document.getElementById('whx_adminSearch').placeholder = whx_config.searchPlaceholder;
  document.getElementById('whx_adminSearch').value = '';
  document.getElementById('whx_adminAdd').textContent = whx_config.addLabel;
  whx_dashboard.hidden = true;
  whx_entity.hidden = false;
  whx_adminRenderTableHead();
  whx_adminLoadList();
}

function whx_adminFormatValue(whx_key, whx_value) {
  if (whx_key === 'whx_price') {
    return '¥' + Number(whx_value || 0).toLocaleString('zh-CN');
  }
  if (whx_key === 'whx_likes') {
    return Number(whx_value || 0).toLocaleString('zh-CN');
  }
  return whx_value === undefined || whx_value === null || whx_value === '' ? '—' : String(whx_value);
}

function whx_adminRenderTableHead() {
  const whx_config = whx_entityConfig[whx_adminState.entity];
  const whx_head = document.getElementById('whx_tableHead');
  whx_head.innerHTML = '';
  const whx_row = document.createElement('tr');
  whx_config.columns.forEach(function (whx_column) {
    const whx_th = document.createElement('th');
    whx_th.textContent = whx_column.label;
    whx_row.appendChild(whx_th);
  });
  const whx_actionTh = document.createElement('th');
  whx_actionTh.textContent = '操作';
  whx_row.appendChild(whx_actionTh);
  whx_head.appendChild(whx_row);
}

function whx_adminRenderTable() {
  const whx_config = whx_entityConfig[whx_adminState.entity];
  const whx_body = document.getElementById('whx_tableBody');
  whx_body.innerHTML = '';

  if (!whx_adminState.list.length) {
    const whx_emptyRow = document.createElement('tr');
    const whx_emptyCell = document.createElement('td');
    whx_emptyCell.colSpan = whx_config.columns.length + 1;
    whx_emptyCell.className = 'whx_empty';
    whx_emptyCell.textContent = '暂无数据，换个关键词试试';
    whx_emptyRow.appendChild(whx_emptyCell);
    whx_body.appendChild(whx_emptyRow);
    return;
  }

  whx_adminState.list.forEach(function (whx_item) {
    const whx_row = document.createElement('tr');
    whx_config.columns.forEach(function (whx_column) {
      const whx_cell = document.createElement('td');
      whx_cell.textContent = whx_adminFormatValue(whx_column.key, whx_item[whx_column.key]);
      whx_cell.title = whx_cell.textContent;
      whx_row.appendChild(whx_cell);
    });

    const whx_actions = document.createElement('td');
    const whx_actionBox = document.createElement('div');
    whx_actionBox.className = 'whx_rowActions';

    const whx_editBtn = document.createElement('button');
    whx_editBtn.textContent = '编辑';
    whx_editBtn.addEventListener('click', function () {
      whx_adminOpenModal(whx_item);
    });

    const whx_deleteBtn = document.createElement('button');
    whx_deleteBtn.textContent = '删除';
    whx_deleteBtn.addEventListener('click', function () {
      whx_adminDelete(whx_item);
    });

    whx_actionBox.appendChild(whx_editBtn);
    whx_actionBox.appendChild(whx_deleteBtn);
    whx_actions.appendChild(whx_actionBox);
    whx_row.appendChild(whx_actions);
    whx_body.appendChild(whx_row);
  });
}

function whx_adminRenderPager() {
  document.getElementById('whx_pageInfo').textContent =
    '共 ' + whx_adminState.total + ' 条 · 第 ' + whx_adminState.page + ' / ' + whx_adminState.totalPages + ' 页';
  document.getElementById('whx_pagePrev').disabled = whx_adminState.page <= 1;
  document.getElementById('whx_pageNext').disabled = whx_adminState.page >= whx_adminState.totalPages;
}

async function whx_adminLoadList() {
  const whx_config = whx_entityConfig[whx_adminState.entity];
  try {
    const whx_data = await whx_adminApi(
      whx_config.endpoint + '?keyword=' + encodeURIComponent(whx_adminState.keyword) +
      '&page=' + whx_adminState.page + '&pageSize=' + whx_adminState.pageSize
    );
    whx_adminState.list = whx_data.whx_list;
    whx_adminState.total = whx_data.whx_total;
    whx_adminState.page = whx_data.whx_page;
    whx_adminState.totalPages = whx_data.whx_totalPages;
    whx_adminRenderTable();
    whx_adminRenderPager();
  } catch (whx_error) {
    console.error('管理列表加载失败：', whx_error);
    whx_adminToast(whx_error.message);
  }
}

function whx_adminOpenModal(whx_item) {
  const whx_config = whx_entityConfig[whx_adminState.entity];
  whx_adminState.editing = whx_item || null;

  document.getElementById('whx_modalTitle').textContent =
    whx_adminState.editing ? '编辑' + whx_config.title.replace('管理', '') : whx_config.addLabel.replace('+ ', '');

  const whx_form = document.getElementById('whx_modalForm');
  whx_form.innerHTML = '';

  whx_config.fields.forEach(function (whx_field) {
    const whx_label = document.createElement('label');
    const whx_text = document.createElement('span');
    whx_text.textContent = whx_field.label;
    whx_label.appendChild(whx_text);

    let whx_input;
    if (whx_field.type === 'select') {
      whx_input = document.createElement('select');
      whx_field.options.forEach(function (whx_option) {
        const whx_optionEl = document.createElement('option');
        whx_optionEl.value = whx_option;
        whx_optionEl.textContent = whx_option;
        whx_input.appendChild(whx_optionEl);
      });
    } else if (whx_field.type === 'textarea') {
      whx_input = document.createElement('textarea');
    } else {
      whx_input = document.createElement('input');
      whx_input.type = whx_field.type;
      if (whx_field.type === 'number') {
        whx_input.min = '0';
      }
    }

    whx_input.name = whx_field.key;
    whx_input.required = Boolean(whx_field.required);
    if (whx_adminState.editing && whx_adminState.editing[whx_field.key] !== undefined) {
      whx_input.value = whx_adminState.editing[whx_field.key];
    }
    whx_label.appendChild(whx_input);
    whx_form.appendChild(whx_label);
  });

  document.getElementById('whx_adminModal').hidden = false;
  const whx_firstInput = whx_form.querySelector('input, textarea, select');
  if (whx_firstInput) {
    whx_firstInput.focus();
  }
}

function whx_adminCloseModal() {
  document.getElementById('whx_adminModal').hidden = true;
  whx_adminState.editing = null;
}

async function whx_adminSaveModal() {
  const whx_form = document.getElementById('whx_modalForm');
  if (!whx_form.reportValidity()) {
    return;
  }

  const whx_config = whx_entityConfig[whx_adminState.entity];
  const whx_payload = {};
  new FormData(whx_form).forEach(function (whx_value, whx_key) {
    whx_payload[whx_key] = whx_value;
  });

  const whx_saveBtn = document.getElementById('whx_modalSave');
  whx_saveBtn.disabled = true;

  try {
    if (whx_adminState.editing) {
      await whx_adminApi(whx_config.endpoint + '/' + whx_adminState.editing.whx_id, {
        method: 'PUT',
        body: JSON.stringify(whx_payload)
      });
      whx_adminToast('修改成功');
    } else {
      await whx_adminApi(whx_config.endpoint, {
        method: 'POST',
        body: JSON.stringify(whx_payload)
      });
      whx_adminToast('新增成功');
      whx_adminState.page = 1;
    }
    whx_adminCloseModal();
    whx_adminLoadList();
  } catch (whx_error) {
    console.error('保存失败：', whx_error);
    whx_adminToast(whx_error.message);
  } finally {
    whx_saveBtn.disabled = false;
  }
}

async function whx_adminDelete(whx_item) {
  const whx_config = whx_entityConfig[whx_adminState.entity];
  const whx_name = whx_item.whx_title || whx_item.whx_name || whx_item.whx_id;
  if (!window.confirm('确定删除「' + whx_name + '」吗？删除后前台将同步消失。')) {
    return;
  }

  try {
    await whx_adminApi(whx_config.endpoint + '/' + whx_item.whx_id, { method: 'DELETE' });
    whx_adminToast('删除成功');
    if (whx_adminState.list.length === 1 && whx_adminState.page > 1) {
      whx_adminState.page -= 1;
    }
    whx_adminLoadList();
  } catch (whx_error) {
    console.error('删除失败：', whx_error);
    whx_adminToast(whx_error.message);
  }
}

function whx_adminCountUp(whx_element, whx_target) {
  const whx_start = performance.now();
  const whx_duration = 650;

  function whx_step(whx_now) {
    const whx_progress = Math.min(1, (whx_now - whx_start) / whx_duration);
    const whx_value = Math.round(whx_target * (1 - Math.pow(1 - whx_progress, 3)));
    whx_element.textContent = whx_value.toLocaleString('zh-CN');
    if (whx_progress < 1) {
      window.requestAnimationFrame(whx_step);
    }
  }

  window.requestAnimationFrame(whx_step);
}

function whx_adminSetupCanvas(whx_canvas) {
  const whx_ratio = window.devicePixelRatio || 1;
  const whx_width = whx_canvas.clientWidth;
  const whx_height = whx_canvas.clientHeight;
  whx_canvas.width = whx_width * whx_ratio;
  whx_canvas.height = whx_height * whx_ratio;
  const whx_context = whx_canvas.getContext('2d');
  whx_context.setTransform(whx_ratio, 0, 0, whx_ratio, 0, 0);
  whx_context.clearRect(0, 0, whx_width, whx_height);
  return { whx_context: whx_context, whx_width: whx_width, whx_height: whx_height };
}

function whx_adminDrawCategoryChart(whx_chartData) {
  const whx_canvas = document.getElementById('whx_chartCategory');
  if (!whx_canvas || whx_canvas.clientWidth === 0) {
    return;
  }

  const whx_setup = whx_adminSetupCanvas(whx_canvas);
  const whx_ctx = whx_setup.whx_context;
  const whx_data = whx_chartData || [];
  const whx_padding = { left: 32, right: 10, top: 20, bottom: 26 };
  const whx_plotW = whx_setup.whx_width - whx_padding.left - whx_padding.right;
  const whx_plotH = whx_setup.whx_height - whx_padding.top - whx_padding.bottom;
  const whx_max = Math.max(1, Math.max.apply(null, whx_data.map(function (whx_item) {
    return whx_item.whx_value;
  })));
  const whx_scaleMax = Math.max(2, Math.ceil(whx_max / 2) * 2);

  whx_ctx.font = '9px -apple-system, "PingFang SC", sans-serif';
  whx_ctx.textAlign = 'right';
  whx_ctx.textBaseline = 'middle';
  for (let whx_i = 0; whx_i <= 4; whx_i += 1) {
    const whx_y = whx_padding.top + whx_plotH * (1 - whx_i / 4);
    whx_ctx.beginPath();
    whx_ctx.moveTo(whx_padding.left, whx_y);
    whx_ctx.lineTo(whx_setup.whx_width - whx_padding.right, whx_y);
    whx_ctx.strokeStyle = '#eef2f1';
    whx_ctx.lineWidth = 1;
    whx_ctx.stroke();
    whx_ctx.fillStyle = '#a3b0ac';
    whx_ctx.fillText(String(Math.round(whx_scaleMax * whx_i / 4)), whx_padding.left - 6, whx_y);
  }

  if (!whx_data.length) {
    whx_ctx.textAlign = 'center';
    whx_ctx.fillStyle = '#a3b0ac';
    whx_ctx.fillText('暂无数据', whx_setup.whx_width / 2, whx_setup.whx_height / 2);
    return;
  }

  const whx_step = whx_plotW / whx_data.length;
  const whx_barW = Math.min(40, whx_step * 0.48);

  whx_data.forEach(function (whx_item, whx_index) {
    const whx_barH = (whx_item.whx_value / whx_scaleMax) * whx_plotH;
    const whx_x = whx_padding.left + whx_step * whx_index + (whx_step - whx_barW) / 2;
    const whx_y = whx_padding.top + whx_plotH - whx_barH;
    const whx_gradient = whx_ctx.createLinearGradient(0, whx_y, 0, whx_y + whx_barH);
    whx_gradient.addColorStop(0, '#3ae3cf');
    whx_gradient.addColorStop(1, '#00a892');

    whx_ctx.fillStyle = whx_gradient;
    if (whx_ctx.roundRect) {
      whx_ctx.beginPath();
      whx_ctx.roundRect(whx_x, whx_y, whx_barW, whx_barH, [5, 5, 0, 0]);
      whx_ctx.fill();
    } else {
      whx_ctx.fillRect(whx_x, whx_y, whx_barW, whx_barH);
    }

    whx_ctx.fillStyle = '#3f4f4b';
    whx_ctx.textAlign = 'center';
    whx_ctx.fillText(String(whx_item.whx_value), whx_x + whx_barW / 2, whx_y - 7);

    whx_ctx.fillStyle = '#7f8f8b';
    whx_ctx.fillText(whx_item.whx_name, whx_x + whx_barW / 2, whx_padding.top + whx_plotH + 13);
  });
}

function whx_adminDrawLikesChart(whx_chartData) {
  const whx_canvas = document.getElementById('whx_chartLikes');
  if (!whx_canvas || whx_canvas.clientWidth === 0) {
    return;
  }

  const whx_setup = whx_adminSetupCanvas(whx_canvas);
  const whx_ctx = whx_setup.whx_context;
  const whx_data = whx_chartData || [];
  const whx_padding = { left: 104, right: 46, top: 12, bottom: 12 };
  const whx_plotW = whx_setup.whx_width - whx_padding.left - whx_padding.right;
  const whx_plotH = whx_setup.whx_height - whx_padding.top - whx_padding.bottom;
  const whx_max = Math.max(1, Math.max.apply(null, whx_data.map(function (whx_item) {
    return whx_item.whx_value;
  })));

  if (!whx_data.length) {
    whx_ctx.textAlign = 'center';
    whx_ctx.fillStyle = '#a3b0ac';
    whx_ctx.font = '11px -apple-system, "PingFang SC", sans-serif';
    whx_ctx.fillText('暂无数据', whx_setup.whx_width / 2, whx_setup.whx_height / 2);
    return;
  }

  const whx_rowH = whx_plotH / whx_data.length;
  const whx_barH = Math.min(13, whx_rowH * 0.42);

  whx_data.forEach(function (whx_item, whx_index) {
    const whx_y = whx_padding.top + whx_rowH * whx_index + (whx_rowH - whx_barH) / 2;
    const whx_barW = Math.max(4, (whx_item.whx_value / whx_max) * whx_plotW);

    whx_ctx.fillStyle = '#f1f5f4';
    whx_ctx.fillRect(whx_padding.left, whx_y, whx_plotW, whx_barH);

    const whx_gradient = whx_ctx.createLinearGradient(whx_padding.left, 0, whx_padding.left + whx_barW, 0);
    whx_gradient.addColorStop(0, '#00b49b');
    whx_gradient.addColorStop(1, '#55e8d8');
    whx_ctx.fillStyle = whx_gradient;
    whx_ctx.fillRect(whx_padding.left, whx_y, whx_barW, whx_barH);

    whx_ctx.font = '10px -apple-system, "PingFang SC", sans-serif';
    whx_ctx.textAlign = 'right';
    whx_ctx.textBaseline = 'middle';
    whx_ctx.fillStyle = '#5d6d69';
    whx_ctx.fillText(whx_item.whx_name, whx_padding.left - 8, whx_y + whx_barH / 2);

    whx_ctx.textAlign = 'left';
    whx_ctx.fillStyle = '#0b8b7e';
    whx_ctx.fillText(String(whx_item.whx_value), whx_padding.left + whx_barW + 7, whx_y + whx_barH / 2);
  });
}

async function whx_adminLoadDashboard() {
  try {
    const whx_data = await whx_adminApi('/admin/dashboard');
    whx_adminState.dashboard = whx_data;
    whx_adminCountUp(document.getElementById('whx_statPosts'), whx_data.whx_stats.whx_posts);
    whx_adminCountUp(document.getElementById('whx_statProducts'), whx_data.whx_stats.whx_products);
    whx_adminCountUp(document.getElementById('whx_statUsers'), whx_data.whx_stats.whx_users);
    whx_adminCountUp(document.getElementById('whx_statLikes'), whx_data.whx_stats.whx_likes);
    whx_adminDrawCategoryChart(whx_data.whx_charts.whx_postsByCategory);
    whx_adminDrawLikesChart(whx_data.whx_charts.whx_likesTop);
  } catch (whx_error) {
    console.error('仪表盘加载失败：', whx_error);
    whx_adminToast(whx_error.message);
  }
}

function whx_adminBindEvents() {
  document.getElementById('whx_adminLoginBtn').addEventListener('click', whx_adminLogin);
  document.getElementById('whx_adminPass').addEventListener('keydown', function (whx_event) {
    if (whx_event.key === 'Enter') {
      whx_adminLogin();
    }
  });

  document.getElementById('whx_adminLogout').addEventListener('click', function () {
    whx_adminLogout();
  });

  document.getElementById('whx_sideNav').addEventListener('click', function (whx_event) {
    const whx_btn = whx_event.target.closest('[data-whx-view]');
    if (whx_btn) {
      whx_adminSwitchView(whx_btn.getAttribute('data-whx-view'));
    }
  });

  document.getElementById('whx_adminSearchBtn').addEventListener('click', function () {
    whx_adminState.keyword = document.getElementById('whx_adminSearch').value.trim();
    whx_adminState.page = 1;
    whx_adminLoadList();
  });

  document.getElementById('whx_adminSearch').addEventListener('keydown', function (whx_event) {
    if (whx_event.key === 'Enter') {
      whx_adminState.keyword = whx_event.currentTarget.value.trim();
      whx_adminState.page = 1;
      whx_adminLoadList();
    }
  });

  document.getElementById('whx_adminAdd').addEventListener('click', function () {
    whx_adminOpenModal(null);
  });

  document.getElementById('whx_pagePrev').addEventListener('click', function () {
    if (whx_adminState.page > 1) {
      whx_adminState.page -= 1;
      whx_adminLoadList();
    }
  });

  document.getElementById('whx_pageNext').addEventListener('click', function () {
    if (whx_adminState.page < whx_adminState.totalPages) {
      whx_adminState.page += 1;
      whx_adminLoadList();
    }
  });

  document.getElementById('whx_modalCancel').addEventListener('click', whx_adminCloseModal);
  document.getElementById('whx_modalSave').addEventListener('click', whx_adminSaveModal);
  document.getElementById('whx_adminModal').addEventListener('click', function (whx_event) {
    if (whx_event.target.id === 'whx_adminModal') {
      whx_adminCloseModal();
    }
  });

  document.addEventListener('keydown', function (whx_event) {
    if (whx_event.key === 'Escape' && !document.getElementById('whx_adminModal').hidden) {
      whx_adminCloseModal();
    }
  });

  let whx_resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(whx_resizeTimer);
    whx_resizeTimer = setTimeout(function () {
      if (whx_adminState.view === 'dashboard' && whx_adminState.dashboard) {
        whx_adminDrawCategoryChart(whx_adminState.dashboard.whx_charts.whx_postsByCategory);
        whx_adminDrawLikesChart(whx_adminState.dashboard.whx_charts.whx_likesTop);
      }
    }, 180);
  });
}

document.addEventListener('DOMContentLoaded', async function () {
  whx_adminBindEvents();

  if (!whx_adminState.token) {
    try {
      await fetch(whx_adminApiBase() + '/health', { headers: { 'X-Pinggy-No-Screen': '1' } });
    } catch (whx_error) {
      document.getElementById('whx_adminError').textContent = '后端服务未连接，请先在 backend 目录执行 npm start';
    }
    return;
  }

  try {
    const whx_profile = await whx_adminApi('/admin/profile');
    whx_adminState.adminName = whx_profile.whx_name;
    whx_adminShowApp();
  } catch (whx_error) {
    console.error('登录态校验失败：', whx_error);
    whx_adminLogout();
  }
});
