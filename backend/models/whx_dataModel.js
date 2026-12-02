/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
// 数据源门面：默认 MySQL（路径 A），可用 DB_DRIVER=json 回退到 JSON 文件（路径 C）
const whx_driver = String(process.env.DB_DRIVER || 'mysql').toLowerCase();

module.exports = whx_driver === 'json'
  ? require('./whx_jsonModel')
  : require('./whx_mysqlModel');
