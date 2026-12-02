# whx_interface.md

> 记录规则：追加写入，禁止覆盖。每次创建或修改接口后，追加：接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间。

---

## GET /api/health

- 接口路径：`/api/health`
- HTTP 方法：`GET`
- 请求参数：无
- 响应格式：

```json
{
  "code": 0,
  "message": "服务运行正常",
  "data": {
    "whx_time": "2026-12-02T06:57:00.000Z"
  }
}
```

- 修改时间：2026-12-02 14:57

---

## GET /api/posts

- 接口路径：`/api/posts`
- HTTP 方法：`GET`
- 请求参数：`category`（可选，频道名，如 `穿搭`、`潮玩`；不传或传 `推荐` 返回全部）
- 请求示例：`/api/posts?category=穿搭`
- 响应格式（`data` 内为 `whx_list`、`whx_total`、`whx_category`）：

```json
{
  "code": 0,
  "message": "获取成功",
  "data": {
    "whx_list": [
      {
        "whx_id": "p1",
        "whx_title": "奖励自己的新包包！YSL黑金太好看啦··✨",
        "whx_author": "风缓岁月安然",
        "whx_category": "穿搭",
        "whx_likes": 24
      }
    ],
    "whx_total": 1,
    "whx_category": "穿搭"
  }
}
```

- 修改时间：2026-12-02 16:10

---

## GET /api/posts/:id

- 接口路径：`/api/posts/:id`
- HTTP 方法：`GET`
- 请求参数：路径参数 `id`，笔记 ID，如 `p1`
- 请求示例：`/api/posts/p1`
- 响应格式（`data` 为笔记详情，含 `whx_images`、`whx_body`、`whx_product`）：

```json
{
  "code": 0,
  "message": "获取成功",
  "data": {
    "whx_id": "p1",
    "whx_title": "奖励自己的新包包！YSL黑金太好看啦··✨",
    "whx_images": ["https://example.com/1.jpg"],
    "whx_body": "想挑个日常都能背的黑包…",
    "whx_product": {
      "whx_name": "SAINT LAURENT圣罗兰 YSL Le 5 A 7 腋下包",
      "whx_thumb": "https://example.com/1.jpg",
      "whx_tag": "限时补¥50"
    }
  }
}
```

- 失败示例（不存在时 HTTP 404）：`{ "code": 1, "message": "笔记不存在", "data": null }`
- 修改时间：2026-12-02 16:10

---

## GET /api/products

- 接口路径：`/api/products`
- HTTP 方法：`GET`
- 请求参数：`category`（可选，如 `包袋`、`鞋类`、`服饰`、`美妆`；不传或传 `推荐` 返回全部）
- 请求示例：`/api/products?category=包袋`
- 响应格式（`data` 内为 `whx_list`、`whx_total`、`whx_category`）：

```json
{
  "code": 0,
  "message": "获取成功",
  "data": {
    "whx_list": [
      {
        "whx_id": "pr1",
        "whx_name": "CinviKrose 精致实用时尚气垫包",
        "whx_price": 206,
        "whx_origin": 380,
        "whx_rating": "9.5",
        "whx_reviews": "649",
        "whx_paid": "2.4万+人付款",
        "whx_tag": "礼盒可选",
        "whx_category": "包袋"
      }
    ],
    "whx_total": 1,
    "whx_category": "包袋"
  }
}
```

- 修改时间：2026-12-02 16:10

---

## GET /api/products/:id

- 接口路径：`/api/products/:id`
- HTTP 方法：`GET`
- 请求参数：路径参数 `id`，商品 ID，如 `pr1`
- 请求示例：`/api/products/pr1`
- 响应格式（`data` 为商品详情，字段与列表项一致，并含 `whx_images`、`whx_body`、`whx_product`）：

```json
{
  "code": 0,
  "message": "获取成功",
  "data": {
    "whx_id": "pr1",
    "whx_name": "CinviKrose 精致实用时尚气垫包",
    "whx_price": 206,
    "whx_images": ["https://example.com/1.jpg"],
    "whx_body": "正品保障 · 先鉴别后发货。"
  }
}
```

- 失败示例（不存在时 HTTP 404）：`{ "code": 1, "message": "商品不存在", "data": null }`
- 修改时间：2026-12-02 16:10

---

## GET /api/search

- 接口路径：`/api/search`
- HTTP 方法：`GET`
- 请求参数：`keyword`（必填，搜索关键词）
- 请求示例：`/api/search?keyword=包`
- 响应格式（`whx_list` 为商品与笔记混合结果，`whx_type` 区分类型）：

