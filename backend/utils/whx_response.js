/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
function whx_send(whx_res, whx_code, whx_message, whx_data, whx_status) {
  whx_res.status(whx_status || 200).json({
    code: whx_code,
    message: whx_message,
    data: whx_data === undefined ? null : whx_data
  });
}

module.exports = { whx_send };
