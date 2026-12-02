/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const { whx_pool } = require('../config/whx_db');
const { whx_hashPassword } = require('../utils/whx_password');

function whx_newId(whx_prefix) {
  return whx_prefix + Date.now() + Math.floor(Math.random() * 1000);
}

function whx_mapUser(whx_row) {
  if (!whx_row) return null;
  return {
    whx_id: whx_row.whx_id,
    whx_name: whx_row.whx_name,
    whx_phone: whx_row.whx_phone,
    whx_level: whx_row.whx_level,
    whx_status: whx_row.whx_status,
    whx_city: whx_row.whx_city,
    whx_joinDays: Number(whx_row.whx_join_days) || 0,
    whx_registerTime: whx_row.whx_register_time ? new Date(whx_row.whx_register_time).toISOString() : undefined,
    whx_passwordHash: whx_row.whx_password_hash
  };
}

function whx_mapPost(whx_row, whx_images) {
  if (!whx_row) return null;
  const whx_list = whx_images && whx_images.length ? whx_images : [whx_row.whx_image].filter(Boolean);
  return {
    whx_id: whx_row.whx_id,
    whx_title: whx_row.whx_title,
    whx_author: whx_row.whx_author,
    whx_avatar: whx_row.whx_avatar,
    whx_likes: Number(whx_row.whx_likes) || 0,
    whx_image: whx_row.whx_image,
    whx_category: whx_row.whx_category,
    whx_images: whx_list,
    whx_body: whx_row.whx_body || '',
    whx_product: {
      whx_name: whx_row.whx_product_name || '',
      whx_thumb: whx_row.whx_product_thumb || '',
      whx_tag: whx_row.whx_product_tag || ''
    },
    whx_createdAt: whx_row.whx_created_at
  };
}

function whx_mapProduct(whx_row, whx_images) {
  if (!whx_row) return null;
  const whx_list = whx_images && whx_images.length ? whx_images : [whx_row.whx_image].filter(Boolean);
  return {
    whx_id: whx_row.whx_id,
    whx_name: whx_row.whx_name,
    whx_image: whx_row.whx_image,
    whx_price: Number(whx_row.whx_price) || 0,
    whx_origin: Number(whx_row.whx_origin) || 0,
    whx_rating: whx_row.whx_rating,
    whx_reviews: whx_row.whx_reviews,
    whx_paid: whx_row.whx_paid,
    whx_tag: whx_row.whx_tag,
    whx_category: whx_row.whx_category,
    whx_title: whx_row.whx_title,
    whx_author: whx_row.whx_author,
    whx_avatar: whx_row.whx_avatar,
    whx_likes: Number(whx_row.whx_likes) || 0,
    whx_images: whx_list,
    whx_body: whx_row.whx_body || '',
    whx_product: {
      whx_name: whx_row.whx_product_name || '',
      whx_thumb: whx_row.whx_product_thumb || '',
      whx_tag: whx_row.whx_product_tag || ''
    },
    whx_createdAt: whx_row.whx_created_at
  };
}

async function whx_loadImages(whx_table, whx_key, whx_ids) {
  const whx_map = {};
  if (!whx_ids.length) return whx_map;
  const [whx_rows] = await whx_pool.query(
    'SELECT ' + whx_key + ' AS whx_owner, whx_image FROM ' + whx_table + ' WHERE ' + whx_key + ' IN (?) ORDER BY whx_sort ASC',
    [whx_ids]
  );
  whx_rows.forEach(function (whx_row) {
    if (!whx_map[whx_row.whx_owner]) whx_map[whx_row.whx_owner] = [];
    whx_map[whx_row.whx_owner].push(whx_row.whx_image);
  });
  return whx_map;
}

async function whx_getPosts(whx_category) {
  let whx_sql = 'SELECT * FROM whx_posts';
  const whx_params = [];
  if (whx_category && whx_category !== '推荐') {
    whx_sql += ' WHERE whx_category = ?';
    whx_params.push(whx_category);
  }
  whx_sql += ' ORDER BY whx_sort ASC';
  const [whx_rows] = await whx_pool.query(whx_sql, whx_params);
  const whx_images = await whx_loadImages('whx_post_images', 'whx_post_id', whx_rows.map(function (whx_row) { return whx_row.whx_id; }));
  return whx_rows.map(function (whx_row) { return whx_mapPost(whx_row, whx_images[whx_row.whx_id]); });
}

