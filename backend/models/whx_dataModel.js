/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const fs = require('fs');
const path = require('path');
const { whx_hashPassword } = require('../utils/whx_password');

const whx_dataPath = path.join(__dirname, '../data/whx_data.json');
const whx_data = JSON.parse(fs.readFileSync(whx_dataPath, 'utf8'));

function whx_getPosts(whx_category) {
  if (!whx_category || whx_category === '推荐') {
    return whx_data.posts;
  }
  return whx_data.posts.filter(function (whx_post) {
    return whx_post.whx_category === whx_category;
  });
}

function whx_getPostById(whx_id) {
  return whx_data.posts.find(function (whx_post) {
    return whx_post.whx_id === whx_id;
  }) || null;
}

function whx_getProducts(whx_category) {
  if (!whx_category || whx_category === '推荐') {
    return whx_data.products;
  }
  return whx_data.products.filter(function (whx_product) {
    return whx_product.whx_category === whx_category;
  });
}

function whx_getProductById(whx_id) {
  return whx_data.products.find(function (whx_product) {
    return whx_product.whx_id === whx_id;
  }) || null;
}

function whx_search(whx_keyword) {
  const whx_lower = String(whx_keyword || '').trim().toLowerCase();
  if (!whx_lower) {
    return [];
  }

  const whx_productResults = whx_data.products.filter(function (whx_product) {
    return whx_product.whx_name.toLowerCase().indexOf(whx_lower) > -1;
  }).map(function (whx_product) {
    return {
      whx_type: 'product',
      whx_id: whx_product.whx_id,
      whx_title: whx_product.whx_name,
      whx_image: whx_product.whx_image,
      whx_price: whx_product.whx_price,
      whx_tag: whx_product.whx_tag
    };
  });

  const whx_postResults = whx_data.posts.filter(function (whx_post) {
    return whx_post.whx_title.toLowerCase().indexOf(whx_lower) > -1;
  }).map(function (whx_post) {
    return {
      whx_type: 'post',
      whx_id: whx_post.whx_id,
      whx_title: whx_post.whx_title,
      whx_image: whx_post.whx_image,
      whx_price: null,
      whx_tag: '种草笔记'
    };
  });

  return whx_productResults.concat(whx_postResults);
}

function whx_getRankings() {
  return {
    whx_hotList: whx_data.hotList,
    whx_activityList: whx_data.activityList,
    whx_suggestions: whx_data.suggestions
  };
}

function whx_saveData() {
  fs.writeFileSync(whx_dataPath, JSON.stringify(whx_data, null, 2), 'utf8');
}

function whx_paginate(whx_list, whx_page, whx_pageSize) {
  const whx_total = whx_list.length;
  const whx_totalPages = Math.max(1, Math.ceil(whx_total / whx_pageSize));
  const whx_safePage = Math.min(Math.max(1, whx_page), whx_totalPages);
  const whx_start = (whx_safePage - 1) * whx_pageSize;
  return {
    whx_list: whx_list.slice(whx_start, whx_start + whx_pageSize),
    whx_total: whx_total,
    whx_page: whx_safePage,
    whx_pageSize: whx_pageSize,
    whx_totalPages: whx_totalPages
  };
}

function whx_adminListPosts(whx_keyword, whx_page, whx_pageSize) {
  const whx_lower = String(whx_keyword || '').trim().toLowerCase();
  const whx_filtered = whx_data.posts.filter(function (whx_post) {
    if (!whx_lower) {
      return true;
    }
    return whx_post.whx_title.toLowerCase().indexOf(whx_lower) > -1 ||
      whx_post.whx_author.toLowerCase().indexOf(whx_lower) > -1 ||
      whx_post.whx_category.toLowerCase().indexOf(whx_lower) > -1;
  });
  return whx_paginate(whx_filtered, whx_page, whx_pageSize);
}

