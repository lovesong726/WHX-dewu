/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const express = require('express');
const { whx_getHealth } = require('../controllers/whx_healthController');
const {
  whx_getPosts,
  whx_getPostDetail,
  whx_getProducts,
  whx_getProductDetail,
  whx_search
} = require('../controllers/whx_contentController');
const { whx_getRankings } = require('../controllers/whx_rankController');
const { whx_login } = require('../controllers/whx_authController');
const { whx_chat } = require('../controllers/whx_chatController');

const whx_router = express.Router();

whx_router.get('/health', whx_getHealth);

// 内容列表与详情
whx_router.get('/posts', whx_getPosts);
whx_router.get('/posts/:id', whx_getPostDetail);
whx_router.get('/products', whx_getProducts);
whx_router.get('/products/:id', whx_getProductDetail);

// 搜索与榜单
whx_router.get('/search', whx_search);
whx_router.get('/rankings', whx_getRankings);

// 登录
whx_router.post('/login', whx_login);

// 硅基流动大模型对话（AI 导购）
whx_router.post('/chat', whx_chat);

module.exports = whx_router;