async function whx_getPostById(whx_id) {
  const [whx_rows] = await whx_pool.query('SELECT * FROM whx_posts WHERE whx_id = ? LIMIT 1', [whx_id]);
  if (!whx_rows.length) return null;
  const whx_images = await whx_loadImages('whx_post_images', 'whx_post_id', [whx_id]);
  return whx_mapPost(whx_rows[0], whx_images[whx_id]);
}

async function whx_getProducts(whx_category) {
  let whx_sql = 'SELECT * FROM whx_products';
  const whx_params = [];
  if (whx_category && whx_category !== '推荐') {
    whx_sql += ' WHERE whx_category = ?';
    whx_params.push(whx_category);
  }
  whx_sql += ' ORDER BY whx_sort ASC';
  const [whx_rows] = await whx_pool.query(whx_sql, whx_params);
  const whx_images = await whx_loadImages('whx_product_images', 'whx_product_id', whx_rows.map(function (whx_row) { return whx_row.whx_id; }));
  return whx_rows.map(function (whx_row) { return whx_mapProduct(whx_row, whx_images[whx_row.whx_id]); });
}

async function whx_getProductById(whx_id) {
  const [whx_rows] = await whx_pool.query('SELECT * FROM whx_products WHERE whx_id = ? LIMIT 1', [whx_id]);
  if (!whx_rows.length) return null;
  const whx_images = await whx_loadImages('whx_product_images', 'whx_product_id', [whx_id]);
  return whx_mapProduct(whx_rows[0], whx_images[whx_id]);
}

async function whx_search(whx_keyword) {
  const whx_lower = String(whx_keyword || '').trim();
  if (!whx_lower) return [];
  const whx_like = '%' + whx_lower + '%';

  const [whx_products] = await whx_pool.query('SELECT * FROM whx_products WHERE whx_name LIKE ? ORDER BY whx_sort ASC', [whx_like]);
  const [whx_posts] = await whx_pool.query('SELECT * FROM whx_posts WHERE whx_title LIKE ? ORDER BY whx_sort ASC', [whx_like]);

  const whx_productResults = whx_products.map(function (whx_row) {
    return {
      whx_type: 'product',
      whx_id: whx_row.whx_id,
      whx_title: whx_row.whx_name,
      whx_image: whx_row.whx_image,
      whx_price: Number(whx_row.whx_price) || 0,
      whx_tag: whx_row.whx_tag
    };
  });
  const whx_postResults = whx_posts.map(function (whx_row) {
    return {
      whx_type: 'post',
      whx_id: whx_row.whx_id,
      whx_title: whx_row.whx_title,
      whx_image: whx_row.whx_image,
      whx_price: null,
      whx_tag: '种草笔记'
    };
  });
  return whx_productResults.concat(whx_postResults);
}

async function whx_getRankings() {
  const [whx_hot] = await whx_pool.query("SELECT whx_rank, whx_text, whx_tag FROM whx_rank_items WHERE whx_kind = 'hot' ORDER BY whx_rank ASC");
  const [whx_activity] = await whx_pool.query("SELECT whx_rank, whx_text, whx_tag FROM whx_rank_items WHERE whx_kind = 'activity' ORDER BY whx_rank ASC");
  const [whx_suggestions] = await whx_pool.query('SELECT whx_word FROM whx_suggestions ORDER BY whx_sort ASC');
  return {
    whx_hotList: whx_hot,
    whx_activityList: whx_activity,
    whx_suggestions: whx_suggestions.map(function (whx_row) { return whx_row.whx_word; })
  };
}

