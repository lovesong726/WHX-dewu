/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const whx_model = require('../models/whx_dataModel');
const { whx_send } = require('../utils/whx_response');

async function whx_getPosts(whx_req, whx_res) {
  const whx_category = whx_req.query.category || '';
  const whx_list = await whx_model.whx_getPosts(whx_category);
  whx_send(whx_res, 0, '获取成功', {
    whx_list: whx_list,
    whx_total: whx_list.length,
    whx_category: whx_category || '推荐'
  });
}

async function whx_getPostDetail(whx_req, whx_res) {
  const whx_post = await whx_model.whx_getPostById(whx_req.params.id);
  if (!whx_post) {
    whx_send(whx_res, 1, '笔记不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '获取成功', whx_post);
}

async function whx_getProducts(whx_req, whx_res) {
  const whx_category = whx_req.query.category || '';
  const whx_list = await whx_model.whx_getProducts(whx_category);
  whx_send(whx_res, 0, '获取成功', {
    whx_list: whx_list,
    whx_total: whx_list.length,
    whx_category: whx_category || '推荐'
  });
}

async function whx_getProductDetail(whx_req, whx_res) {
  const whx_product = await whx_model.whx_getProductById(whx_req.params.id);
  if (!whx_product) {
    whx_send(whx_res, 1, '商品不存在', null, 404);
    return;
  }
  whx_send(whx_res, 0, '获取成功', whx_product);
}

async function whx_search(whx_req, whx_res) {
  const whx_keyword = String(whx_req.query.keyword || '').trim();
  if (!whx_keyword) {
    whx_send(whx_res, 1, '请输入搜索关键词', { whx_list: [], whx_total: 0 }, 400);
    return;
  }

  const whx_list = await whx_model.whx_search(whx_keyword);
  whx_send(whx_res, 0, '搜索成功', {
    whx_list: whx_list,
    whx_total: whx_list.length,
    whx_keyword: whx_keyword
  });
}

module.exports = {
  whx_getPosts,
  whx_getPostDetail,
  whx_getProducts,
  whx_getProductDetail,
  whx_search
};