```json
{
  "code": 0,
  "message": "搜索成功",
  "data": {
    "whx_list": [
      {
        "whx_type": "product",
        "whx_id": "pr1",
        "whx_title": "CinviKrose 精致实用时尚气垫包",
        "whx_image": "https://example.com/1.jpg",
        "whx_price": 206,
        "whx_tag": "礼盒可选"
      },
      {
        "whx_type": "post",
        "whx_id": "p1",
        "whx_title": "奖励自己的新包包！YSL黑金太好看啦··✨",
        "whx_image": "https://example.com/2.jpg",
        "whx_price": null,
        "whx_tag": "种草笔记"
      }
    ],
    "whx_total": 2,
    "whx_keyword": "包"
  }
}
```

- 失败示例（缺少关键词时 HTTP 400）：`{ "code": 1, "message": "请输入搜索关键词", "data": { "whx_list": [], "whx_total": 0 } }`
- 修改时间：2026-12-02 16:10

---

## GET /api/rankings

- 接口路径：`/api/rankings`
- HTTP 方法：`GET`
- 请求参数：无
- 请求示例：`/api/rankings`
- 响应格式：

```json
{
  "code": 0,
  "message": "获取成功",
  "data": {
    "whx_hotList": [
      { "whx_rank": 1, "whx_text": "耐克Ja4 High「电光绿」曝光", "whx_tag": "" }
    ],
    "whx_activityList": [
      { "whx_rank": 1, "whx_text": "#幸福是收到礼物的瞬间", "whx_tag": "" }
    ],
    "whx_suggestions": ["男士生日礼物", "蔻驰包包", "托特包", "lv包"]
  }
}
```

- 修改时间：2026-12-02 16:10

---

## POST /api/login

- 接口路径：`/api/login`
- HTTP 方法：`POST`
- 请求参数（JSON Body）：

```json
{ "phone": "13800138000" }
```

- 响应格式：

```json
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "whx_user": {
      "whx_phone": "13800138000",
      "whx_nickname": "不爱吃香菜Queen",
      "whx_loginTime": "2026-12-02T08:10:00.000Z"
    }
  }
}
```

- 失败示例（手机号格式错误时 HTTP 400）：`{ "code": 1, "message": "请输入正确的 11 位手机号", "data": null }`
- 修改时间：2026-12-02 16:10

---

## POST /api/chat

- 接口路径：`/api/chat`
- HTTP 方法：`POST`
- 请求参数（JSON Body）：
  - `message`：必填，用户本轮消息，最长 500 字
  - `history`：可选，最近对话数组，元素为 `{ role: "user" | "assistant", content: "..." }`，服务端最多取 6 条
- 请求示例：

```json
{
  "message": "推荐一款500元以内的通勤包",
  "history": [
    { "role": "user", "content": "你好" },
    { "role": "assistant", "content": "你好，我是得物 AI 导购小得～" }
  ]
}
```

- 响应格式（由服务端代理调用硅基流动 `https://api.siliconflow.cn/v1/chat/completions`，密钥存于 `backend/.env`）：

```json
{
  "code": 0,
  "message": "回复成功",
  "data": {
    "whx_reply": "推荐你看看得物上的 FURLA 方型手拿包，价格在 450 元左右，简约设计很适合日常通勤。记得得物支持先鉴别后发货哦。",
    "whx_model": "Qwen/Qwen2.5-7B-Instruct"
  }
}
```

- 失败示例（消息为空时 HTTP 400）：`{ "code": 1, "message": "请输入消息内容", "data": null }`
- 失败示例（模型超时）：`{ "code": 1, "message": "模型响应超时，请稍后重试", "data": null }`
- 修改时间：2026-12-02 16:55

---

# 后台管理接口

> 除 `/api/admin/login` 外，所有 `/api/admin/*` 接口须携带请求头 `Authorization: Bearer {token}`。
> 未携带或 token 过期时返回 HTTP 401：`{ "code": 401, "message": "未登录或登录已过期", "data": null }`。
> token 使用 HMAC-SHA256 签名，有效期 2 小时，密钥存于 `backend/.env` 的 `ADMIN_SECRET`。

## POST /api/admin/login

- 请求参数：`username`（管理员账号）、`password`（密码），账号密码存于 `backend/.env`
- 请求示例：`{ "username": "admin", "password": "whx123456" }`
- 响应示例：

```json
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "whx_token": "eyJ3aHhfbmFtZSI6ImFkbWluIi...",
    "whx_admin": "admin"
  }
}
```

- 修改时间：2026-12-02 17:10

## GET /api/admin/profile

- 说明：校验登录态并返回当前管理员
- 响应示例：`{ "code": 0, "message": "获取成功", "data": { "whx_name": "admin", "whx_role": "admin" } }`
- 修改时间：2026-12-02 17:10

## GET /api/admin/dashboard

- 说明：仪表盘统计与图表数据（由 JSON 真实数据聚合）
- 响应示例：

