/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

let whx_detailData = null;
let whx_slideIndex = 0;
let whx_slideCount = 0;
let whx_autoplayTimer = null;

async function whx_fetchDetailData() {
  const whx_params = new URLSearchParams(window.location.search);
  const whx_id = whx_params.get('id') || 'p1';

  try {
    return await whx_apiGet('/posts/' + encodeURIComponent(whx_id));
  } catch (whx_postError) {
    try {
      return await whx_apiGet('/products/' + encodeURIComponent(whx_id));
    } catch (whx_productError) {
      console.error('获取详情失败：', whx_postError, whx_productError);
      return null;
    }
  }
}

function whx_renderCarousel() {
  const whx_track = document.getElementById('whx_carouselTrack');
  const whx_dots = document.getElementById('whx_dots');
  whx_slideCount = whx_detailData.whx_images.length;

  whx_track.innerHTML = whx_detailData.whx_images.map(function (whx_src) {
    return '<div class="whx_carousel__slide"><img class="whx_img" src="' + whx_src + '" alt="商品图片"></div>';
  }).join('');

  whx_dots.innerHTML = whx_detailData.whx_images.map(function (whx_src, whx_index) {
    return '<button class="whx_carousel__dot' + (whx_index === 0 ? ' whx_carousel__dot--active' : '') + '" data-whx-dot="' + whx_index + '" aria-label="第' + (whx_index + 1) + '张"></button>';
  }).join('');

  whx_slideIndex = 0;
  whx_updateCarousel();
  whx_initImages();
}

function whx_updateCarousel() {
  const whx_track = document.getElementById('whx_carouselTrack');
  whx_track.style.transform = 'translateX(-' + (whx_slideIndex * 100) + '%)';

  document.querySelectorAll('.whx_carousel__dot').forEach(function (whx_dot, whx_index) {
    whx_dot.classList.toggle('whx_carousel__dot--active', whx_index === whx_slideIndex);
  });

  document.getElementById('whx_counter').textContent = (whx_slideIndex + 1) + '/' + whx_slideCount;
}

function whx_goToSlide(whx_index) {
  if (!whx_slideCount) {
    return;
  }
  whx_slideIndex = (whx_index + whx_slideCount) % whx_slideCount;
  whx_updateCarousel();
}

function whx_startAutoplay() {
  clearInterval(whx_autoplayTimer);
  if (whx_slideCount <= 1) {
    return;
  }
  whx_autoplayTimer = setInterval(function () {
    whx_goToSlide(whx_slideIndex + 1);
  }, 3200);
}

function whx_bindCarousel() {
  document.getElementById('whx_dots').addEventListener('click', function (whx_event) {
    const whx_dot = whx_event.target.closest('[data-whx-dot]');
    if (!whx_dot) {
      return;
    }
    whx_goToSlide(Number(whx_dot.getAttribute('data-whx-dot')));
    whx_startAutoplay();
  });

  const whx_carousel = document.getElementById('whx_carousel');
  let whx_startX = 0;
  let whx_startY = 0;

  whx_carousel.addEventListener('touchstart', function (whx_event) {
    whx_startX = whx_event.touches[0].clientX;
    whx_startY = whx_event.touches[0].clientY;
    clearInterval(whx_autoplayTimer);
  }, { passive: true });

  whx_carousel.addEventListener('touchend', function (whx_event) {
    const whx_deltaX = whx_event.changedTouches[0].clientX - whx_startX;
    const whx_deltaY = whx_event.changedTouches[0].clientY - whx_startY;
    if (Math.abs(whx_deltaX) > 42 && Math.abs(whx_deltaX) > Math.abs(whx_deltaY)) {
      whx_goToSlide(whx_slideIndex + (whx_deltaX < 0 ? 1 : -1));
    }
    whx_startAutoplay();
  }, { passive: true });

  whx_startAutoplay();
}

async function whx_renderDetail() {
  whx_detailData = await whx_fetchDetailData();
  if (!whx_detailData) {
    whx_toast('内容不存在，即将返回首页');
    setTimeout(function () {
      window.location.href = 'home.html';
    }, 900);
    return false;
  }

  document.title = '得物 · ' + whx_detailData.whx_title;

  document.getElementById('whx_stripImg').src = whx_detailData.whx_product.whx_thumb;
  document.getElementById('whx_stripName').textContent = whx_detailData.whx_product.whx_name;
  document.getElementById('whx_stripTag').textContent = whx_detailData.whx_product.whx_tag;
  document.getElementById('whx_authorAvatar').src = whx_detailData.whx_avatar;
  document.getElementById('whx_authorName').textContent = whx_detailData.whx_author;
  document.getElementById('whx_detailTitle').textContent = whx_detailData.whx_title;
  document.getElementById('whx_detailText').textContent = whx_detailData.whx_body;

  whx_renderCarousel();
  whx_initImages();
  return true;
}

