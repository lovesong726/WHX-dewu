/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const fs = require('fs');
const path = require('path');

const whx_dataPath = path.join(__dirname, '../data/whx_data.json');
const whx_data = JSON.parse(fs.readFileSync(whx_dataPath, 'utf8'));

function whx_getPosts(whx_category) {
  if (!whx_category || whx_category === '推荐') {
    return whx_data.posts;
  }
  return whx_data.posts.filter(function (whx_post) {
    return whx_post.whx_category === whx_category;
  });
}

function whx_getPostById(whx_id) {
  return whx_data.posts.find(function (whx_post) {
    return whx_post.whx_id === whx_id;
  }) || null;
}

function whx_getProducts(whx_category) {
  if (!whx_category || whx_category === '推荐') {
    return whx_data.products;
  }
  return whx_data.products.filter(function (whx_product) {
    return whx_product.whx_category === whx_category;
  });
}

function whx_getProductById(whx_id) {
  return whx_data.products.find(function (whx_product) {
    return whx_product.whx_id === whx_id;
  }) || null;
}

function whx_search(whx_keyword) {
  const whx_lower = String(whx_keyword || '').trim().toLowerCase();
  if (!whx_lower) {
    return [];
  }

  const whx_productResults = whx_data.products.filter(function (whx_product) {
    return whx_product.whx_name.toLowerCase().indexOf(whx_lower) > -1;
  }).map(function (whx_product) {
    return {
      whx_type: 'product',
      whx_id: whx_product.whx_id,
      whx_title: whx_product.whx_name,
      whx_image: whx_product.whx_image,
      whx_price: whx_product.whx_price,
      whx_tag: whx_product.whx_tag
    };
  });

  const whx_postResults = whx_data.posts.filter(function (whx_post) {
    return whx_post.whx_title.toLowerCase().indexOf(whx_lower) > -1;
  }).map(function (whx_post) {
    return {
      whx_type: 'post',
      whx_id: whx_post.whx_id,
      whx_title: whx_post.whx_title,
      whx_image: whx_post.whx_image,
      whx_price: null,
      whx_tag: '种草笔记'
    };
  });

  return whx_productResults.concat(whx_postResults);
}

function whx_getRankings() {
  return {
    whx_hotList: whx_data.hotList,
    whx_activityList: whx_data.activityList,
    whx_suggestions: whx_data.suggestions
  };
}

module.exports = {
  whx_getPosts,
  whx_getPostById,
  whx_getProducts,
  whx_getProductById,
  whx_search,
  whx_getRankings
};