```json
{
  "code": 0,
  "message": "获取成功",
  "data": {
    "whx_stats": { "whx_posts": 8, "whx_products": 8, "whx_users": 8, "whx_likes": 1340 },
    "whx_charts": {
      "whx_postsByCategory": [{ "whx_name": "穿搭", "whx_value": 3 }],
      "whx_priceRanges": [{ "whx_name": "0-299", "whx_value": 2 }],
      "whx_likesTop": [{ "whx_name": "球鞋开箱｜这双黑…", "whx_value": 212 }]
    }
  }
}
```

- 修改时间：2026-12-02 17:10

## 三实体 CRUD 接口

| 实体 | 列表 | 新增 | 修改 | 删除 |
| --- | --- | --- | --- | --- |
| 笔记 posts | GET `/api/admin/posts` | POST `/api/admin/posts` | PUT `/api/admin/posts/:id` | DELETE `/api/admin/posts/:id` |
| 商品 products | GET `/api/admin/products` | POST `/api/admin/products` | PUT `/api/admin/products/:id` | DELETE `/api/admin/products/:id` |
| 用户 users | GET `/api/admin/users` | POST `/api/admin/users` | PUT `/api/admin/users/:id` | DELETE `/api/admin/users/:id` |

- 列表查询参数：`keyword`（模糊搜索，可空）、`page`（页码，默认 1）、`pageSize`（每页条数，默认 6，最大 50）
- 列表响应示例：

```json
{
  "code": 0,
  "message": "查询成功",
  "data": {
    "whx_list": [{ "whx_id": "p1", "whx_title": "初雪降临｜氛围感穿搭", "whx_author": "不爱吃香菜Queen", "whx_category": "穿搭", "whx_likes": 128 }],
    "whx_total": 8,
    "whx_page": 1,
    "whx_pageSize": 6,
    "whx_totalPages": 2
  }
}
```

- 新增/修改请求示例（笔记）：`{ "whx_title": "后台测试笔记", "whx_author": "管理员", "whx_category": "生活", "whx_likes": 12, "whx_body": "正文内容" }`
- 商品必填：`whx_name`、`whx_price`（>0）；用户必填：`whx_name`、`whx_phone`（11 位手机号）
- 删除成功响应：`{ "code": 0, "message": "删除成功", "data": { "whx_id": "p1" } }`
- 修改时间：2026-12-02 17:10

---

# 用户登录 / 注册接口

> 密码使用 Node.js `crypto.scryptSync` 加随机盐哈希后存储（格式 `scrypt$salt$hash`），数据库中不保存明文密码。
> 登录成功后返回 HMAC-SHA256 签名的用户 token，有效期 7 天，前端存入 localStorage 以保持登录状态。

## POST /api/login

- 请求参数：`phone`（手机号）、`password`（密码）
- 请求示例：`{ "phone": "13800138000", "password": "whx123456" }`
- 响应示例：

```json
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "whx_token": "eyJ3aHhfc3ViIjo...",
    "whx_user": {
      "whx_id": "u1",
      "whx_name": "不爱吃香菜Queen",
      "whx_phone": "13800138000",
      "whx_level": "Lv1",
      "whx_city": "辽宁",
      "whx_status": "正常",
      "whx_joinDays": 1545
    }
  }
}
```

- 失败示例：密码错误 HTTP 401 `{ "code": 1, "message": "手机号或密码错误", "data": null }`
- 演示账号：`13800138000 / whx123456`（存量用户初始化密码）
- 修改时间：2026-12-02 18:20

## POST /api/login/phone

- 说明：登录页默认「验证并登录」使用的一键登录；手机号不存在时自动注册为 `得物用户 + 后四位`
- 请求参数：`phone`
- 请求示例：`{ "phone": "13800138000" }`
- 响应示例：与密码登录一致，返回 `whx_token` 和 `whx_user`
- 失败示例：手机号格式错误 HTTP 400 `{ "code": 1, "message": "请输入正确的 11 位手机号", "data": null }`
- 修改时间：2026-12-02 19:40

## POST /api/register

- 请求参数：`name`（昵称，正则 `^[\u4e00-\u9fa5A-Za-z0-9_]{2,16}$`）、`phone`（正则 `^1[3-9]\d{9}$`）、`password`（6-20 位）、`confirmPassword`
- 请求示例：`{ "name": "测试小号", "phone": "13100000002", "password": "test123456", "confirmPassword": "test123456" }`
- 响应示例：与登录一致，返回 `whx_token` 和 `whx_user`，注册后自动登录
- 失败示例：手机号重复 HTTP 409 `{ "code": 1, "message": "该手机号已注册，请直接登录", "data": null }`
- 修改时间：2026-12-02 18:20

## GET /api/auth/profile

