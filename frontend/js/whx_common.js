/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

/* Toast 提示 */
function whx_toast(whx_message) {
  const whx_oldToast = document.querySelector('.whx_toast');
  if (whx_oldToast) {
    whx_oldToast.remove();
  }

  const whx_toastEl = document.createElement('div');
  whx_toastEl.className = 'whx_toast';
  whx_toastEl.textContent = whx_message;
  document.body.appendChild(whx_toastEl);

  setTimeout(function () {
    whx_toastEl.remove();
  }, 1800);
}

/* 本地存储读写 */
function whx_storageGet(whx_key, whx_fallback) {
  try {
    const whx_value = localStorage.getItem(whx_key);
    return whx_value ? JSON.parse(whx_value) : whx_fallback;
  } catch (whx_error) {
    console.error('读取本地存储失败：', whx_error);
    return whx_fallback;
  }
}

function whx_storageSet(whx_key, whx_value) {
  try {
    localStorage.setItem(whx_key, JSON.stringify(whx_value));
  } catch (whx_error) {
    console.error('写入本地存储失败：', whx_error);
  }
}

/* 图片加载骨架屏 */
function whx_initImages() {
  document.querySelectorAll('.whx_img').forEach(function (whx_img) {
    if (whx_img.complete && whx_img.naturalWidth > 0) {
      whx_img.classList.add('whx_img--loaded');
      return;
    }
    whx_img.addEventListener('load', function () {
      whx_img.classList.add('whx_img--loaded');
    });
    whx_img.addEventListener('error', function () {
      whx_img.classList.add('whx_img--loaded');
    });
  });
}

/* 滚动进场动画 */
function whx_initReveal() {
  const whx_items = document.querySelectorAll('.whx_reveal');
  if (!whx_items.length) {
    return;
  }

  const whx_observer = new IntersectionObserver(function (whx_entries) {
    whx_entries.forEach(function (whx_entry) {
      if (whx_entry.isIntersecting) {
        whx_entry.target.classList.add('whx_reveal--in');
        whx_observer.unobserve(whx_entry.target);
      }
    });
  }, { threshold: 0.12 });

  whx_items.forEach(function (whx_item) {
    whx_observer.observe(whx_item);
  });
}

/* 页面导航（首页底部“得物”再次点击时打开，便于快速进入所有页面） */
function whx_openPageNav() {
  const whx_links = [
    { whx_href: 'home.html', whx_text: '得物首页（推荐流）' },
    { whx_href: 'index.html', whx_text: '项目导航首页' },
    { whx_href: 'buy.html', whx_text: '购买（商城）' },
    { whx_href: 'explore.html', whx_text: '探索' },
    { whx_href: 'search.html', whx_text: '搜索页' },
    { whx_href: 'detail.html?id=p1', whx_text: '种草详情页' },
    { whx_href: 'login.html', whx_text: '登录页' },
    { whx_href: 'mine.html', whx_text: '我的' },
    { whx_href: 'profile.html', whx_text: '个人中心' },
    { whx_href: 'chat.html', whx_text: '消息中心 · AI 导购' },
    { whx_href: 'admin.html', whx_text: '后台管理' }
  ];

  const whx_mask = document.createElement('div');
  whx_mask.className = 'whx_sheetMask';

  const whx_sheet = document.createElement('div');
  whx_sheet.className = 'whx_sheet';
  whx_sheet.innerHTML = '<p style="font-size:15px;font-weight:600;margin-bottom:12px;">页面导航</p>';

  whx_links.forEach(function (whx_link) {
    const whx_anchor = document.createElement('a');
    whx_anchor.href = whx_link.whx_href;
    whx_anchor.textContent = whx_link.whx_text;
    whx_anchor.style.cssText = 'display:block;padding:11px 2px;font-size:14px;border-bottom:1px solid #f5f5f5;color:#333;';
    whx_sheet.appendChild(whx_anchor);
  });

  const whx_closeBtn = document.createElement('button');
  whx_closeBtn.textContent = '关闭';
  whx_closeBtn.style.cssText = 'width:100%;margin-top:16px;height:40px;border-radius:20px;background:#f5f5f5;font-size:14px;';
  whx_closeBtn.addEventListener('click', function () {
    whx_mask.classList.remove('whx_sheetMask--in');
    setTimeout(function () {
      whx_mask.remove();
    }, 260);
  });
  whx_sheet.appendChild(whx_closeBtn);

  whx_mask.appendChild(whx_sheet);
  document.body.appendChild(whx_mask);
  requestAnimationFrame(function () {
    whx_mask.classList.add('whx_sheetMask--in');
  });

  whx_mask.addEventListener('click', function (whx_event) {
    if (whx_event.target === whx_mask) {
      whx_mask.classList.remove('whx_sheetMask--in');
      setTimeout(function () {
        whx_mask.remove();
      }, 260);
    }
  });
}

