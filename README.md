# 得物 App 网页高保真还原

- 姓名：吴慧贤
- 学号：24002120213
- 项目类别：自选 · 模仿（得物 App 页面 1:1 还原）
- 课程：高级网页设计 · 三级项目

## 项目概况

本项目以得物 App 为原型，使用原生前端技术 + Node.js 服务端完成 8 个页面的高保真还原，包含推荐信息流、商品商城、探索、搜索、种草详情、登录、我的、个人中心。页面支持完整跳转、图片展示、Canvas/CSS 动画与多种 JavaScript 交互。

主要功能：

- 首页双列推荐流、频道切换、点赞、回到顶部、滚动监听
- 购买页商品网格、分类 Tab 筛选、促销位
- 搜索页搜索历史（localStorage）、双热榜、实时搜索过滤
- 详情页三图轮播、关注、点赞/收藏、评论发布
- 登录页手机号表单校验、协议勾选、登录态存储
- 我的页面订单、钱包、个人主页入口
- 个人中心 Canvas 粒子头部、动态/视频/收藏 Tab 切换
- 消息中心接入硅基流动大模型（Qwen2.5-7B），提供 AI 导购对话
- 后台管理：笔记 / 商品 / 用户三实体 CRUD、搜索分页、登录鉴权、实时数据图表
- 登录与注册：手机号 + 密码登录/注册、表单校验、登录态保持，密码使用 scrypt 加盐哈希存储

## 技术架构

- 前端：原生 HTML5、CSS3、JavaScript（无第三方库、无框架、无 CDN 链接）
- 后端：Node.js + Express，RESTful + MVC 风格，统一 `/api` 前缀
- 数据：`backend/data/whx_data.json` 作为主数据源，由接口返回给前端
- 接口响应统一格式：`{ "code": 0, "message": "ok", "data": {...} }`，未登录返回 `code: 401`
- 接口测试：Postman 集合见 `backend/test-report/whx_postman_collection.json`，自动化测试报告见 `backend/test-report/whx_api_test_report.html`
- 静态资源：Express 托管 `frontend/` 目录，服务端口固定 `8213`
- 数据库：预留 MySQL 配置（`backend/.env`），当前主数据由 JSON 驱动
- 大模型：硅基流动（SiliconFlow）OpenAI 兼容接口，密钥存于 `backend/.env`，由后端代理调用
- 静态资源全部本地化：图片存放于 `frontend/images/`（19 张），底部 Tab 图标使用本地 iconfont Symbol（`frontend/font/`），其余图标为内联 SVG，字体使用系统字体，无任何 CDN 或外链资源

目录结构：

```
三级项目/
├─ AGENTS.md                 # 项目开发规则
├─ README.md                 # 项目说明
├─ whx_prompt.md             # AI 指令记录
├─ frontend/                 # 前端静态资源
│  ├─ index.html             # 项目导航首页（Canvas 动画）
│  ├─ home.html              # 得物首页
│  ├─ buy.html               # 购买商城
│  ├─ explore.html           # 探索
│  ├─ search.html            # 搜索页
│  ├─ detail.html            # 种草详情页
│  ├─ login.html             # 登录页
│  ├─ register.html          # 注册页
│  ├─ mine.html              # 我的
│  ├─ profile.html           # 个人中心
│  ├─ chat.html              # 消息中心 · AI 导购
│  ├─ admin.html             # 后台管理（登录 / 仪表盘 / CRUD）
│  ├─ css/                   # 样式（whx_ 前缀）
│  ├─ js/                    # 脚本（whx_ 前缀）
│  ├─ fonts/                 # 图标字体目录
│  └─ images/                # 图片目录
└─ backend/                  # 服务端
   ├─ app.js                 # Express 入口（8213 端口）
   ├─ .env                   # 数据库凭据（不提交）
   ├─ data/whx_data.json     # 主数据
   ├─ models/                # 数据模型
   ├─ controllers/           # 控制器
   ├─ routes/                # 路由
   ├─ utils/                 # 响应工具
   ├─ whx_interface.md       # 接口文档
   └─ whx_database.md        # 数据库 SQL 记录
```

## 接口一览

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 服务健康检查 |
| GET | `/api/posts?category=穿搭` | 笔记列表 |
| GET | `/api/posts/:id` | 笔记详情 |
| GET | `/api/products?category=包袋` | 商品列表 |
| GET | `/api/products/:id` | 商品详情 |
| GET | `/api/search?keyword=包` | 搜索（商品 + 笔记） |
| GET | `/api/rankings` | 热榜与推荐词 |
| POST | `/api/login` | 手机号密码登录 |
| POST | `/api/register` | 注册并自动登录 |
| GET | `/api/auth/profile` | 校验用户登录态 |
| POST | `/api/chat` | 硅基流动 AI 导购对话 |
| POST | `/api/admin/login` | 管理员登录（返回 token） |
| GET | `/api/admin/dashboard` | 仪表盘统计与图表数据 |
| GET/POST/PUT/DELETE | `/api/admin/posts`、`/api/admin/products`、`/api/admin/users` | 三实体 CRUD，支持 `keyword`、`page`、`pageSize` |

> 后台管理默认演示账号：`admin` / `whx123456`，未登录访问管理接口返回 401。
> 前台用户演示账号：`13800138000` / `whx123456`，也可在 `register.html` 自行注册。

## 本地运行步骤

1. 复制环境变量模板并填写真实配置：

   ```bash
   cp backend/.env.example backend/.env
   ```

2. 切换 npm 国内镜像（可选）：

   ```bash
   npm config set registry https://registry.npmmirror.com
   ```

3. 安装后端依赖：

   ```bash
   cd backend
   npm install
   ```

4. 启动服务：

   ```bash
   npm start
   ```

5. 浏览器访问：

   - 项目导航首页：<http://localhost:8213/>
   - 得物首页：<http://localhost:8213/home.html>

> 如需换机运行，仅需 `backend/` 目录与 `frontend/` 目录；数据库凭据放在 `backend/.env`，不会提交到仓库。

## 记录文件

- `whx_prompt.md`：每次开发指令与模型记录（追加写入）
- `backend/whx_interface.md`：接口路径、参数、响应示例（追加写入）
- `backend/whx_database.md`：建表与测试数据 SQL（追加写入）
