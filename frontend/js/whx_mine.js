/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

document.addEventListener('DOMContentLoaded', function () {
  const whx_bg = document.getElementById('whx_mineBg');
  const whx_avatar = document.getElementById('whx_mineAvatar');
  whx_bg.src = whx_images.tealBg;
  whx_avatar.src = whx_images.avatar2;

  whx_initImages();

  const whx_user = whx_storageGet('whx_user', null);
  if (whx_user && whx_user.whx_phone) {
    console.log('当前登录手机号：', whx_user.whx_phone);
    if (whx_user.whx_name) {
      document.getElementById('whx_mineName').textContent = whx_user.whx_name;
    }
    if (whx_user.whx_level) {
      const whx_level = document.querySelector('.whx_mineLevel');
      if (whx_level) {
        whx_level.textContent = whx_user.whx_level;
      }
    }
  } else {
    document.getElementById('whx_mineName').textContent = '点击登录 / 注册';
    document.querySelector('.whx_mineProfile__main').addEventListener('click', function () {
      window.location.href = 'login.html';
    });
  }

  document.querySelector('.whx_minePage').addEventListener('click', function (whx_event) {
    const whx_target = whx_event.target.closest('[data-whx-mine-tip]');
    if (!whx_target) {
      return;
    }
    whx_toast('「' + whx_target.getAttribute('data-whx-mine-tip') + '」功能即将上线');
  });

  const whx_settingBtn = document.querySelectorAll('.whx_mineTopBtn')[1];
  whx_settingBtn.addEventListener('click', function () {
    if (!whx_user) {
      window.location.href = 'login.html';
      return;
    }
    whx_toast('设置功能即将上线');
  });
});
