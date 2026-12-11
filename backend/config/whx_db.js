/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

const whx_dbName = process.env.DB_NAME || 'whx_three_level';

const whx_pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: whx_dbName,
  charset: 'utf8mb4',
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true
});

function whx_toDate(whx_value) {
  const whx_date = whx_value ? new Date(whx_value) : new Date();
  return isNaN(whx_date.getTime()) ? new Date() : whx_date;
}

async function whx_runSchema() {
  const whx_sql = fs.readFileSync(path.join(__dirname, '../database/whx_schema.sql'), 'utf8');
  const whx_statements = whx_sql
    .split(/;\s*(?:\r?\n|$)/)
    .map(function (whx_stmt) {
      return whx_stmt.replace(/^\s*--.*$/gm, '').trim();
    })
    .filter(Boolean);

  for (const whx_stmt of whx_statements) {
    await whx_pool.query(whx_stmt);
  }
}

async function whx_seedFromJson() {
  const whx_data = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/whx_data.json'), 'utf8'));
  const whx_conn = await whx_pool.getConnection();
  try {
    await whx_conn.beginTransaction();

    for (let whx_i = 0; whx_i < whx_data.users.length; whx_i += 1) {
      const whx_user = whx_data.users[whx_i];
      await whx_conn.query(
        'INSERT INTO whx_users (whx_id, whx_name, whx_phone, whx_level, whx_status, whx_city, whx_join_days, whx_register_time, whx_password_hash, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          whx_user.whx_id,
          whx_user.whx_name || '得物用户',
          whx_user.whx_phone || '',
          whx_user.whx_level || 'Lv1',
          whx_user.whx_status || '正常',
          whx_user.whx_city || '未知',
          Number(whx_user.whx_joinDays) || 0,
          whx_toDate(whx_user.whx_registerTime),
          whx_user.whx_passwordHash || '',
          whx_i
        ]
      );
    }

    for (let whx_i = 0; whx_i < whx_data.posts.length; whx_i += 1) {
      const whx_post = whx_data.posts[whx_i];
      const whx_product = whx_post.whx_product || {};
      await whx_conn.query(
        'INSERT INTO whx_posts (whx_id, whx_title, whx_author, whx_avatar, whx_likes, whx_image, whx_category, whx_body, whx_product_name, whx_product_thumb, whx_product_tag, whx_created_at, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          whx_post.whx_id,
          whx_post.whx_title || '',
          whx_post.whx_author || '',
          whx_post.whx_avatar || '',
          Number(whx_post.whx_likes) || 0,
          whx_post.whx_image || '',
          whx_post.whx_category || '穿搭',
          whx_post.whx_body || '',
          whx_product.whx_name || '',
          whx_product.whx_thumb || '',
          whx_product.whx_tag || '',
          whx_toDate(whx_post.whx_createdAt),
          whx_i
        ]
      );
      const whx_images = Array.isArray(whx_post.whx_images) && whx_post.whx_images.length
        ? whx_post.whx_images
        : [whx_post.whx_image].filter(Boolean);
      for (let whx_j = 0; whx_j < whx_images.length; whx_j += 1) {
        await whx_conn.query('INSERT INTO whx_post_images (whx_post_id, whx_sort, whx_image) VALUES (?, ?, ?)', [whx_post.whx_id, whx_j, whx_images[whx_j]]);
      }
    }

    for (let whx_i = 0; whx_i < whx_data.products.length; whx_i += 1) {
      const whx_product = whx_data.products[whx_i];
      const whx_snapshot = whx_product.whx_product || {};
      await whx_conn.query(
        'INSERT INTO whx_products (whx_id, whx_name, whx_image, whx_price, whx_origin, whx_rating, whx_reviews, whx_paid, whx_tag, whx_category, whx_title, whx_author, whx_avatar, whx_likes, whx_body, whx_product_name, whx_product_thumb, whx_product_tag, whx_created_at, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          whx_product.whx_id,
          whx_product.whx_name || '',
          whx_product.whx_image || '',
          Number(whx_product.whx_price) || 0,
          Number(whx_product.whx_origin) || 0,
          String(whx_product.whx_rating || ''),
          String(whx_product.whx_reviews || ''),
          String(whx_product.whx_paid || ''),
          whx_product.whx_tag || '',
          whx_product.whx_category || '包袋',
          whx_product.whx_title || '',
          whx_product.whx_author || '',
          whx_product.whx_avatar || '',
          Number(whx_product.whx_likes) || 0,
          whx_product.whx_body || '',
          whx_snapshot.whx_name || '',
          whx_snapshot.whx_thumb || '',
          whx_snapshot.whx_tag || '',
          whx_toDate(whx_product.whx_createdAt),
          whx_i
        ]
      );
      const whx_images = Array.isArray(whx_product.whx_images) && whx_product.whx_images.length
        ? whx_product.whx_images
        : [whx_product.whx_image].filter(Boolean);
      for (let whx_j = 0; whx_j < whx_images.length; whx_j += 1) {
        await whx_conn.query('INSERT INTO whx_product_images (whx_product_id, whx_sort, whx_image) VALUES (?, ?, ?)', [whx_product.whx_id, whx_j, whx_images[whx_j]]);
      }
    }

    const whx_rankGroups = [
      ['hot', whx_data.hotList || []],
      ['activity', whx_data.activityList || []]
    ];
    for (const [whx_kind, whx_items] of whx_rankGroups) {
      for (let whx_i = 0; whx_i < whx_items.length; whx_i += 1) {
        const whx_item = whx_items[whx_i];
        const whx_text = typeof whx_item === 'string' ? whx_item : (whx_item.whx_text || whx_item.whx_title || whx_item.whx_name || '');
        const whx_tag = typeof whx_item === 'string' ? '' : (whx_item.whx_tag || '');
        await whx_conn.query('INSERT INTO whx_rank_items (whx_kind, whx_rank, whx_text, whx_tag) VALUES (?, ?, ?, ?)', [whx_kind, whx_i + 1, whx_text, whx_tag]);
      }
    }

    const whx_words = whx_data.suggestions || [];
    for (let whx_i = 0; whx_i < whx_words.length; whx_i += 1) {
      const whx_item = whx_words[whx_i];
      const whx_word = typeof whx_item === 'string' ? whx_item : (whx_item.whx_word || whx_item.whx_text || '');
      if (!whx_word) continue;
      await whx_conn.query('INSERT INTO whx_suggestions (whx_word, whx_sort) VALUES (?, ?)', [whx_word, whx_i]);
    }

    await whx_conn.commit();
    console.log('[whx_db] 已从 whx_data.json 导入初始数据');
  } catch (whx_err) {
    await whx_conn.rollback();
    throw whx_err;
  } finally {
    whx_conn.release();
  }
}

async function whx_initDatabase() {
  const whx_adminConn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    allowPublicKeyRetrieval: true
  });
  try {
    await whx_adminConn.query(
      'CREATE DATABASE IF NOT EXISTS `' + whx_dbName + '` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci'
    );
  } finally {
    await whx_adminConn.end();
  }

  await whx_runSchema();

  const [whx_rows] = await whx_pool.query('SELECT COUNT(*) AS whx_count FROM whx_posts');
  if (Number(whx_rows[0].whx_count) === 0) {
    await whx_seedFromJson();
  }
  console.log('[whx_db] MySQL 初始化完成：' + whx_dbName);
}

module.exports = {
  whx_pool,
  whx_initDatabase
};