function whx_createPost(whx_payload) {
  const whx_base = whx_data.posts[0] || {};
  const whx_image = whx_payload.whx_image || whx_base.whx_image || '';
  const whx_post = {
    whx_id: 'p' + Date.now(),
    whx_title: String(whx_payload.whx_title || '').trim(),
    whx_author: String(whx_payload.whx_author || '').trim(),
    whx_avatar: whx_base.whx_avatar || '',
    whx_likes: Number(whx_payload.whx_likes) || 0,
    whx_image: whx_image,
    whx_category: String(whx_payload.whx_category || '穿搭').trim(),
    whx_images: [whx_image],
    whx_body: String(whx_payload.whx_body || '暂无正文').trim(),
    whx_product: {
      whx_name: String(whx_payload.whx_title || '得物好物').trim(),
      whx_thumb: whx_image,
      whx_tag: '好物推荐'
    }
  };
  whx_data.posts.unshift(whx_post);
  whx_saveData();
  return whx_post;
}

function whx_updatePost(whx_id, whx_payload) {
  const whx_post = whx_data.posts.find(function (whx_item) {
    return whx_item.whx_id === whx_id;
  });
  if (!whx_post) {
    return null;
  }

  if (whx_payload.whx_title !== undefined) whx_post.whx_title = String(whx_payload.whx_title).trim();
  if (whx_payload.whx_author !== undefined) whx_post.whx_author = String(whx_payload.whx_author).trim();
  if (whx_payload.whx_category !== undefined) whx_post.whx_category = String(whx_payload.whx_category).trim();
  if (whx_payload.whx_likes !== undefined) whx_post.whx_likes = Number(whx_payload.whx_likes) || 0;
  if (whx_payload.whx_image !== undefined) {
    whx_post.whx_image = String(whx_payload.whx_image).trim();
    whx_post.whx_images[0] = whx_post.whx_image;
    if (whx_post.whx_product) {
      whx_post.whx_product.whx_thumb = whx_post.whx_image;
    }
  }
  if (whx_payload.whx_body !== undefined) whx_post.whx_body = String(whx_payload.whx_body).trim();

  whx_saveData();
  return whx_post;
}

function whx_deletePost(whx_id) {
  const whx_index = whx_data.posts.findIndex(function (whx_item) {
    return whx_item.whx_id === whx_id;
  });
  if (whx_index === -1) {
    return false;
  }
  whx_data.posts.splice(whx_index, 1);
  whx_saveData();
  return true;
}

function whx_adminListProducts(whx_keyword, whx_page, whx_pageSize) {
  const whx_lower = String(whx_keyword || '').trim().toLowerCase();
  const whx_filtered = whx_data.products.filter(function (whx_product) {
    if (!whx_lower) {
      return true;
    }
    return whx_product.whx_name.toLowerCase().indexOf(whx_lower) > -1 ||
      whx_product.whx_category.toLowerCase().indexOf(whx_lower) > -1 ||
      String(whx_product.whx_tag).toLowerCase().indexOf(whx_lower) > -1;
  });
  return whx_paginate(whx_filtered, whx_page, whx_pageSize);
}

function whx_createProduct(whx_payload) {
  const whx_base = whx_data.products[0] || {};
  const whx_image = whx_payload.whx_image || whx_base.whx_image || '';
  const whx_name = String(whx_payload.whx_name || '').trim();
  const whx_product = {
    whx_id: 'pr' + Date.now(),
    whx_name: whx_name,
    whx_image: whx_image,
    whx_price: Number(whx_payload.whx_price) || 0,
    whx_origin: Number(whx_payload.whx_origin) || 0,
    whx_rating: String(whx_payload.whx_rating || ''),
    whx_reviews: String(whx_payload.whx_reviews || ''),
    whx_paid: String(whx_payload.whx_paid || '0人付款'),
    whx_tag: String(whx_payload.whx_tag || '新品'),
    whx_category: String(whx_payload.whx_category || '包袋').trim(),
    whx_title: whx_name,
    whx_author: '得物官方',
    whx_avatar: whx_base.whx_avatar || '',
    whx_likes: 0,
    whx_images: [whx_image],
    whx_body: String(whx_payload.whx_body || '正品保障 · 先鉴别后发货。').trim(),
    whx_product: {
      whx_name: whx_name,
      whx_thumb: whx_image,
      whx_tag: String(whx_payload.whx_tag || '新品')
    }
  };
  whx_data.products.unshift(whx_product);
  whx_saveData();
  return whx_product;
}

