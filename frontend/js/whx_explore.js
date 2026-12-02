/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

document.addEventListener('DOMContentLoaded', function () {
  const whx_thumbImages = document.querySelectorAll('.whx_exploreItem__thumb img');
  const whx_source = [whx_images.cosmetics, whx_images.giftSet, whx_images.sneakers];

  whx_thumbImages.forEach(function (whx_img, whx_index) {
    whx_img.src = whx_source[whx_index] || whx_images.giftSet;
    whx_img.addEventListener('load', function () {
      whx_img.classList.add('whx_img--loaded');
    });
  });

  document.getElementById('whx_exploreList').addEventListener('click', function (whx_event) {
    const whx_item = whx_event.target.closest('[data-whx-explore]');
    if (!whx_item) {
      return;
    }
    if (whx_item.getAttribute('data-whx-explore') === '消息中心') {
      window.location.href = 'chat.html';
      return;
    }
    whx_toast('「' + whx_item.getAttribute('data-whx-explore') + '」功能即将上线');
  });
});