async function whx_queryPage(whx_countSql, whx_countParams, whx_listSql, whx_listParams, whx_page, whx_pageSize) {
  const [whx_countRows] = await whx_pool.query(whx_countSql, whx_countParams);
  const whx_total = Number(whx_countRows[0].whx_total) || 0;
  const whx_totalPages = Math.max(1, Math.ceil(whx_total / whx_pageSize));
  const whx_safePage = Math.min(Math.max(1, whx_page), whx_totalPages);
  const whx_offset = (whx_safePage - 1) * whx_pageSize;
  const [whx_rows] = await whx_pool.query(whx_listSql + ' LIMIT ? OFFSET ?', whx_listParams.concat([whx_pageSize, whx_offset]));
  return {
    whx_rows: whx_rows,
    whx_total: whx_total,
    whx_page: whx_safePage,
    whx_pageSize: whx_pageSize,
    whx_totalPages: whx_totalPages
  };
}

async function whx_adminListPosts(whx_keyword, whx_page, whx_pageSize) {
  const whx_lower = String(whx_keyword || '').trim();
  const whx_like = '%' + whx_lower + '%';
  const whx_where = whx_lower
    ? ' WHERE whx_title LIKE ? OR whx_author LIKE ? OR whx_category LIKE ?'
    : '';
  const whx_params = whx_lower ? [whx_like, whx_like, whx_like] : [];
  const whx_result = await whx_queryPage(
    'SELECT COUNT(*) AS whx_total FROM whx_posts' + whx_where,
    whx_params,
    'SELECT * FROM whx_posts' + whx_where + ' ORDER BY whx_sort ASC',
    whx_params,
    whx_page,
    whx_pageSize
  );
  const whx_images = await whx_loadImages('whx_post_images', 'whx_post_id', whx_result.whx_rows.map(function (whx_row) { return whx_row.whx_id; }));
  whx_result.whx_list = whx_result.whx_rows.map(function (whx_row) { return whx_mapPost(whx_row, whx_images[whx_row.whx_id]); });
  delete whx_result.whx_rows;
  return whx_result;
}

async function whx_createPost(whx_payload) {
  const [whx_baseRows] = await whx_pool.query('SELECT whx_image, whx_avatar FROM whx_posts ORDER BY whx_sort ASC LIMIT 1');
  const whx_base = whx_baseRows[0] || {};
  const whx_image = whx_payload.whx_image || whx_base.whx_image || '';
  const whx_id = whx_newId('p');
  const [whx_sortRows] = await whx_pool.query('SELECT COALESCE(MIN(whx_sort), 1) - 1 AS whx_sort FROM whx_posts');

  const whx_conn = await whx_pool.getConnection();
  try {
    await whx_conn.beginTransaction();
    await whx_conn.query(
      'INSERT INTO whx_posts (whx_id, whx_title, whx_author, whx_avatar, whx_likes, whx_image, whx_category, whx_body, whx_product_name, whx_product_thumb, whx_product_tag, whx_created_at, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)',
      [
        whx_id,
        String(whx_payload.whx_title || '').trim(),
        String(whx_payload.whx_author || '').trim(),
        whx_base.whx_avatar || '',
        Number(whx_payload.whx_likes) || 0,
        whx_image,
        String(whx_payload.whx_category || '穿搭').trim(),
        String(whx_payload.whx_body || '暂无正文').trim(),
        String(whx_payload.whx_title || '得物好物').trim(),
        whx_image,
        '好物推荐',
        Number(whx_sortRows[0].whx_sort) || 0
      ]
    );
    await whx_conn.query('INSERT INTO whx_post_images (whx_post_id, whx_sort, whx_image) VALUES (?, 0, ?)', [whx_id, whx_image]);
    await whx_conn.commit();
  } catch (whx_err) {
    await whx_conn.rollback();
    throw whx_err;
  } finally {
    whx_conn.release();
  }
  return whx_getPostById(whx_id);
}