function whx_updateProduct(whx_id, whx_payload) {
  const whx_product = whx_data.products.find(function (whx_item) {
    return whx_item.whx_id === whx_id;
  });
  if (!whx_product) {
    return null;
  }

  if (whx_payload.whx_name !== undefined) {
    whx_product.whx_name = String(whx_payload.whx_name).trim();
    whx_product.whx_title = whx_product.whx_name;
    whx_product.whx_product.whx_name = whx_product.whx_name;
  }
  if (whx_payload.whx_price !== undefined) whx_product.whx_price = Number(whx_payload.whx_price) || 0;
  if (whx_payload.whx_origin !== undefined) whx_product.whx_origin = Number(whx_payload.whx_origin) || 0;
  if (whx_payload.whx_rating !== undefined) whx_product.whx_rating = String(whx_payload.whx_rating);
  if (whx_payload.whx_reviews !== undefined) whx_product.whx_reviews = String(whx_payload.whx_reviews);
  if (whx_payload.whx_paid !== undefined) whx_product.whx_paid = String(whx_payload.whx_paid);
  if (whx_payload.whx_tag !== undefined) {
    whx_product.whx_tag = String(whx_payload.whx_tag);
    whx_product.whx_product.whx_tag = whx_product.whx_tag;
  }
  if (whx_payload.whx_category !== undefined) whx_product.whx_category = String(whx_payload.whx_category).trim();
  if (whx_payload.whx_image !== undefined) {
    whx_product.whx_image = String(whx_payload.whx_image).trim();
    whx_product.whx_images[0] = whx_product.whx_image;
    if (whx_product.whx_product) {
      whx_product.whx_product.whx_thumb = whx_product.whx_image;
    }
  }
  if (whx_payload.whx_body !== undefined) whx_product.whx_body = String(whx_payload.whx_body).trim();

  whx_saveData();
  return whx_product;
}

function whx_deleteProduct(whx_id) {
  const whx_index = whx_data.products.findIndex(function (whx_item) {
    return whx_item.whx_id === whx_id;
  });
  if (whx_index === -1) {
    return false;
  }
  whx_data.products.splice(whx_index, 1);
  whx_saveData();
  return true;
}

function whx_adminListUsers(whx_keyword, whx_page, whx_pageSize) {
  const whx_lower = String(whx_keyword || '').trim().toLowerCase();
  const whx_filtered = whx_data.users.filter(function (whx_user) {
    if (!whx_lower) {
      return true;
    }
    return whx_user.whx_name.toLowerCase().indexOf(whx_lower) > -1 ||
      whx_user.whx_phone.indexOf(whx_lower) > -1 ||
      whx_user.whx_city.toLowerCase().indexOf(whx_lower) > -1;
  });
  return whx_paginate(whx_filtered, whx_page, whx_pageSize);
}

function whx_createUser(whx_payload) {
  const whx_user = {
    whx_id: 'u' + Date.now(),
    whx_name: String(whx_payload.whx_name || '').trim(),
    whx_phone: String(whx_payload.whx_phone || '').trim(),
    whx_level: String(whx_payload.whx_level || 'Lv1'),
    whx_status: String(whx_payload.whx_status || '正常'),
    whx_city: String(whx_payload.whx_city || '未知'),
    whx_joinDays: Number(whx_payload.whx_joinDays) || 0,
    whx_passwordHash: whx_hashPassword('whx123456')
  };
  whx_data.users.unshift(whx_user);
  whx_saveData();
  return whx_user;
}

function whx_updateUser(whx_id, whx_payload) {
  const whx_user = whx_data.users.find(function (whx_item) {
    return whx_item.whx_id === whx_id;
  });
  if (!whx_user) {
    return null;
  }

  if (whx_payload.whx_name !== undefined) whx_user.whx_name = String(whx_payload.whx_name).trim();
  if (whx_payload.whx_phone !== undefined) whx_user.whx_phone = String(whx_payload.whx_phone).trim();
  if (whx_payload.whx_level !== undefined) whx_user.whx_level = String(whx_payload.whx_level);
  if (whx_payload.whx_status !== undefined) whx_user.whx_status = String(whx_payload.whx_status);
  if (whx_payload.whx_city !== undefined) whx_user.whx_city = String(whx_payload.whx_city).trim();
  if (whx_payload.whx_joinDays !== undefined) whx_user.whx_joinDays = Number(whx_payload.whx_joinDays) || 0;

  whx_saveData();
  return whx_user;
}