/* 底部标签栏 */
function whx_renderTabbar() {
  const whx_tabbar = document.getElementById('whx_tabbar');
  if (!whx_tabbar) {
    return;
  }

  const whx_active = document.body.getAttribute('data-whx-tab') || '';
  const whx_tabs = [
    {
      whx_key: 'home',
      whx_text: '得物',
      whx_href: 'home.html',
      whx_icon: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="currentColor"/><text x="12" y="15.4" font-size="7.4" text-anchor="middle" fill="#fff" font-family="sans-serif">得物</text></svg>'
    },
    {
      whx_key: 'buy',
      whx_text: '购买',
      whx_href: 'buy.html',
      whx_icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5.5 8.5h13l-1 12h-11l-1-12z"/><path d="M9 8.5V6a3 3 0 016 0v2.5"/></svg>'
    },
    {
      whx_key: 'explore',
      whx_text: '探索',
      whx_href: 'explore.html',
      whx_icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="6.4"/><ellipse cx="12" cy="12" rx="10" ry="3.6" transform="rotate(-22 12 12)"/></svg>'
    },
    {
      whx_key: 'mine',
      whx_text: '我',
      whx_href: 'mine.html',
      whx_icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3.5c-3.9 0-6.6 2.8-6.6 6.6v3.4c0 .8-.6 1.2-.9 1.7-.5.8.1 1.9 1 1.9.8 0 1.3-.5 1.7-1.2.4-.7 1-.7 1.3 0 .5 1 1.3 1.6 2.1 1.6.9 0 1.4-.7 1.5-1.6.1-1 .4-1.5.9-1.5s.8.5.9 1.5c.1.9.6 1.6 1.5 1.6.8 0 1.6-.6 2.1-1.6.3-.7.9-.7 1.3 0 .4.7.9 1.2 1.7 1.2.9 0 1.5-1.1 1-1.9-.3-.5-.9-.9-.9-1.7V10c0-3.8-2.7-6.5-6.6-6.5z"/></svg>'
    }
  ];

  whx_tabbar.className = 'whx_tabbar';
  whx_tabbar.innerHTML = whx_tabs.map(function (whx_tab) {
    const whx_isActive = whx_tab.whx_key === whx_active;
    return '<a class="whx_tabbar__item' + (whx_isActive ? ' whx_tabbar__item--active' : '') + '" href="' + whx_tab.whx_href + '" data-whx-tab-key="' + whx_tab.whx_key + '">' + whx_tab.whx_icon + '<span>' + whx_tab.whx_text + '</span></a>';
  }).join('');

  whx_tabbar.addEventListener('click', function (whx_event) {
    const whx_item = whx_event.target.closest('.whx_tabbar__item');
    if (!whx_item) {
      return;
    }
    if (whx_item.classList.contains('whx_tabbar__item--active')) {
      whx_event.preventDefault();
      if (whx_active === 'home') {
        whx_openPageNav();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  whx_renderTabbar();
  whx_initImages();
  whx_initReveal();
});