async function whx_updatePost(whx_id, whx_payload) {
  const whx_existing = await whx_getPostById(whx_id);
  if (!whx_existing) return null;

  const whx_next = {
    whx_title: whx_payload.whx_title !== undefined ? String(whx_payload.whx_title).trim() : whx_existing.whx_title,
    whx_author: whx_payload.whx_author !== undefined ? String(whx_payload.whx_author).trim() : whx_existing.whx_author,
    whx_category: whx_payload.whx_category !== undefined ? String(whx_payload.whx_category).trim() : whx_existing.whx_category,
    whx_likes: whx_payload.whx_likes !== undefined ? (Number(whx_payload.whx_likes) || 0) : whx_existing.whx_likes,
    whx_image: whx_payload.whx_image !== undefined ? String(whx_payload.whx_image).trim() : whx_existing.whx_image,
    whx_body: whx_payload.whx_body !== undefined ? String(whx_payload.whx_body).trim() : whx_existing.whx_body
  };

  const whx_conn = await whx_pool.getConnection();
  try {
    await whx_conn.beginTransaction();
    await whx_conn.query(
      'UPDATE whx_posts SET whx_title = ?, whx_author = ?, whx_category = ?, whx_likes = ?, whx_image = ?, whx_body = ?, whx_product_thumb = ? WHERE whx_id = ?',
      [whx_next.whx_title, whx_next.whx_author, whx_next.whx_category, whx_next.whx_likes, whx_next.whx_image, whx_next.whx_body, whx_next.whx_image, whx_id]
    );
    if (whx_payload.whx_image !== undefined) {
      await whx_conn.query('DELETE FROM whx_post_images WHERE whx_post_id = ?', [whx_id]);
      await whx_conn.query('INSERT INTO whx_post_images (whx_post_id, whx_sort, whx_image) VALUES (?, 0, ?)', [whx_id, whx_next.whx_image]);
    }
    await whx_conn.commit();
  } catch (whx_err) {
    await whx_conn.rollback();
    throw whx_err;
  } finally {
    whx_conn.release();
  }
  return whx_getPostById(whx_id);
}

async function whx_deletePost(whx_id) {
  const [whx_result] = await whx_pool.query('DELETE FROM whx_posts WHERE whx_id = ?', [whx_id]);
  return whx_result.affectedRows > 0;
}

async function whx_adminListProducts(whx_keyword, whx_page, whx_pageSize) {
  const whx_lower = String(whx_keyword || '').trim();
  const whx_like = '%' + whx_lower + '%';
  const whx_where = whx_lower
    ? ' WHERE whx_name LIKE ? OR whx_category LIKE ? OR whx_tag LIKE ?'
    : '';
  const whx_params = whx_lower ? [whx_like, whx_like, whx_like] : [];
  const whx_result = await whx_queryPage(
    'SELECT COUNT(*) AS whx_total FROM whx_products' + whx_where,
    whx_params,
    'SELECT * FROM whx_products' + whx_where + ' ORDER BY whx_sort ASC',
    whx_params,
    whx_page,
    whx_pageSize
  );
  const whx_images = await whx_loadImages('whx_product_images', 'whx_product_id', whx_result.whx_rows.map(function (whx_row) { return whx_row.whx_id; }));
  whx_result.whx_list = whx_result.whx_rows.map(function (whx_row) { return whx_mapProduct(whx_row, whx_images[whx_row.whx_id]); });
  delete whx_result.whx_rows;
  return whx_result;
}

async function whx_createProduct(whx_payload) {
  const [whx_baseRows] = await whx_pool.query('SELECT whx_image, whx_avatar FROM whx_products ORDER BY whx_sort ASC LIMIT 1');
  const whx_base = whx_baseRows[0] || {};
  const whx_image = whx_payload.whx_image || whx_base.whx_image || '';
  const whx_name = String(whx_payload.whx_name || '').trim();
  const whx_tag = String(whx_payload.whx_tag || '新品');
  const whx_id = whx_newId('pr');
  const [whx_sortRows] = await whx_pool.query('SELECT COALESCE(MIN(whx_sort), 1) - 1 AS whx_sort FROM whx_products');

  const whx_conn = await whx_pool.getConnection();
  try {
    await whx_conn.beginTransaction();
    await whx_conn.query(
      'INSERT INTO whx_products (whx_id, whx_name, whx_image, whx_price, whx_origin, whx_rating, whx_reviews, whx_paid, whx_tag, whx_category, whx_title, whx_author, whx_avatar, whx_likes, whx_body, whx_product_name, whx_product_thumb, whx_product_tag, whx_created_at, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)',
      [
        whx_id,
        whx_name,
        whx_image,
        Number(whx_payload.whx_price) || 0,
        Number(whx_payload.whx_origin) || 0,
        String(whx_payload.whx_rating || ''),
        String(whx_payload.whx_reviews || ''),
        String(whx_payload.whx_paid || '0人付款'),
        whx_tag,
        String(whx_payload.whx_category || '包袋').trim(),
        whx_name,
        '得物官方',
        whx_base.whx_avatar || '',
        0,
        String(whx_payload.whx_body || '正品保障 · 先鉴别后发货。').trim(),
        whx_name,
        whx_image,
        whx_tag,
        Number(whx_sortRows[0].whx_sort) || 0
      ]
    );
    await whx_conn.query('INSERT INTO whx_product_images (whx_product_id, whx_sort, whx_image) VALUES (?, 0, ?)', [whx_id, whx_image]);
    await whx_conn.commit();
  } catch (whx_err) {
    await whx_conn.rollback();
    throw whx_err;
  } finally {
    whx_conn.release();
  }
  return whx_getProductById(whx_id);
}