function whx_deleteUser(whx_id) {
  const whx_index = whx_data.users.findIndex(function (whx_item) {
    return whx_item.whx_id === whx_id;
  });
  if (whx_index === -1) {
    return false;
  }
  whx_data.users.splice(whx_index, 1);
  whx_saveData();
  return true;
}

function whx_getDashboard() {
  const whx_categories = {};
  whx_data.posts.forEach(function (whx_post) {
    whx_categories[whx_post.whx_category] = (whx_categories[whx_post.whx_category] || 0) + 1;
  });

  const whx_priceRanges = [
    { whx_name: '0-299', whx_value: 0 },
    { whx_name: '300-599', whx_value: 0 },
    { whx_name: '600-999', whx_value: 0 },
    { whx_name: '1000+', whx_value: 0 }
  ];
  whx_data.products.forEach(function (whx_product) {
    const whx_price = Number(whx_product.whx_price) || 0;
    if (whx_price < 300) {
      whx_priceRanges[0].whx_value += 1;
    } else if (whx_price < 600) {
      whx_priceRanges[1].whx_value += 1;
    } else if (whx_price < 1000) {
      whx_priceRanges[2].whx_value += 1;
    } else {
      whx_priceRanges[3].whx_value += 1;
    }
  });

  const whx_likesTop = whx_data.posts.slice().sort(function (whx_a, whx_b) {
    return whx_b.whx_likes - whx_a.whx_likes;
  }).slice(0, 5).map(function (whx_post) {
    return {
      whx_name: whx_post.whx_title.length > 10 ? whx_post.whx_title.slice(0, 10) + '…' : whx_post.whx_title,
      whx_value: whx_post.whx_likes
    };
  });

  const whx_totalLikes = whx_data.posts.reduce(function (whx_sum, whx_post) {
    return whx_sum + (Number(whx_post.whx_likes) || 0);
  }, 0);

  return {
    whx_stats: {
      whx_posts: whx_data.posts.length,
      whx_products: whx_data.products.length,
      whx_users: whx_data.users.length,
      whx_likes: whx_totalLikes
    },
    whx_charts: {
      whx_postsByCategory: Object.keys(whx_categories).map(function (whx_key) {
        return { whx_name: whx_key, whx_value: whx_categories[whx_key] };
      }),
      whx_priceRanges: whx_priceRanges,
      whx_likesTop: whx_likesTop
    }
  };
}

function whx_findUserByPhone(whx_phone) {
  return whx_data.users.find(function (whx_user) {
    return whx_user.whx_phone === String(whx_phone);
  }) || null;
}

function whx_findUserById(whx_id) {
  return whx_data.users.find(function (whx_user) {
    return whx_user.whx_id === whx_id;
  }) || null;
}

function whx_registerUser(whx_payload) {
  const whx_user = {
    whx_id: 'u' + Date.now(),
    whx_name: String(whx_payload.whx_name || '').trim(),
    whx_phone: String(whx_payload.whx_phone || '').trim(),
    whx_level: 'Lv1',
    whx_status: '正常',
    whx_city: '未知',
    whx_joinDays: 0,
    whx_registerTime: new Date().toISOString(),
    whx_passwordHash: whx_payload.whx_passwordHash
  };
  whx_data.users.unshift(whx_user);
  whx_saveData();
  return whx_user;
}

function whx_migrateUserPasswords() {
  let whx_changed = false;
  whx_data.users.forEach(function (whx_user) {
    if (!whx_user.whx_passwordHash) {
      whx_user.whx_passwordHash = whx_hashPassword('whx123456');
      whx_changed = true;
    }
  });
  if (whx_changed) {
    whx_saveData();
  }
}

whx_migrateUserPasswords();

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
  whx_registerUser
};
