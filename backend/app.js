/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const whx_routes = require('./routes/whx_api');

const whx_app = express();
const whx_port = 8213;

whx_app.use(cors());
whx_app.use(express.json());
whx_app.use(express.static(path.join(__dirname, '../frontend')));

whx_app.use('/api', whx_routes);

whx_app.listen(whx_port, () => {
  console.log(`服务已启动：http://localhost:${whx_port}`);
});
