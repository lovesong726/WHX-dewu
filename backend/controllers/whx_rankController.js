/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const whx_model = require('../models/whx_dataModel');
const { whx_send } = require('../utils/whx_response');

async function whx_getRankings(whx_req, whx_res) {
  whx_send(whx_res, 0, '获取成功', await whx_model.whx_getRankings());
}

module.exports = { whx_getRankings };
