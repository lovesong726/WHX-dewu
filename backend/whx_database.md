# whx_database.md

> 记录规则：追加写入，禁止覆盖。每次建表、改表或插入数据后，按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），要求仅凭此文件即可在新机器上完整重建数据库。
>
> 数据库名：`whx_three_level`（连接凭据见 `backend/.env`，不记录于此）。

---

（暂无建表、改表或数据插入记录）

---

# 数据与接口设计阶段 · 数据存储说明（路径 C：JSON 文件）

> 本项目采用路径 C：不建 MySQL 表，主数据存放在 `backend/data/whx_data.json`，由 `backend/models/whx_dataModel.js` 统一读写。若后续改为路径 A 建库，表名统一以 `whx_` 开头。

## 1. 顶层结构

```json
{
  "posts": [ ... ],
  "products": [ ... ],
  "users": [ ... ],
  "hotList": [ ... ],
  "activityList": [ ... ],
  "suggestions": [ ... ]
}
```

## 2. 实体一：用户 users

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| whx_id | string | 主键，如 `u1` |
| whx_name | string | 昵称 |
| whx_phone | string | 手机号，业务唯一，注册时校验重复 |
| whx_level | string | 等级，如 `Lv1` |
| whx_status | string | 状态：正常 / 禁言 |
| whx_city | string | 城市 |
| whx_joinDays | number | 加入天数 |
| whx_registerTime | string | 注册时间（注册用户） |
| whx_passwordHash | string | scrypt 加盐密码哈希，格式 `scrypt$salt$hash` |

示例：

```json
{
  "whx_id": "u1",
  "whx_name": "不爱吃香菜Queen",
  "whx_phone": "13800138000",
  "whx_level": "Lv1",
  "whx_status": "正常",
  "whx_city": "辽宁",
  "whx_joinDays": 1545,
  "whx_passwordHash": "scrypt$<salt>$<hash>"
}
```

## 3. 实体二：内容笔记 posts

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| whx_id | string | 主键，如 `p1` |
| whx_title | string | 标题 |
| whx_author | string | 作者昵称，逻辑关联 users.whx_name |
| whx_avatar | string | 作者头像（本地图片路径） |
| whx_likes | number | 点赞数 |
| whx_image | string | 封面图 |
| whx_images | string[] | 详情轮播图数组 |
| whx_category | string | 分类：穿搭 / 球鞋 / 美妆 等 |
| whx_body | string | 正文 |
| whx_product | object | 关联商品快照：`whx_name`、`whx_thumb`、`whx_tag` |

示例：

```json
{
  "whx_id": "p1",
  "whx_title": "奖励自己的新包包！YSL黑金太好看啦",
  "whx_author": "风缓岁月安然",
  "whx_avatar": "images/whx_asset_15.jpg",
  "whx_likes": 24,
  "whx_image": "images/whx_asset_11.jpg",
  "whx_images": ["images/whx_asset_11.jpg", "images/whx_asset_04.jpg"],
  "whx_category": "穿搭",
  "whx_body": "想挑个日常都能背的黑包……",
  "whx_product": { "whx_name": "YSL 腋下包", "whx_thumb": "images/whx_asset_04.jpg", "whx_tag": "限时补¥50" }
}
```

## 4. 实体三：商品 products

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| whx_id | string | 主键，如 `pr1` |
| whx_name | string | 商品名称 |
| whx_image | string | 商品图 |
| whx_price | number | 现价 |
| whx_origin | number | 原价 |
| whx_rating | string | 评分 |
| whx_reviews | string | 评价数 |
| whx_paid | string | 付款人数文案 |
| whx_tag | string | 标签 |
| whx_category | string | 分类 |
| whx_title / whx_images / whx_body / whx_product | - | 详情页复用的冗余字段与商品快照 |

示例：

```json
{
  "whx_id": "pr1",
  "whx_name": "CinviKrose 精致实用时尚气垫包",
  "whx_image": "images/whx_asset_05.jpg",
  "whx_price": 206,
  "whx_origin": 380,
  "whx_rating": "9.5",
  "whx_reviews": "649",
  "whx_paid": "2.4万+人付款",
  "whx_tag": "礼盒可选",
  "whx_category": "包袋"
}
```

## 5. 关联关系

- 用户 1 : N 笔记：`posts.whx_author` 对应 `users.whx_name`（逻辑关联，展示用快照）。
- 笔记 1 : 1 商品快照：`posts.whx_product` 内嵌商品名称、缩略图与标签，避免详情页二次请求。
- 商品与笔记通过分类 `whx_category` 形成弱关联，用于搜索与推荐。
- `hotList`、`activityList`、`suggestions` 为榜单与搜索推荐数据，由 `/api/rankings` 聚合返回。

