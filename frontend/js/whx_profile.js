/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

let whx_profileTab = '动态';
let whx_profileFilter = '全部';
let whx_profileWork = null;

/* Canvas 粒子动画：个人中心顶部 */
function whx_initProfileCanvas() {
  const whx_canvas = document.getElementById('whx_profileCanvas');
  const whx_context = whx_canvas.getContext('2d');
  let whx_width = 0;
  let whx_height = 0;
  let whx_particles = [];

  function whx_resizeCanvas() {
    const whx_rect = whx_canvas.parentElement.getBoundingClientRect();
    const whx_ratio = window.devicePixelRatio || 1;
    whx_width = whx_rect.width;
    whx_height = whx_rect.height;
    whx_canvas.width = whx_width * whx_ratio;
    whx_canvas.height = whx_height * whx_ratio;
    whx_context.setTransform(whx_ratio, 0, 0, whx_ratio, 0, 0);
  }

  function whx_createParticles() {
    whx_particles = [];
    for (let whx_index = 0; whx_index < 30; whx_index += 1) {
      whx_particles.push({
        whx_x: Math.random() * whx_width,
        whx_y: Math.random() * whx_height,
        whx_r: 1 + Math.random() * 3.2,
        whx_speedY: 0.15 + Math.random() * 0.5,
        whx_speedX: (Math.random() - 0.5) * 0.2,
        whx_alpha: 0.15 + Math.random() * 0.45
      });
    }
  }

  function whx_drawParticles() {
    whx_context.clearRect(0, 0, whx_width, whx_height);

    const whx_glow = whx_context.createRadialGradient(whx_width * 0.75, whx_height * 0.2, 10, whx_width * 0.75, whx_height * 0.2, whx_width * 0.7);
    whx_glow.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    whx_glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    whx_context.fillStyle = whx_glow;
    whx_context.fillRect(0, 0, whx_width, whx_height);

    whx_particles.forEach(function (whx_particle) {
      whx_particle.whx_y -= whx_particle.whx_speedY;
      whx_particle.whx_x += whx_particle.whx_speedX;

      if (whx_particle.whx_y < -10) {
        whx_particle.whx_y = whx_height + 10;
        whx_particle.whx_x = Math.random() * whx_width;
      }
      if (whx_particle.whx_x < -10) {
        whx_particle.whx_x = whx_width + 10;
      }
      if (whx_particle.whx_x > whx_width + 10) {
        whx_particle.whx_x = -10;
      }

      whx_context.beginPath();
      whx_context.arc(whx_particle.whx_x, whx_particle.whx_y, whx_particle.whx_r, 0, Math.PI * 2);
      whx_context.fillStyle = 'rgba(255, 255, 255, ' + whx_particle.whx_alpha + ')';
      whx_context.fill();
    });

    window.requestAnimationFrame(whx_drawParticles);
  }

  whx_resizeCanvas();
  whx_createParticles();
  whx_drawParticles();

  window.addEventListener('resize', function () {
    whx_resizeCanvas();
    whx_createParticles();
  });
}

function whx_renderProfileContent() {
  const whx_content = document.getElementById('whx_profileContent');

  if (whx_profileTab !== '动态') {
    const whx_emptyText = {
      '视频': '还没有发布过视频',
      '收藏': '还没有收藏的内容',
      '赞过': '还没有赞过的内容',
      '私密': '私密内容仅自己可见'
    };
    whx_content.innerHTML = '<p class="whx_profileEmpty">' + (whx_emptyText[whx_profileTab] || '暂无内容') + '</p>';
    return;
  }

  const whx_work = whx_profileWork;
  const whx_showWork = whx_profileFilter === '全部' || whx_profileFilter === '好物评价';

  whx_content.innerHTML =
    '<div class="whx_profileFilter">' +
      '<button class="whx_profileFilter__item' + (whx_profileFilter === '全部' ? ' whx_profileFilter__item--active' : '') + '" data-whx-pfilter="全部">全部 1</button>' +
      '<button class="whx_profileFilter__item' + (whx_profileFilter === '好物评价' ? ' whx_profileFilter__item--active' : '') + '" data-whx-pfilter="好物评价">好物评价 1</button>' +
    '</div>' +
    '<div class="whx_profileGrid">' +
      '<button class="whx_newPost" id="whx_newPost">' +
        '<span class="whx_newPost__camera"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg></span>' +
        '发布新动态' +
      '</button>' +
      (whx_showWork && whx_work ?
        '<article class="whx_workCard">' +
          '<div class="whx_workCard__media">' +
            '<img class="whx_img" src="' + whx_work.whx_image + '" alt="' + whx_work.whx_title + '">' +
            '<span class="whx_workCard__views"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>146</span>' +
          '</div>' +
          '<div class="whx_workCard__body">' +
            '<p class="whx_workCard__text">' + whx_work.whx_body.replace(/\n+/g, ' ') + '</p>' +
            '<p class="whx_workCard__stars">作者评分：<em>★★★★</em><em class="whx_starEmpty">★</em></p>' +
            '<div class="whx_workCard__foot">' +
              '<img src="' + whx_work.whx_avatar + '" alt="作者头像">' +
              '<span>' + whx_work.whx_author + '</span>' +
              '<button class="whx_workCard__like" data-whx-work-like="p6" aria-label="点赞">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>' : '') +
    '</div>';

  whx_initImages();
  whx_syncWorkLike();
}

