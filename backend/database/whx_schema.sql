-- 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash
-- 得物三级项目 MySQL 表结构（路径 A）
-- 执行顺序：用户 -> 笔记 -> 笔记图片 -> 商品 -> 商品图片 -> 榜单 -> 搜索推荐

CREATE TABLE IF NOT EXISTS `whx_users` (
  `whx_id` VARCHAR(32) NOT NULL COMMENT '主键',
  `whx_name` VARCHAR(64) NOT NULL COMMENT '昵称',
  `whx_phone` VARCHAR(20) NOT NULL COMMENT '手机号',
  `whx_level` VARCHAR(16) NOT NULL DEFAULT 'Lv1' COMMENT '等级',
  `whx_status` VARCHAR(16) NOT NULL DEFAULT '正常' COMMENT '状态',
  `whx_city` VARCHAR(32) NOT NULL DEFAULT '未知' COMMENT '城市',
  `whx_join_days` INT NOT NULL DEFAULT 0 COMMENT '加入天数',
  `whx_register_time` DATETIME NULL COMMENT '注册时间',
  `whx_password_hash` VARCHAR(255) NOT NULL COMMENT 'scrypt 密码哈希',
  `whx_sort` INT NOT NULL DEFAULT 0 COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  UNIQUE KEY `uk_whx_phone` (`whx_phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户';

CREATE TABLE IF NOT EXISTS `whx_posts` (
  `whx_id` VARCHAR(32) NOT NULL COMMENT '主键',
  `whx_title` VARCHAR(255) NOT NULL COMMENT '标题',
  `whx_author` VARCHAR(64) NOT NULL COMMENT '作者昵称',
  `whx_avatar` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '作者头像',
  `whx_likes` INT NOT NULL DEFAULT 0 COMMENT '点赞数',
  `whx_image` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '封面图',
  `whx_category` VARCHAR(32) NOT NULL DEFAULT '穿搭' COMMENT '分类',
  `whx_body` TEXT COMMENT '正文',
  `whx_product_name` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '关联商品名称快照',
  `whx_product_thumb` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '关联商品缩略图快照',
  `whx_product_tag` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '关联商品标签快照',
  `whx_created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `whx_sort` INT NOT NULL DEFAULT 0 COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  KEY `idx_whx_category` (`whx_category`),
  KEY `idx_whx_likes` (`whx_likes`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='种草笔记';

CREATE TABLE IF NOT EXISTS `whx_post_images` (
  `whx_post_id` VARCHAR(32) NOT NULL COMMENT '笔记 ID',
  `whx_sort` INT NOT NULL DEFAULT 0 COMMENT '图片顺序',
  `whx_image` VARCHAR(255) NOT NULL COMMENT '图片路径',
  PRIMARY KEY (`whx_post_id`, `whx_sort`),
  CONSTRAINT `fk_whx_post_images_post` FOREIGN KEY (`whx_post_id`) REFERENCES `whx_posts` (`whx_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='笔记图片';

CREATE TABLE IF NOT EXISTS `whx_products` (
  `whx_id` VARCHAR(32) NOT NULL COMMENT '主键',
  `whx_name` VARCHAR(255) NOT NULL COMMENT '商品名称',
  `whx_image` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '封面图',
  `whx_price` DECIMAL(10,2) NOT NULL DEFAULT 0 COMMENT '售价',
  `whx_origin` DECIMAL(10,2) NOT NULL DEFAULT 0 COMMENT '原价',
  `whx_rating` VARCHAR(16) NOT NULL DEFAULT '' COMMENT '评分',
  `whx_reviews` VARCHAR(16) NOT NULL DEFAULT '' COMMENT '评价数',
  `whx_paid` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '付款人数',
  `whx_tag` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '标签',
  `whx_category` VARCHAR(32) NOT NULL DEFAULT '包袋' COMMENT '分类',
  `whx_title` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '详情标题',
  `whx_author` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '详情作者',
  `whx_avatar` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '作者头像',
  `whx_likes` INT NOT NULL DEFAULT 0 COMMENT '点赞数',
  `whx_body` TEXT COMMENT '详情正文',
  `whx_product_name` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '商品快照名称',
  `whx_product_thumb` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '商品快照缩略图',
  `whx_product_tag` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '商品快照标签',
  `whx_created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `whx_sort` INT NOT NULL DEFAULT 0 COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  KEY `idx_whx_category` (`whx_category`),
  KEY `idx_whx_price` (`whx_price`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='商品';

CREATE TABLE IF NOT EXISTS `whx_product_images` (
  `whx_product_id` VARCHAR(32) NOT NULL COMMENT '商品 ID',
  `whx_sort` INT NOT NULL DEFAULT 0 COMMENT '图片顺序',
  `whx_image` VARCHAR(255) NOT NULL COMMENT '图片路径',
  PRIMARY KEY (`whx_product_id`, `whx_sort`),
  CONSTRAINT `fk_whx_product_images_product` FOREIGN KEY (`whx_product_id`) REFERENCES `whx_products` (`whx_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='商品图片';

CREATE TABLE IF NOT EXISTS `whx_rank_items` (
  `whx_kind` VARCHAR(16) NOT NULL COMMENT '榜单类型：hot/activity',
  `whx_rank` INT NOT NULL COMMENT '名次',
  `whx_text` VARCHAR(255) NOT NULL COMMENT '榜单内容',
  `whx_tag` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '标签',
  PRIMARY KEY (`whx_kind`, `whx_rank`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='搜索页榜单';

CREATE TABLE IF NOT EXISTS `whx_suggestions` (
  `whx_id` INT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `whx_word` VARCHAR(64) NOT NULL COMMENT '推荐词',
  `whx_sort` INT NOT NULL DEFAULT 0 COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  UNIQUE KEY `uk_whx_word` (`whx_word`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='猜你想搜';