- 请求头：`Authorization: Bearer {userToken}`
- 说明：校验登录态，用于前端保持登录状态
- 响应示例：`{ "code": 0, "message": "获取成功", "data": { "whx_user": { "whx_id": "u1", "whx_name": "不爱吃香菜Queen", "whx_phone": "13800138000" } } }`
- 未携带 token 时：HTTP 401 `{ "code": 401, "message": "登录已过期，请重新登录", "data": null }`
- 修改时间：2026-12-02 18:20

---

# 接口总览（2026-12-02）

## 1. 统一响应格式

所有接口（含错误与 401）统一返回：

```json
{ "code": 0, "message": "ok", "data": { } }
```

```json
{ "code": 401, "message": "未登录", "data": null }
```

- `code=0` 成功；`code=1` 业务失败；`code=401` 未登录或登录过期
- `message` 为提示文本，`data` 为数据对象，失败时为 `null`

## 2. 接口清单

| 序号 | 方法 | 路径 | 说明 | 是否需要登录 |
| --- | --- | --- | --- | --- |
| 1 | GET | /api/health | 健康检查 | 否 |
| 2 | GET | /api/posts | 笔记列表（分页、分类筛选） | 否 |
| 3 | GET | /api/posts/:id | 笔记详情 | 否 |
| 4 | GET | /api/products | 商品列表（分页、分类筛选） | 否 |
| 5 | GET | /api/products/:id | 商品详情 | 否 |
| 6 | GET | /api/search?keyword= | 综合搜索（笔记 + 商品） | 否 |
| 7 | GET | /api/rankings | 热搜、活动榜、推荐词 | 否 |
| 8 | POST | /api/login | 用户密码登录 | 否 |
| 8-1 | POST | /api/login/phone | 手机号一键登录（不存在自动注册） | 否 |
| 9 | POST | /api/register | 用户注册 | 否 |
| 10 | GET | /api/auth/profile | 当前用户资料 | 用户 token |
| 11 | POST | /api/chat | AI 导购对话 | 否 |
| 12 | POST | /api/admin/login | 管理员登录 | 否 |
| 13 | GET | /api/admin/profile | 管理员资料 | 管理员 token |
| 14 | GET | /api/admin/dashboard | 仪表盘统计与图表数据 | 管理员 token |
| 15 | GET | /api/admin/posts | 笔记列表（搜索分页） | 管理员 token |
| 16 | POST | /api/admin/posts | 新增笔记 | 管理员 token |
| 17 | PUT | /api/admin/posts/:id | 修改笔记 | 管理员 token |
| 18 | DELETE | /api/admin/posts/:id | 删除笔记 | 管理员 token |
| 19 | GET | /api/admin/products | 商品列表（搜索分页） | 管理员 token |
| 20 | POST | /api/admin/products | 新增商品 | 管理员 token |
| 21 | PUT | /api/admin/products/:id | 修改商品 | 管理员 token |
| 22 | DELETE | /api/admin/products/:id | 删除商品 | 管理员 token |
| 23 | GET | /api/admin/users | 用户列表（搜索分页） | 管理员 token |
| 24 | POST | /api/admin/users | 新增用户 | 管理员 token |
| 25 | PUT | /api/admin/users/:id | 修改用户 | 管理员 token |
| 26 | DELETE | /api/admin/users/:id | 删除用户 | 管理员 token |

## 3. 接口测试记录

- 测试脚本：`backend/whx_api_test.js`（逐个调用并记录请求、状态码、响应、耗时）
- Postman 集合：`backend/test-report/whx_postman_collection.json`（可直接导入，登录请求会自动写入 token 变量）
- 测试结果：`backend/test-report/whx_api_test_result.json`
- 可视化报告：`backend/test-report/whx_api_test_report.html`
- 请求/响应截图：`backend/test-report/screenshots/01_public_apis.png` ～ `05_ai_chat.png`
- 最近一次结果：38 个用例全部通过（含 401 拦截、重复注册 409、昵称/手机号正则 400、一键登录、三实体增删改、AI 对话），测试后数据恢复为笔记 8 / 商品 8 / 用户 8
- 修改时间：2026-12-02 18:30

## 4. 数据源变更记录

- 修改时间：2026-12-02
- 变更内容：主数据由 `backend/data/whx_data.json` 切换为 MySQL 8（库 `whx_three_level`），共 7 张表；接口路径、请求参数、响应结构与状态码全部保持不变。
- 实现方式：`backend/config/whx_db.js` 负责连接池、建库建表与种子导入；`backend/models/whx_mysqlModel.js` 提供与 JSON 模型同名的异步方法；`backend/models/whx_dataModel.js` 作为门面，`DB_DRIVER=json` 时可回退。
- 回归结果：`backend/whx_api_test.js` 38/38 通过，包含 401 拦截、重复注册 409、正则 400、一键登录、三实体 CRUD 与 AI 对话。
- 当前种子数据：笔记 8、商品 8、用户 10、榜单 20、推荐词 8。