function whx_syncWorkLike() {
  const whx_likeMap = whx_storageGet('whx_likeMap', {});
  const whx_likeBtn = document.querySelector('[data-whx-work-like]');
  if (!whx_likeBtn) {
    return;
  }
  const whx_isLiked = !!whx_likeMap.p6;
  whx_likeBtn.classList.toggle('whx_workCard__like--active', whx_isLiked);
  whx_likeBtn.querySelector('svg').setAttribute('fill', whx_isLiked ? 'currentColor' : 'none');
}

function whx_bindProfileEvents() {
  document.getElementById('whx_profileTabs').addEventListener('click', function (whx_event) {
    const whx_tab = whx_event.target.closest('[data-whx-ptab]');
    if (!whx_tab) {
      return;
    }
    document.querySelectorAll('.whx_profileTabs__item').forEach(function (whx_item) {
      whx_item.classList.remove('whx_profileTabs__item--active');
    });
    whx_tab.classList.add('whx_profileTabs__item--active');
    whx_profileTab = whx_tab.getAttribute('data-whx-ptab');
    whx_profileFilter = '全部';
    whx_renderProfileContent();
  });

  document.getElementById('whx_profileContent').addEventListener('click', function (whx_event) {
    const whx_filter = whx_event.target.closest('[data-whx-pfilter]');
    if (whx_filter) {
      whx_profileFilter = whx_filter.getAttribute('data-whx-pfilter');
      whx_renderProfileContent();
      return;
    }

    if (whx_event.target.closest('#whx_newPost')) {
      whx_toast('发布功能即将上线');
      return;
    }

    const whx_likeBtn = whx_event.target.closest('[data-whx-work-like]');
    if (whx_likeBtn) {
      const whx_likeMap = whx_storageGet('whx_likeMap', {});
      whx_likeMap.p6 = !whx_likeMap.p6;
      whx_storageSet('whx_likeMap', whx_likeMap);
      whx_syncWorkLike();
      whx_toast(whx_likeMap.p6 ? '已点赞' : '已取消点赞');
    }
  });

  document.getElementById('whx_profileBack').addEventListener('click', function () {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'mine.html';
    }
  });

  document.getElementById('whx_profileMore').addEventListener('click', function () {
    whx_toast('更多操作即将上线');
  });

  document.getElementById('whx_metaverseBtn').addEventListener('click', function () {
    whx_toast('藏品空间即将开放');
  });

  document.getElementById('whx_editProfileBtn').addEventListener('click', function () {
    if (!whx_isLoggedIn()) {
      window.location.href = 'login.html';
      return;
    }
    whx_toast('编辑资料功能即将上线');
  });
}

document.addEventListener('DOMContentLoaded', async function () {
  document.getElementById('whx_profileAvatar').src = whx_images.avatar2;
  whx_initImages();

  if (!whx_isLoggedIn()) {
    whx_clearLoginState();
    const whx_nameEl = document.getElementById('whx_profileName');
    whx_nameEl.textContent = '未登录，点击登录';
    whx_nameEl.addEventListener('click', function () {
      window.location.href = 'login.html';
    });
  }

  try {
    whx_profileWork = await whx_apiGet('/posts/p6');
  } catch (whx_error) {
    console.error('获取个人动态失败：', whx_error);
  }

  whx_initProfileCanvas();
  whx_renderProfileContent();
  whx_bindProfileEvents();
});