## 6. 约束与测试数据

- 手机号业务唯一：注册接口与后台新增用户时校验，重复返回 409。
- 昵称格式：正则 `^[\u4e00-\u9fa5A-Za-z0-9_]{2,16}$`；手机号格式：正则 `^1[3-9]\d{9}$`。
- 密码仅存 scrypt 哈希，任何接口不返回 `whx_passwordHash`。
- 当前数据规模：笔记 8 条、商品 8 个、用户 8 个，均为真实业务语义测试数据。
- 数据文件随项目提供，新机器克隆后无需建表即可运行；用户密码在服务首次启动时自动补齐哈希。

---

# 数据源迁移阶段 · MySQL（路径 A）

> 时间：2026-12-02
> 说明：主数据由 JSON 文件迁移至 MySQL 8（库名 `whx_three_level`），接口契约与响应格式保持不变。完整建表 SQL 见 `backend/database/whx_schema.sql`；首次启动由 `backend/config/whx_db.js` 自动建库、建表并导入测试数据。

## 1. 建库

```sql
CREATE DATABASE IF NOT EXISTS `whx_three_level`
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

## 2. 表结构（按执行顺序）

| 顺序 | 表名 | 主键 | 关键字段 | 关联 |
| --- | --- | --- | --- | --- |
| 1 | `whx_users` | `whx_id` | `whx_name`、`whx_phone`(唯一)、`whx_level`、`whx_status`、`whx_city`、`whx_join_days`、`whx_register_time`、`whx_password_hash` | 1:N 笔记（按作者名逻辑关联） |
| 2 | `whx_posts` | `whx_id` | `whx_title`、`whx_author`、`whx_avatar`、`whx_likes`、`whx_image`、`whx_category`、`whx_body`、商品快照 `whx_product_name/thumb/tag`、`whx_created_at` | 1:N `whx_post_images` |
| 3 | `whx_post_images` | (`whx_post_id`,`whx_sort`) | `whx_image` | 外键 → `whx_posts.whx_id`，级联删除 |
| 4 | `whx_products` | `whx_id` | `whx_name`、`whx_image`、`whx_price`、`whx_origin`、`whx_rating`、`whx_reviews`、`whx_paid`、`whx_tag`、`whx_category`、详情字段与商品快照 | 1:N `whx_product_images` |
| 5 | `whx_product_images` | (`whx_product_id`,`whx_sort`) | `whx_image` | 外键 → `whx_products.whx_id`，级联删除 |
| 6 | `whx_rank_items` | (`whx_kind`,`whx_rank`) | `whx_text`、`whx_tag`，`whx_kind` 取 `hot` / `activity` | 对应搜索页双榜单 |
| 7 | `whx_suggestions` | `whx_id` 自增 | `whx_word`(唯一)、`whx_sort` | 猜你想搜 |

索引：`whx_users.uk_whx_phone` 唯一索引；`whx_posts` 的 `whx_category`、`whx_likes` 普通索引；`whx_products` 的 `whx_category`、`whx_price` 普通索引。

## 3. 初始化与测试数据

- 建表 SQL：`backend/database/whx_schema.sql`（7 张表，按上表顺序执行）。
- 完整导出：`backend/database/whx_dewu.sql`（建库、建表与全部 INSERT 测试数据，可用 `mysql -u root -p < whx_dewu.sql` 直接导入）。
- 种子数据：首次启动时若 `whx_posts` 为空，自动读取 `backend/data/whx_data.json` 写入，包含笔记 8 条、商品 8 个、用户 10 个、榜单 20 条、推荐词 8 条、笔记图片 22 条、商品图片 24 条。
- 手动重建：

```bash
# 1. 确认 MySQL 已启动，backend/.env 中 DB_* 配置正确
# 2. 启动服务，自动建库建表并导入种子数据
cd backend
npm start
```

- 验证 SQL：

```sql
SELECT COUNT(*) FROM whx_posts;        -- 8
SELECT COUNT(*) FROM whx_products;     -- 8
SELECT COUNT(*) FROM whx_users;        -- 10
SELECT COUNT(*) FROM whx_rank_items;   -- 20
SELECT COUNT(*) FROM whx_suggestions;  -- 8
```

## 4. 数据源切换与回退

- 默认 `DB_DRIVER=mysql`，全部读写走 MySQL。
- 设置 `DB_DRIVER=json` 可回退到 `backend/models/whx_jsonModel.js`，用于本机无 MySQL 的演示场景。
- JSON 文件仅作为种子与回退数据保留，正常运行不再写入。

