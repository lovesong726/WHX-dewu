/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
function whx_getHealth(whx_req, whx_res) {
  whx_res.json({
    code: 0,
    message: '服务运行正常',
    data: {
      whx_time: new Date().toISOString()
    }
  });
}

module.exports = { whx_getHealth };