async function whx_updateProduct(whx_id, whx_payload) {
  const whx_existing = await whx_getProductById(whx_id);
  if (!whx_existing) return null;

  const whx_next = {
    whx_name: whx_payload.whx_name !== undefined ? String(whx_payload.whx_name).trim() : whx_existing.whx_name,
    whx_price: whx_payload.whx_price !== undefined ? (Number(whx_payload.whx_price) || 0) : whx_existing.whx_price,
    whx_origin: whx_payload.whx_origin !== undefined ? (Number(whx_payload.whx_origin) || 0) : whx_existing.whx_origin,
    whx_rating: whx_payload.whx_rating !== undefined ? String(whx_payload.whx_rating) : whx_existing.whx_rating,
    whx_reviews: whx_payload.whx_reviews !== undefined ? String(whx_payload.whx_reviews) : whx_existing.whx_reviews,
    whx_paid: whx_payload.whx_paid !== undefined ? String(whx_payload.whx_paid) : whx_existing.whx_paid,
    whx_tag: whx_payload.whx_tag !== undefined ? String(whx_payload.whx_tag) : whx_existing.whx_tag,
    whx_category: whx_payload.whx_category !== undefined ? String(whx_payload.whx_category).trim() : whx_existing.whx_category,
    whx_image: whx_payload.whx_image !== undefined ? String(whx_payload.whx_image).trim() : whx_existing.whx_image,
    whx_body: whx_payload.whx_body !== undefined ? String(whx_payload.whx_body).trim() : whx_existing.whx_body
  };

  const whx_conn = await whx_pool.getConnection();
  try {
    await whx_conn.beginTransaction();
    await whx_conn.query(
      'UPDATE whx_products SET whx_name = ?, whx_price = ?, whx_origin = ?, whx_rating = ?, whx_reviews = ?, whx_paid = ?, whx_tag = ?, whx_category = ?, whx_image = ?, whx_body = ?, whx_title = ?, whx_product_name = ?, whx_product_thumb = ?, whx_product_tag = ? WHERE whx_id = ?',
      [whx_next.whx_name, whx_next.whx_price, whx_next.whx_origin, whx_next.whx_rating, whx_next.whx_reviews, whx_next.whx_paid, whx_next.whx_tag, whx_next.whx_category, whx_next.whx_image, whx_next.whx_body, whx_next.whx_name, whx_next.whx_name, whx_next.whx_image, whx_next.whx_tag, whx_id]
    );
    if (whx_payload.whx_image !== undefined) {
      await whx_conn.query('DELETE FROM whx_product_images WHERE whx_product_id = ?', [whx_id]);
      await whx_conn.query('INSERT INTO whx_product_images (whx_product_id, whx_sort, whx_image) VALUES (?, 0, ?)', [whx_id, whx_next.whx_image]);
    }
    await whx_conn.commit();
  } catch (whx_err) {
    await whx_conn.rollback();
    throw whx_err;
  } finally {
    whx_conn.release();
  }
  return whx_getProductById(whx_id);
}

async function whx_deleteProduct(whx_id) {
  const [whx_result] = await whx_pool.query('DELETE FROM whx_products WHERE whx_id = ?', [whx_id]);
  return whx_result.affectedRows > 0;
}

