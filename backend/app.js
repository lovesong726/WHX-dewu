/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const whx_routes = require('./routes/whx_api');
const whx_db = require('./config/whx_db');

const whx_app = express();
const whx_port = 8213;

whx_app.use(cors());
whx_app.use(express.json());
whx_app.use(express.static(path.join(__dirname, '../frontend')));

whx_app.use('/api', whx_routes);

whx_app.use((whx_err, whx_req, whx_res, whx_next) => {
  console.error('[whx_api] 未捕获异常：', whx_err);
  whx_res.status(500).json({ code: 1, message: '服务器错误', data: null });
});

async function whx_start() {
  if (String(process.env.DB_DRIVER || 'mysql').toLowerCase() !== 'json') {
    await whx_db.whx_initDatabase();
  }
  whx_app.listen(whx_port, () => {
    console.log(`服务已启动：http://localhost:${whx_port}`);
  });
}

whx_start().catch((whx_err) => {
  console.error('[whx_db] 数据库初始化失败：', whx_err.message);
  process.exit(1);
});