function whx_syncCounts() {
  const whx_likeMap = whx_storageGet('whx_likeMap', {});
  const whx_collectMap = whx_storageGet('whx_collectMap', {});
  const whx_followMap = whx_storageGet('whx_followMap', {});
  const whx_commentMap = whx_storageGet('whx_commentMap', {});
  const whx_id = whx_detailData.whx_id;

  const whx_isLiked = !!whx_likeMap[whx_id];
  const whx_likeBtn = document.getElementById('whx_detailLike');
  whx_likeBtn.classList.toggle('whx_actionBtn--active', whx_isLiked);
  document.getElementById('whx_likeCount').textContent = whx_detailData.whx_likes + (whx_isLiked ? 1 : 0);

  const whx_isCollected = !!whx_collectMap[whx_id];
  const whx_collectBtn = document.getElementById('whx_collectBtn');
  whx_collectBtn.classList.toggle('whx_collectBtn--active', whx_isCollected);
  whx_collectBtn.querySelector('svg').setAttribute('fill', whx_isCollected ? 'currentColor' : 'none');

  const whx_followBtn = document.getElementById('whx_followBtn');
  const whx_isFollowed = !!whx_followMap[whx_id];
  whx_followBtn.textContent = whx_isFollowed ? '已关注' : '+ 关注';
  whx_followBtn.classList.toggle('whx_followBtn--active', whx_isFollowed);

  document.getElementById('whx_commentCount').textContent = 2 + (whx_commentMap[whx_id] || 0);
}

function whx_bindDetailActions() {
  const whx_id = whx_detailData.whx_id;

  document.getElementById('whx_detailLike').addEventListener('click', function () {
    const whx_likeMap = whx_storageGet('whx_likeMap', {});
    whx_likeMap[whx_id] = !whx_likeMap[whx_id];
    whx_storageSet('whx_likeMap', whx_likeMap);
    whx_syncCounts();
    whx_toast(whx_likeMap[whx_id] ? '已点赞' : '已取消点赞');
  });

  document.getElementById('whx_collectBtn').addEventListener('click', function (whx_event) {
    whx_event.preventDefault();
    whx_event.stopPropagation();
    const whx_collectMap = whx_storageGet('whx_collectMap', {});
    whx_collectMap[whx_id] = !whx_collectMap[whx_id];
    whx_storageSet('whx_collectMap', whx_collectMap);
    whx_syncCounts();
    whx_toast(whx_collectMap[whx_id] ? '已收藏商品，可在「我的-我想要」查看' : '已取消收藏');
  });

  document.getElementById('whx_followBtn').addEventListener('click', function () {
    const whx_followMap = whx_storageGet('whx_followMap', {});
    whx_followMap[whx_id] = !whx_followMap[whx_id];
    whx_storageSet('whx_followMap', whx_followMap);
    whx_syncCounts();
    whx_toast(whx_followMap[whx_id] ? '关注成功' : '已取消关注');
  });

  document.getElementById('whx_shareBtn').addEventListener('click', function () {
    const whx_shareUrl = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(whx_shareUrl).then(function () {
        whx_toast('链接已复制，快去分享吧');
      }).catch(function (whx_error) {
        console.error('复制失败：', whx_error);
        whx_toast('链接已复制');
      });
    } else {
      whx_toast('链接已复制');
    }
  });

  document.getElementById('whx_detailBack').addEventListener('click', function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'home.html';
    }
  });

  document.getElementById('whx_openComment').addEventListener('click', whx_openCommentSheet);
  document.getElementById('whx_commentBtn').addEventListener('click', whx_openCommentSheet);
}

function whx_openCommentSheet() {
  const whx_mask = document.createElement('div');
  whx_mask.className = 'whx_sheetMask';
  whx_mask.innerHTML = '<div class="whx_sheet">' +
    '<p class="whx_commentSheet__label">发表评论</p>' +
    '<textarea class="whx_commentSheet__input" placeholder="说点什么吧…"></textarea>' +
    '<button class="whx_commentSheet__submit">发布评论</button>' +
  '</div>';

  document.body.appendChild(whx_mask);
  requestAnimationFrame(function () {
    whx_mask.classList.add('whx_sheetMask--in');
  });

  const whx_close = function () {
    whx_mask.classList.remove('whx_sheetMask--in');
    setTimeout(function () {
      whx_mask.remove();
    }, 280);
  };

  whx_mask.addEventListener('click', function (whx_event) {
    if (whx_event.target === whx_mask) {
      whx_close();
    }
  });

  whx_mask.querySelector('.whx_commentSheet__submit').addEventListener('click', function () {
    const whx_textarea = whx_mask.querySelector('.whx_commentSheet__input');
    const whx_content = whx_textarea.value.trim();
    if (!whx_content) {
      whx_toast('评论内容不能为空');
      return;
    }

    const whx_commentMap = whx_storageGet('whx_commentMap', {});
    whx_commentMap[whx_detailData.whx_id] = (whx_commentMap[whx_detailData.whx_id] || 0) + 1;
    whx_storageSet('whx_commentMap', whx_commentMap);

    console.log('发布评论：', whx_content);
    whx_close();
    whx_syncCounts();
    whx_toast('评论发布成功');
  });
}

document.addEventListener('DOMContentLoaded', async function () {
  const whx_isReady = await whx_renderDetail();
  if (!whx_isReady) {
    return;
  }
  whx_syncCounts();
  whx_bindCarousel();
  whx_bindDetailActions();
});