async function whx_adminListUsers(whx_keyword, whx_page, whx_pageSize) {
  const whx_lower = String(whx_keyword || '').trim();
  const whx_like = '%' + whx_lower + '%';
  const whx_where = whx_lower
    ? ' WHERE whx_name LIKE ? OR whx_phone LIKE ? OR whx_city LIKE ?'
    : '';
  const whx_params = whx_lower ? [whx_like, whx_like, whx_like] : [];
  const whx_result = await whx_queryPage(
    'SELECT COUNT(*) AS whx_total FROM whx_users' + whx_where,
    whx_params,
    'SELECT * FROM whx_users' + whx_where + ' ORDER BY whx_sort ASC',
    whx_params,
    whx_page,
    whx_pageSize
  );
  whx_result.whx_list = whx_result.whx_rows.map(whx_mapUser);
  delete whx_result.whx_rows;
  return whx_result;
}

async function whx_createUser(whx_payload) {
  const whx_id = whx_newId('u');
  const [whx_sortRows] = await whx_pool.query('SELECT COALESCE(MIN(whx_sort), 1) - 1 AS whx_sort FROM whx_users');
  await whx_pool.query(
    'INSERT INTO whx_users (whx_id, whx_name, whx_phone, whx_level, whx_status, whx_city, whx_join_days, whx_register_time, whx_password_hash, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)',
    [
      whx_id,
      String(whx_payload.whx_name || '').trim(),
      String(whx_payload.whx_phone || '').trim(),
      String(whx_payload.whx_level || 'Lv1'),
      String(whx_payload.whx_status || '正常'),
      String(whx_payload.whx_city || '未知'),
      Number(whx_payload.whx_joinDays) || 0,
      whx_hashPassword('whx123456'),
      Number(whx_sortRows[0].whx_sort) || 0
    ]
  );
  return whx_findUserById(whx_id);
}

async function whx_updateUser(whx_id, whx_payload) {
  const whx_existing = await whx_findUserById(whx_id);
  if (!whx_existing) return null;

  const whx_next = {
    whx_name: whx_payload.whx_name !== undefined ? String(whx_payload.whx_name).trim() : whx_existing.whx_name,
    whx_phone: whx_payload.whx_phone !== undefined ? String(whx_payload.whx_phone).trim() : whx_existing.whx_phone,
    whx_level: whx_payload.whx_level !== undefined ? String(whx_payload.whx_level) : whx_existing.whx_level,
    whx_status: whx_payload.whx_status !== undefined ? String(whx_payload.whx_status) : whx_existing.whx_status,
    whx_city: whx_payload.whx_city !== undefined ? String(whx_payload.whx_city).trim() : whx_existing.whx_city,
    whx_joinDays: whx_payload.whx_joinDays !== undefined ? (Number(whx_payload.whx_joinDays) || 0) : whx_existing.whx_joinDays
  };
  await whx_pool.query(
    'UPDATE whx_users SET whx_name = ?, whx_phone = ?, whx_level = ?, whx_status = ?, whx_city = ?, whx_join_days = ? WHERE whx_id = ?',
    [whx_next.whx_name, whx_next.whx_phone, whx_next.whx_level, whx_next.whx_status, whx_next.whx_city, whx_next.whx_joinDays, whx_id]
  );
  return whx_findUserById(whx_id);
}

async function whx_deleteUser(whx_id) {
  const [whx_result] = await whx_pool.query('DELETE FROM whx_users WHERE whx_id = ?', [whx_id]);
  return whx_result.affectedRows > 0;
}

