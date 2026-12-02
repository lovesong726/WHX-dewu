-- 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash
-- 得物三级项目 MySQL 导出文件（结构 + 测试数据）
-- 使用：mysql -u root -p < whx_dewu.sql
CREATE DATABASE IF NOT EXISTS `whx_three_level` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `whx_three_level`;

DROP TABLE IF EXISTS `whx_users`;
CREATE TABLE `whx_users` (
  `whx_id` varchar(32) COLLATE utf8mb4_general_ci NOT NULL COMMENT '主键',
  `whx_name` varchar(64) COLLATE utf8mb4_general_ci NOT NULL COMMENT '昵称',
  `whx_phone` varchar(20) COLLATE utf8mb4_general_ci NOT NULL COMMENT '手机号',
  `whx_level` varchar(16) COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'Lv1' COMMENT '等级',
  `whx_status` varchar(16) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '正常' COMMENT '状态',
  `whx_city` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '未知' COMMENT '城市',
  `whx_join_days` int NOT NULL DEFAULT '0' COMMENT '加入天数',
  `whx_register_time` datetime DEFAULT NULL COMMENT '注册时间',
  `whx_password_hash` varchar(255) COLLATE utf8mb4_general_ci NOT NULL COMMENT 'scrypt 密码哈希',
  `whx_sort` int NOT NULL DEFAULT '0' COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  UNIQUE KEY `uk_whx_phone` (`whx_phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户';
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u1', '不爱吃香菜Queen', '13800138000', 'Lv1', '正常', '辽宁', 1545, '2026-12-02 21:43:27.000', 'scrypt$6e27853ece7eb7d92ae4c2ddc9f8c74f$04a2fc1bdc2e75209793c77e26641d9d743cc5996c78af7f9c0d98f7a19f5310d55d4fd92e487da21d87f05b0a547a8f008974a3ab70b2b4552329fae4e25a74', 2);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u1796211054253', '得物用户9690', '18949049690', 'Lv1', '正常', '未知', 0, '2026-12-02 19:30:54.000', 'scrypt$4416ca1e06a8f6718aaeb98821e5a54e$d1179f767b2a1c068f377e43a1a91755b2303fa09a2086bdad569a2d95fd4c447db9774dfa55c4d4c3976c47a72b73dcc11985c2b78f66a19623a3e7b7b5a9c6', 1);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u1796217860756', '得物用户9609', '18949049609', 'Lv1', '正常', '未知', 0, '2026-12-02 21:24:21.000', 'scrypt$4aa087a0b3070d841ffc35c059477a16$839e233c6f176f0f40a4e47ff043d83a919939ff7b44ca99743c7cbd251c45a2510f1441f9b804f4114114bf89e4968d51d6ace8dd952b5c36eab226406da2cb', 0);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u2', '风缓岁月安然', '13912345678', 'Lv3', '正常', '上海', 892, '2026-12-02 21:43:27.000', 'scrypt$87d9f6b8e1960b77d10ea450e6e9412c$8ee2e9afb4fbe9deb6513865140ecc6f21ae9f91d4139ae41143ce07529064a4c9ab9a8a7d770b6038d035c88c860209003cd0d056fa6c9c80b9dd97047bb1a8', 3);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u3', '终究不想遗憾', '13755556666', 'Lv4', '正常', '广东', 1204, '2026-12-02 21:43:27.000', 'scrypt$cde63a2310c4db450d4a929e7ae527f7$c0975c2b848fa435b36b89d09160deddc3deb6d9d739eeec8a1fb20590de2b5d11cbdc22fa92611ed33dbd00ae64cd9f0abcbd8239983983182467d1a1785704', 4);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u4', '晚风慢慢', '13688889999', 'Lv2', '正常', '浙江', 420, '2026-12-02 21:43:27.000', 'scrypt$fbcf70c70f2df329a100a3f73dc6e846$05210dc6823870a9178b8545c0fb0e301efb66b6edbe8ec1a4c8974a5dd2485c5fbe7fb049f0cac519fd38bec3644a0cd72610a01e59c9f069074510d3999b3d', 5);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u5', '财财小喵喵', '13566667777', 'Lv3', '正常', '江苏', 655, '2026-12-02 21:43:27.000', 'scrypt$d2eed359f0f3dbad02715f4c375d2ab1$a5f99e21d9eff936aa0532961546ba59cd47673ad79c08a690bac167c317406320437769285f2caf9d23afa56a86f7d3a370cfc74a7aad6ce30f8c8c8f012acb', 6);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u6', '小满同学', '13422223333', 'Lv2', '禁言', '北京', 233, '2026-12-02 21:43:27.000', 'scrypt$504afb38e1a429537624af4ff8783703$e48cb49727a129cd4b211fe6b9c5f5dce6bc752069433081d0853756c061ea4ec6a560f0215d7351eabe47111cb9f4acfdeeb30f75cda4454fd1bd49d92dd627', 7);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u7', '奶油小方', '13399998888', 'Lv1', '正常', '四川', 88, '2026-12-02 21:43:27.000', 'scrypt$1d7b8d3aa9a38b1dde693eb1873b8953$2e0fd3cbf4e0940973882f051ef7a04b503928019aba126a277be00c9ed8a10650d8556c232e4cd44986da7cf5aef879edad33dc65ac9fd6db25519923ba046f', 8);
INSERT INTO `whx_users` (`whx_id`, `whx_name`, `whx_phone`, `whx_level`, `whx_status`, `whx_city`, `whx_join_days`, `whx_register_time`, `whx_password_hash`, `whx_sort`) VALUES ('u8', '鞋柜管理员', '13211112222', 'Lv5', '正常', '福建', 2100, '2026-12-02 21:43:27.000', 'scrypt$904ee998186322c8005a930bb7b8187d$e7bf4a34a55568ef150fc51db04180b1a8ec251ee310440645afcf1d1097b94a88c258510f49c0237d23d30aded22a2d0228ee6d908cc4c772d09a43e04e9d22', 9);

DROP TABLE IF EXISTS `whx_posts`;
CREATE TABLE `whx_posts` (
  `whx_id` varchar(32) COLLATE utf8mb4_general_ci NOT NULL COMMENT '主键',
  `whx_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL COMMENT '标题',
  `whx_author` varchar(64) COLLATE utf8mb4_general_ci NOT NULL COMMENT '作者昵称',
  `whx_avatar` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '作者头像',
  `whx_likes` int NOT NULL DEFAULT '0' COMMENT '点赞数',
  `whx_image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '封面图',
  `whx_category` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '穿搭' COMMENT '分类',
  `whx_body` text COLLATE utf8mb4_general_ci COMMENT '正文',
  `whx_product_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '关联商品名称快照',
  `whx_product_thumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '关联商品缩略图快照',
  `whx_product_tag` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '关联商品标签快照',
  `whx_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `whx_sort` int NOT NULL DEFAULT '0' COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  KEY `idx_whx_category` (`whx_category`),
  KEY `idx_whx_likes` (`whx_likes`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='种草笔记';
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p1', '奖励自己的新包包！YSL黑金太好看啦··✨', '风缓岁月安然', 'images/whx_asset_15.jpg', 24, 'images/whx_asset_11.jpg', '穿搭', '想挑个日常都能背的黑包，看到这只YSL腋下包直接走不动路了！黑色的光泽皮面摸着特别舒服，配上经典的金色logo，搭大衣、毛衣都很高级。\n\n容量比想象中大，手机、气垫、口红都能装下，通勤和约会都很合适，真的越看越喜欢。', 'SAINT LAURENT圣罗兰 YSL Le 5 A 7 做旧金标Logo 牛皮革腋下包', 'images/whx_asset_04.jpg', '限时补¥50', '2026-12-02 21:43:27.000', 0);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p2', '为什么线下849，线上四百多。四百多差哪里了', '终究不想遗憾', 'images/whx_asset_14.jpg', 531, 'images/whx_asset_08.jpg', '潮玩', '同一双鞋，线下门店标价和线上差了将近一半，到底差在哪里？\n\n做了几天功课：货期、渠道、版本都会影响价格，得物这边有鉴别和售后，买之前还是要看清楚版本和尺码。', 'adidas 三叶草 SAMBA OG 复古低帮休闲板鞋', 'images/whx_asset_06.jpg', '平台鉴别', '2026-12-02 21:43:27.000', 1);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p3', '搭大衣、毛衣都好看，拍照氛围感直接拉满', '晚风慢慢', 'images/whx_asset_15.jpg', 88, 'images/whx_asset_02.jpg', '穿搭', '入冬第一件围巾选了灰色老花，真的好搭。\n\n配白色毛衣很温柔，配黑色大衣又很利落，随便一拍氛围感就出来了。', 'LOUIS VUITTON 路易威登 灰色老花羊毛围巾', 'images/whx_asset_02.jpg', '冬日精选', '2026-12-02 21:43:27.000', 2);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p4', '阿迪泥小汁~双肩包都设计的介么韩里韩气的嘛~', '财财小喵喵', 'images/whx_asset_14.jpg', 170, 'images/whx_asset_18.jpg', '穿搭', '这只小白包真的很有韩系感，蓝色肩带是点睛之笔。\n\n容量日常够用，斜挎和单肩都好看，周末出门就背它了。', 'adidas 三叶草 白色绗缝迷你斜挎包', 'images/whx_asset_18.jpg', '新品', '2026-12-02 21:43:27.000', 3);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p5', '秋冬通勤必备的黑色小方包，容量真的很惊喜', '小满同学', 'images/whx_asset_15.jpg', 96, 'images/whx_asset_05.jpg', '穿搭', '黑色小方包永远不会出错，链条质感很好，通勤背刚刚好。', 'CinviKrose 精致实用时尚气垫包', 'images/whx_asset_05.jpg', '礼盒可选', '2026-12-02 21:43:27.000', 4);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p6', '周末宅家听黑胶，治愈感拉满', '不爱吃香菜Queen', 'images/whx_asset_14.jpg', 146, 'images/whx_asset_19.jpg', '潮玩', '音质不错，性价比极强，外观漂亮，材质好，重量轻便，质感也很在线。', '复古黑胶唱片机 蓝牙音响一体机', 'images/whx_asset_19.jpg', '好物推荐', '2026-12-02 21:43:27.000', 5);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p7', '冬日的第一杯热可可，配新包刚刚好', '奶油小方', 'images/whx_asset_14.jpg', 73, 'images/whx_asset_07.jpg', '穿搭', '冬天出门最治愈的事，就是捧着热可可慢慢走。\n\n新入的小包和圣诞礼盒太搭了，随手一拍都很出片。', '得物×星愿森林 圣诞限定礼盒', 'images/whx_asset_07.jpg', '圣诞限定', '2026-12-02 21:43:27.000', 6);
INSERT INTO `whx_posts` (`whx_id`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_image`, `whx_category`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('p8', '球鞋开箱｜这双黑武士真的百搭', '鞋柜管理员', 'images/whx_asset_15.jpg', 212, 'images/whx_asset_06.jpg', '潮玩', '开箱这双全黑配色，鞋型很利落，牛仔裤和工装裤都能搭。\n\n上脚轻，通勤走一天也不累。', '【定制球鞋】adidas BARRED', 'images/whx_asset_06.jpg', 'AR试穿', '2026-12-02 21:43:27.000', 7);

DROP TABLE IF EXISTS `whx_post_images`;
CREATE TABLE `whx_post_images` (
  `whx_post_id` varchar(32) COLLATE utf8mb4_general_ci NOT NULL COMMENT '笔记 ID',
  `whx_sort` int NOT NULL DEFAULT '0' COMMENT '图片顺序',
  `whx_image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL COMMENT '图片路径',
  PRIMARY KEY (`whx_post_id`,`whx_sort`),
  CONSTRAINT `fk_whx_post_images_post` FOREIGN KEY (`whx_post_id`) REFERENCES `whx_posts` (`whx_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='笔记图片';
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p1', 0, 'images/whx_asset_11.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p1', 1, 'images/whx_asset_04.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p1', 2, 'images/whx_asset_12.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p2', 0, 'images/whx_asset_08.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p2', 1, 'images/whx_asset_06.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p2', 2, 'images/whx_asset_18.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p3', 0, 'images/whx_asset_02.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p3', 1, 'images/whx_asset_11.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p3', 2, 'images/whx_asset_09.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p4', 0, 'images/whx_asset_18.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p4', 1, 'images/whx_asset_09.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p4', 2, 'images/whx_asset_06.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p5', 0, 'images/whx_asset_05.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p5', 1, 'images/whx_asset_16.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p5', 2, 'images/whx_asset_10.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p6', 0, 'images/whx_asset_19.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p6', 1, 'images/whx_asset_04.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p6', 2, 'images/whx_asset_07.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p7', 0, 'images/whx_asset_07.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p7', 1, 'images/whx_asset_05.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p8', 0, 'images/whx_asset_06.jpg');
INSERT INTO `whx_post_images` (`whx_post_id`, `whx_sort`, `whx_image`) VALUES ('p8', 1, 'images/whx_asset_08.jpg');

DROP TABLE IF EXISTS `whx_products`;
CREATE TABLE `whx_products` (
  `whx_id` varchar(32) COLLATE utf8mb4_general_ci NOT NULL COMMENT '主键',
  `whx_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL COMMENT '商品名称',
  `whx_image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '封面图',
  `whx_price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '售价',
  `whx_origin` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '原价',
  `whx_rating` varchar(16) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '评分',
  `whx_reviews` varchar(16) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '评价数',
  `whx_paid` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '付款人数',
  `whx_tag` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '标签',
  `whx_category` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '包袋' COMMENT '分类',
  `whx_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '详情标题',
  `whx_author` varchar(64) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '详情作者',
  `whx_avatar` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '作者头像',
  `whx_likes` int NOT NULL DEFAULT '0' COMMENT '点赞数',
  `whx_body` text COLLATE utf8mb4_general_ci COMMENT '详情正文',
  `whx_product_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '商品快照名称',
  `whx_product_thumb` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '商品快照缩略图',
  `whx_product_tag` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '商品快照标签',
  `whx_created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `whx_sort` int NOT NULL DEFAULT '0' COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  KEY `idx_whx_category` (`whx_category`),
  KEY `idx_whx_price` (`whx_price`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='商品';
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr1', 'CinviKrose 精致实用时尚气垫包', 'images/whx_asset_05.jpg', '206.00', '380.00', '9.5', '649', '2.4万+人付款', '礼盒可选', '包袋', 'CinviKrose 精致实用时尚气垫包', '得物官方', 'images/whx_asset_14.jpg', 128, '正品保障 · 先鉴别后发货。\n\n平台已完成多道鉴别流程，支持 7 天无理由退换，具体成色与尺码可在购买页选择。', 'CinviKrose 精致实用时尚气垫包', 'images/whx_asset_05.jpg', '礼盒可选', '2026-12-02 21:43:27.000', 0);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr2', 'COACH蔻驰 Mollie 25 金标Logo老花托特包', 'images/whx_asset_03.jpg', '1299.00', '1690.00', '', '', '1.2万+人付款', 'NEW 新品发售', '包袋', 'COACH蔻驰 Mollie 25 金标Logo老花托特包', '得物官方', 'images/whx_asset_14.jpg', 168, '经典老花托特包，通勤容量充足，肩带可调节。\n\n平台鉴别后发货，支持 7 天无理由退换。', 'COACH蔻驰 Mollie 25 金标Logo老花托特包', 'images/whx_asset_03.jpg', 'NEW 新品发售', '2026-12-02 21:43:27.000', 1);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr3', '【定制球鞋】adidas BARRED', 'images/whx_asset_06.jpg', '319.00', '699.00', '', '', '345人付款', 'AR试穿', '鞋类', '【定制球鞋】adidas BARRED', '得物官方', 'images/whx_asset_14.jpg', 96, '支持 AR 试穿，线上线下同款。\n\n下单前请确认尺码，平台鉴别后发货。', '【定制球鞋】adidas BARRED', 'images/whx_asset_06.jpg', 'AR试穿', '2026-12-02 21:43:27.000', 2);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr4', 'CHARLES&KEITH 小ck 秋冬新款单肩包', 'images/whx_asset_16.jpg', '338.00', '599.00', '9.5', '387', '1.5万+人付款', '尖货直补', '包袋', 'CHARLES&KEITH 小ck 秋冬新款单肩包', '得物官方', 'images/whx_asset_15.jpg', 204, '秋冬新款，小ck 经典版型，日常通勤百搭。\n\n平台鉴别后发货，支持 7 天无理由退换。', 'CHARLES&KEITH 小ck 秋冬新款单肩包', 'images/whx_asset_16.jpg', '尖货直补', '2026-12-02 21:43:27.000', 3);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr5', '得物自营 美式复古连帽卫衣 加绒加厚', 'images/whx_asset_09.jpg', '259.00', '399.00', '9.4', '268', '8千+人付款', '品牌直供', '服饰', '得物自营 美式复古连帽卫衣 加绒加厚', '得物官方', 'images/whx_asset_14.jpg', 132, '得物自营美式复古卫衣，加绒加厚，秋冬百搭。\n\n支持 7 天无理由退换。', '得物自营 美式复古连帽卫衣 加绒加厚', 'images/whx_asset_09.jpg', '品牌直供', '2026-12-02 21:43:27.000', 4);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr6', '圣罗兰 YSL 黑鸦片香水 50ml 礼盒装', 'images/whx_asset_04.jpg', '699.00', '899.00', '9.6', '1.2万', '6千+人付款', '礼盒装', '美妆', '圣罗兰 YSL 黑鸦片香水 50ml 礼盒装', '得物官方', 'images/whx_asset_15.jpg', 310, '黑鸦片经典香调，礼盒装含正装与旅行装。\n\n平台鉴别后发货，支持 7 天无理由退换。', '圣罗兰 YSL 黑鸦片香水 50ml 礼盒装', 'images/whx_asset_04.jpg', '礼盒装', '2026-12-02 21:43:27.000', 5);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr7', '得物×星愿森林 圣诞限定礼盒', 'images/whx_asset_07.jpg', '199.00', '299.00', '9.7', '980', '3千+人付款', '圣诞限定', '美妆', '得物×星愿森林 圣诞限定礼盒', '得物官方', 'images/whx_asset_14.jpg', 258, '得物 × 星愿森林联名圣诞限定礼盒，送礼首选。\n\n数量有限，售完即止。', '得物×星愿森林 圣诞限定礼盒', 'images/whx_asset_07.jpg', '圣诞限定', '2026-12-02 21:43:27.000', 6);
INSERT INTO `whx_products` (`whx_id`, `whx_name`, `whx_image`, `whx_price`, `whx_origin`, `whx_rating`, `whx_reviews`, `whx_paid`, `whx_tag`, `whx_category`, `whx_title`, `whx_author`, `whx_avatar`, `whx_likes`, `whx_body`, `whx_product_name`, `whx_product_thumb`, `whx_product_tag`, `whx_created_at`, `whx_sort`) VALUES ('pr8', '轻奢链条小方包 通勤单肩斜挎两用', 'images/whx_asset_11.jpg', '458.00', '780.00', '9.3', '521', '4千+人付款', '每日上新', '包袋', '轻奢链条小方包 通勤单肩斜挎两用', '得物官方', 'images/whx_asset_15.jpg', 187, '轻奢链条小方包，单肩斜挎两用，通勤百搭。\n\n平台鉴别后发货。', '轻奢链条小方包 通勤单肩斜挎两用', 'images/whx_asset_11.jpg', '每日上新', '2026-12-02 21:43:27.000', 7);

DROP TABLE IF EXISTS `whx_product_images`;
CREATE TABLE `whx_product_images` (
  `whx_product_id` varchar(32) COLLATE utf8mb4_general_ci NOT NULL COMMENT '商品 ID',
  `whx_sort` int NOT NULL DEFAULT '0' COMMENT '图片顺序',
  `whx_image` varchar(255) COLLATE utf8mb4_general_ci NOT NULL COMMENT '图片路径',
  PRIMARY KEY (`whx_product_id`,`whx_sort`),
  CONSTRAINT `fk_whx_product_images_product` FOREIGN KEY (`whx_product_id`) REFERENCES `whx_products` (`whx_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='商品图片';
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr1', 0, 'images/whx_asset_05.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr1', 1, 'images/whx_asset_04.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr1', 2, 'images/whx_asset_12.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr2', 0, 'images/whx_asset_03.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr2', 1, 'images/whx_asset_05.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr2', 2, 'images/whx_asset_04.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr3', 0, 'images/whx_asset_06.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr3', 1, 'images/whx_asset_08.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr3', 2, 'images/whx_asset_18.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr4', 0, 'images/whx_asset_16.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr4', 1, 'images/whx_asset_05.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr4', 2, 'images/whx_asset_10.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr5', 0, 'images/whx_asset_09.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr5', 1, 'images/whx_asset_02.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr5', 2, 'images/whx_asset_18.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr6', 0, 'images/whx_asset_04.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr6', 1, 'images/whx_asset_13.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr6', 2, 'images/whx_asset_07.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr7', 0, 'images/whx_asset_07.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr7', 1, 'images/whx_asset_17.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr7', 2, 'images/whx_asset_13.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr8', 0, 'images/whx_asset_11.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr8', 1, 'images/whx_asset_16.jpg');
INSERT INTO `whx_product_images` (`whx_product_id`, `whx_sort`, `whx_image`) VALUES ('pr8', 2, 'images/whx_asset_05.jpg');

DROP TABLE IF EXISTS `whx_rank_items`;
CREATE TABLE `whx_rank_items` (
  `whx_kind` varchar(16) COLLATE utf8mb4_general_ci NOT NULL COMMENT '榜单类型：hot/activity',
  `whx_rank` int NOT NULL COMMENT '名次',
  `whx_text` varchar(255) COLLATE utf8mb4_general_ci NOT NULL COMMENT '榜单内容',
  `whx_tag` varchar(32) COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '标签',
  PRIMARY KEY (`whx_kind`,`whx_rank`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='搜索页榜单';
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 1, '#幸福是收到礼物的瞬间', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 2, '#韩娱发文为金赛纶庆生', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 3, '#星星人的冬日派对', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 4, '#软fufu的秋冬穿搭', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 5, '#明星冬日氛围感穿搭', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 6, '#大把时间花在喜欢的事上', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 7, '#送礼这么挑不出错', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 8, '#看背影猜明星', '热');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 9, '#让影石Ace拍出电影感', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('activity', 10, '#篮球我有我的主场', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 1, '耐克Ja4 High「电光绿」曝光', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 2, '准者「氢3」提前开箱', '新品');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 3, 'AJ11「Space Jam」来袭', '热门');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 4, 'Adizero EVO SL 2登场', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 5, '影石Ace Pro 3新品发布', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 6, '回春丹演唱会火热抢购中', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 7, '泡泡玛特Hirono「风止之处」上新', '潮');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 8, '王者荣耀S46赛季前瞻', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 9, '韩系秋冬氛围感Look', '');
INSERT INTO `whx_rank_items` (`whx_kind`, `whx_rank`, `whx_text`, `whx_tag`) VALUES ('hot', 10, '林允冬日软糯毛衣', '');

DROP TABLE IF EXISTS `whx_suggestions`;
CREATE TABLE `whx_suggestions` (
  `whx_id` int NOT NULL AUTO_INCREMENT COMMENT '主键',
  `whx_word` varchar(64) COLLATE utf8mb4_general_ci NOT NULL COMMENT '推荐词',
  `whx_sort` int NOT NULL DEFAULT '0' COMMENT '展示顺序',
  PRIMARY KEY (`whx_id`),
  UNIQUE KEY `uk_whx_word` (`whx_word`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='猜你想搜';
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (1, '男士生日礼物', 0);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (2, '蔻驰包包', 1);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (3, '托特包', 2);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (4, 'lv包', 3);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (5, '男生礼物', 4);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (6, '香奈儿包包', 5);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (7, '冬季外套', 6);
INSERT INTO `whx_suggestions` (`whx_id`, `whx_word`, `whx_sort`) VALUES (8, 'ck', 7);
