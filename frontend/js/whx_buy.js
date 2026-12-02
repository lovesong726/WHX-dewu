/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

let whx_currentCategory = '推荐';
let whx_productList = [];

function whx_fillCategoryImages() {
  const whx_thumbs = [
    whx_images.hoodie,
    whx_images.chainBag,
    whx_images.tealTree,
    whx_images.perfume,
    whx_images.cosmetics
  ];

  document.querySelectorAll('.whx_category__thumb img').forEach(function (whx_img, whx_index) {
    whx_img.src = whx_thumbs[whx_index] || whx_images.chainBag;
    whx_img.addEventListener('load', function () {
      whx_img.classList.add('whx_img--loaded');
    });
  });
}

async function whx_renderProducts() {
  const whx_grid = document.getElementById('whx_productGrid');
  whx_grid.innerHTML = '<p class="whx_empty" style="grid-column:1/-1">正在加载…</p>';

  try {
    const whx_result = await whx_apiGet('/products?category=' + encodeURIComponent(whx_currentCategory));
    whx_productList = whx_result.whx_list;
  } catch (whx_error) {
    console.error('获取商品列表失败：', whx_error);
    whx_grid.innerHTML = '<p class="whx_empty" style="grid-column:1/-1">商品加载失败，请稍后重试</p>';
    return;
  }

  if (!whx_productList.length) {
    whx_grid.innerHTML = '<p class="whx_empty" style="grid-column:1/-1">该分类下暂无商品</p>';
    return;
  }

  whx_grid.innerHTML = whx_productList.map(function (whx_product) {
    const whx_isNew = whx_product.whx_tag.indexOf('NEW') === 0;
    const whx_tagHtml = whx_isNew
      ? '<span class="whx_product__newTag">NEW 新品发售</span><span class="whx_product__hotTag">今日+5款高热门</span>'
      : '<span class="whx_product__tag' + (whx_product.whx_tag === '礼盒可选' ? ' whx_product__tag--red' : '') + '">' + whx_product.whx_tag + '</span>';
    const whx_subHtml = whx_product.whx_rating
      ? '<em>★</em> ' + whx_product.whx_rating + '（' + whx_product.whx_reviews + '）｜' + whx_product.whx_tag
      : whx_product.whx_tag;

    return '<a class="whx_product" href="detail.html?id=' + whx_product.whx_id + '">' +
      '<div class="whx_product__media">' +
        '<img class="whx_img" src="' + whx_product.whx_image + '" alt="' + whx_product.whx_name + '">' +
        whx_tagHtml +
      '</div>' +
      '<div class="whx_product__info">' +
        '<p class="whx_product__sub">' + whx_subHtml + '</p>' +
        '<p class="whx_product__name">' + whx_product.whx_name + '</p>' +
        '<div class="whx_product__priceRow">' +
          '<span class="whx_price"><i>¥</i>' + whx_product.whx_price + '</span>' +
          '<span class="whx_origin">180天低价</span>' +
        '</div>' +
        '<p class="whx_product__paid">' + whx_product.whx_paid + '</p>' +
      '</div>' +
    '</a>';
  }).join('');

  whx_initImages();
}

function whx_switchCategory(whx_category, whx_tab) {
  whx_currentCategory = whx_category;

  document.querySelectorAll('.whx_buyTabs__item').forEach(function (whx_item) {
    whx_item.classList.remove('whx_buyTabs__item--active');
  });
  whx_tab.classList.add('whx_buyTabs__item--active');

  const whx_grid = document.getElementById('whx_productGrid');
  whx_grid.classList.add('whx_productGrid--switching');
  setTimeout(async function () {
    await whx_renderProducts();
    whx_grid.classList.remove('whx_productGrid--switching');
  }, 150);
}

function whx_bindBuyEvents() {
  document.getElementById('whx_buyTabs').addEventListener('click', function (whx_event) {
    const whx_tab = whx_event.target.closest('[data-whx-category]');
    if (!whx_tab) {
      return;
    }
    whx_switchCategory(whx_tab.getAttribute('data-whx-category'), whx_tab);
  });

  document.getElementById('whx_categoryRow').addEventListener('click', function (whx_event) {
    const whx_item = whx_event.target.closest('[data-whx-cat-tip]');
    if (!whx_item) {
      return;
    }
    whx_toast('正在为你准备「' + whx_item.getAttribute('data-whx-cat-tip') + '」专区…');
  });

  document.querySelector('.whx_promo').addEventListener('click', function () {
    whx_toast('得物公益：为贵州山区儿童建了个新球场');
  });

  const whx_header = document.getElementById('whx_buyHeader');
  window.addEventListener('scroll', function () {
    const whx_scrollTop = window.scrollY || document.documentElement.scrollTop;
    whx_header.classList.toggle('whx_buyHeader--shadow', whx_scrollTop > 8);
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', function () {
  whx_fillCategoryImages();
  whx_renderProducts();
  whx_bindBuyEvents();
});