async function whx_getDashboard() {
  const [whx_postRows] = await whx_pool.query('SELECT COUNT(*) AS whx_count, COALESCE(SUM(whx_likes), 0) AS whx_likes FROM whx_posts');
  const [whx_productRows] = await whx_pool.query('SELECT COUNT(*) AS whx_count FROM whx_products');
  const [whx_userRows] = await whx_pool.query('SELECT COUNT(*) AS whx_count FROM whx_users');
  const [whx_categoryRows] = await whx_pool.query('SELECT whx_category, COUNT(*) AS whx_value FROM whx_posts GROUP BY whx_category ORDER BY whx_value DESC');
  const [whx_priceRows] = await whx_pool.query(
    'SELECT ' +
    'SUM(CASE WHEN whx_price < 300 THEN 1 ELSE 0 END) AS whx_r1, ' +
    'SUM(CASE WHEN whx_price >= 300 AND whx_price < 600 THEN 1 ELSE 0 END) AS whx_r2, ' +
    'SUM(CASE WHEN whx_price >= 600 AND whx_price < 1000 THEN 1 ELSE 0 END) AS whx_r3, ' +
    'SUM(CASE WHEN whx_price >= 1000 THEN 1 ELSE 0 END) AS whx_r4 ' +
    'FROM whx_products'
  );
  const [whx_topRows] = await whx_pool.query('SELECT whx_title, whx_likes FROM whx_posts ORDER BY whx_likes DESC LIMIT 5');

  const whx_price = whx_priceRows[0] || {};
  return {
    whx_stats: {
      whx_posts: Number(whx_postRows[0].whx_count) || 0,
      whx_products: Number(whx_productRows[0].whx_count) || 0,
      whx_users: Number(whx_userRows[0].whx_count) || 0,
      whx_likes: Number(whx_postRows[0].whx_likes) || 0
    },
    whx_charts: {
      whx_postsByCategory: whx_categoryRows.map(function (whx_row) {
        return { whx_name: whx_row.whx_category, whx_value: Number(whx_row.whx_value) };
      }),
      whx_priceRanges: [
        { whx_name: '0-299', whx_value: Number(whx_price.whx_r1) || 0 },
        { whx_name: '300-599', whx_value: Number(whx_price.whx_r2) || 0 },
        { whx_name: '600-999', whx_value: Number(whx_price.whx_r3) || 0 },
        { whx_name: '1000+', whx_value: Number(whx_price.whx_r4) || 0 }
      ],
      whx_likesTop: whx_topRows.map(function (whx_row) {
        const whx_title = whx_row.whx_title || '';
        return {
          whx_name: whx_title.length > 10 ? whx_title.slice(0, 10) + '…' : whx_title,
          whx_value: Number(whx_row.whx_likes) || 0
        };
      })
    }
  };
}

async function whx_findUserByPhone(whx_phone) {
  const [whx_rows] = await whx_pool.query('SELECT * FROM whx_users WHERE whx_phone = ? LIMIT 1', [String(whx_phone)]);
  return whx_mapUser(whx_rows[0]);
}

async function whx_findUserById(whx_id) {
  const [whx_rows] = await whx_pool.query('SELECT * FROM whx_users WHERE whx_id = ? LIMIT 1', [whx_id]);
  return whx_mapUser(whx_rows[0]);
}

async function whx_registerUser(whx_payload) {
  const whx_id = whx_newId('u');
  const [whx_sortRows] = await whx_pool.query('SELECT COALESCE(MIN(whx_sort), 1) - 1 AS whx_sort FROM whx_users');
  await whx_pool.query(
    'INSERT INTO whx_users (whx_id, whx_name, whx_phone, whx_level, whx_status, whx_city, whx_join_days, whx_register_time, whx_password_hash, whx_sort) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)',
    [
      whx_id,
      String(whx_payload.whx_name || '').trim(),
      String(whx_payload.whx_phone || '').trim(),
      'Lv1',
      '正常',
      '未知',
      0,
      whx_payload.whx_passwordHash || whx_hashPassword('whx123456'),
      Number(whx_sortRows[0].whx_sort) || 0
    ]
  );
  return whx_findUserById(whx_id);
}

async function whx_migrateUserPasswords() {
  await whx_pool.query('UPDATE whx_users SET whx_password_hash = ? WHERE whx_password_hash IS NULL OR whx_password_hash = ?', [
    whx_hashPassword('whx123456'),
    ''
  ]);
}

module.exports = {
  whx_getPosts,
  whx_getPostById,
  whx_getProducts,
  whx_getProductById,
  whx_search,
  whx_getRankings,
  whx_adminListPosts,
  whx_createPost,
  whx_updatePost,
  whx_deletePost,
  whx_adminListProducts,
  whx_createProduct,
  whx_updateProduct,
  whx_deleteProduct,
  whx_adminListUsers,
  whx_createUser,
  whx_updateUser,
  whx_deleteUser,
  whx_getDashboard,
  whx_findUserByPhone,
  whx_findUserById,
  whx_registerUser,
  whx_migrateUserPasswords
};
