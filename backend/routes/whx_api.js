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
const { whx_login, whx_phoneLogin, whx_register, whx_profile } = require('../controllers/whx_authController');
const { whx_chat } = require('../controllers/whx_chatController');
const whx_admin = require('../controllers/whx_adminController');
const { whx_adminAuth } = require('../utils/whx_adminAuth');
const { whx_userAuth } = require('../utils/whx_userToken');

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

// 用户登录与注册
whx_router.post('/login', whx_login);
whx_router.post('/login/phone', whx_phoneLogin);
whx_router.post('/register', whx_register);
whx_router.get('/auth/profile', whx_userAuth, whx_profile);

// 硅基流动大模型对话（AI 导购）
whx_router.post('/chat', whx_chat);

// ===== 后台管理 =====
// 登录接口开放，其余管理接口必须携带有效 token
whx_router.post('/admin/login', whx_admin.whx_adminLogin);

whx_router.use('/admin', whx_adminAuth);

whx_router.get('/admin/profile', whx_admin.whx_adminProfile);
whx_router.get('/admin/dashboard', whx_admin.whx_adminDashboard);

whx_router.get('/admin/posts', whx_admin.whx_adminPosts);
whx_router.post('/admin/posts', whx_admin.whx_adminCreatePost);
whx_router.put('/admin/posts/:id', whx_admin.whx_adminUpdatePost);
whx_router.delete('/admin/posts/:id', whx_admin.whx_adminDeletePost);

whx_router.get('/admin/products', whx_admin.whx_adminProducts);
whx_router.post('/admin/products', whx_admin.whx_adminCreateProduct);
whx_router.put('/admin/products/:id', whx_admin.whx_adminUpdateProduct);
whx_router.delete('/admin/products/:id', whx_admin.whx_adminDeleteProduct);

whx_router.get('/admin/users', whx_admin.whx_adminUsers);
whx_router.post('/admin/users', whx_admin.whx_adminCreateUser);
whx_router.put('/admin/users/:id', whx_admin.whx_adminUpdateUser);
whx_router.delete('/admin/users/:id', whx_admin.whx_adminDeleteUser);

module.exports = whx_router;
