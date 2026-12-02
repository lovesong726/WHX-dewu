/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

let whx_currentChannel = '推荐';
let whx_postList = [];

function whx_getLikeState() {
  return whx_storageGet('whx_likeMap', {});
}

async function whx_renderFeed() {
  const whx_feed = document.getElementById('whx_feed');
  if (!whx_feed) {
    return;
  }

  whx_feed.innerHTML = '<p class="whx_empty">正在加载…</p>';

  try {
    const whx_result = await whx_apiGet('/posts?category=' + encodeURIComponent(whx_currentChannel));
    whx_postList = whx_result.whx_list;
  } catch (whx_error) {
    console.error('获取推荐列表失败：', whx_error);
    whx_feed.innerHTML = '<p class="whx_empty">列表加载失败，请稍后重试</p>';
    return;
  }

  if (!whx_postList.length) {
    whx_feed.innerHTML = '<p class="whx_empty">该频道内容正在更新中，先去「推荐」看看吧～</p>';
    return;
  }

  const whx_likeMap = whx_getLikeState();
  whx_feed.innerHTML = whx_postList.map(function (whx_post, whx_index) {
    const whx_isLiked = !!whx_likeMap[whx_post.whx_id];
    const whx_likeCount = whx_post.whx_likes + (whx_isLiked ? 1 : 0);
    const whx_tallClass = whx_index % 3 === 2 ? ' whx_post--tall' : '';

    return '<a class="whx_post whx_reveal' + whx_tallClass + '" href="detail.html?id=' + whx_post.whx_id + '">' +
      '<div class="whx_post__media">' +
        '<img class="whx_img" src="' + whx_post.whx_image + '" alt="' + whx_post.whx_title + '">' +
      '</div>' +
      '<div class="whx_post__info">' +
        '<p class="whx_post__title">' + whx_post.whx_title + '</p>' +
        '<div class="whx_post__meta">' +
          '<img class="whx_post__avatar whx_img" src="' + whx_post.whx_avatar + '" alt="作者头像">' +
          '<span class="whx_post__author">' + whx_post.whx_author + '</span>' +
          '<button class="whx_likeBtn' + (whx_isLiked ? ' whx_likeBtn--active' : '') + '" data-whx-like="' + whx_post.whx_id + '">' +
            '<svg viewBox="0 0 24 24" fill="' + (whx_isLiked ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M7 10.5V20H4.6a1.1 1.1 0 01-1.1-1.1v-7.3a1.1 1.1 0 011.1-1.1H7zm0 0l3.2-6.1a1.7 1.7 0 013 1.3L12.6 9h5a1.8 1.8 0 011.8 2.2l-1.3 7A1.8 1.8 0 0116.3 20H7"/></svg>' +
            '<span>' + whx_likeCount + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</a>';
  }).join('');

  whx_initImages();
  whx_initReveal();
}

function whx_updateLikeCount() {
  const whx_likeMap = whx_getLikeState();
  document.querySelectorAll('[data-whx-like]').forEach(function (whx_btn) {
    const whx_id = whx_btn.getAttribute('data-whx-like');
    const whx_post = whx_postList.find(function (whx_item) {
      return whx_item.whx_id === whx_id;
    });
    if (!whx_post) {
      return;
    }
    const whx_isLiked = !!whx_likeMap[whx_id];
    whx_btn.classList.toggle('whx_likeBtn--active', whx_isLiked);
    const whx_svg = whx_btn.querySelector('svg');
    if (whx_svg) {
      whx_svg.setAttribute('fill', whx_isLiked ? 'currentColor' : 'none');
    }
    const whx_count = whx_btn.querySelector('span');
    if (whx_count) {
      whx_count.textContent = whx_post.whx_likes + (whx_isLiked ? 1 : 0);
    }
  });
}

function whx_bindChannelTabs() {
  const whx_tabs = document.getElementById('whx_channelTabs');
  if (!whx_tabs) {
    return;
  }

  whx_tabs.addEventListener('click', function (whx_event) {
    const whx_target = whx_event.target.closest('[data-whx-channel]');
    if (!whx_target) {
      return;
    }

    whx_tabs.querySelectorAll('.whx_channelTabs__item').forEach(function (whx_item) {
      whx_item.classList.remove('whx_channelTabs__item--active');
    });
    whx_target.classList.add('whx_channelTabs__item--active');
    whx_currentChannel = whx_target.getAttribute('data-whx-channel');
    whx_renderFeed();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function whx_bindLikeButtons() {
  document.getElementById('whx_feed').addEventListener('click', function (whx_event) {
    const whx_btn = whx_event.target.closest('[data-whx-like]');
    if (!whx_btn) {
      return;
    }
    whx_event.preventDefault();
    whx_event.stopPropagation();

    const whx_id = whx_btn.getAttribute('data-whx-like');
    const whx_likeMap = whx_getLikeState();
    whx_likeMap[whx_id] = !whx_likeMap[whx_id];
    whx_storageSet('whx_likeMap', whx_likeMap);

    whx_toast(whx_likeMap[whx_id] ? '已点赞，可在详情页查看' : '已取消点赞');
    whx_updateLikeCount();
  });
}

function whx_bindScroll() {
  const whx_topbar = document.getElementById('whx_topbar');
  const whx_backTop = document.getElementById('whx_backTop');

  window.addEventListener('scroll', function () {
    const whx_scrollTop = window.scrollY || document.documentElement.scrollTop;
    whx_topbar.classList.toggle('whx_topbar--shadow', whx_scrollTop > 8);
    whx_backTop.classList.toggle('whx_backTop--show', whx_scrollTop > 420);
  }, { passive: true });

  whx_backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  whx_renderFeed();
  whx_bindChannelTabs();
  whx_bindLikeButtons();
  whx_bindScroll();
});
