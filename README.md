<!-- 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash -->
# 得物 App 网页高保真还原

- 姓名：吴慧贤
- 学号：24002120213
- 项目类别：自选 · 模仿（得物 App 页面 1:1 还原）
- 课程：高级网页设计 · 三级项目

## 项目概况

本项目以得物 App 为原型，使用原生前端技术 + Node.js 服务端完成 12 个页面的高保真还原，包含推荐信息流、商品商城、探索、搜索、种草详情、登录、注册、我的、个人中心、AI 消息中心、后台管理与项目导航页。页面支持完整跳转、图片展示、Canvas/CSS 动画与多种 JavaScript 交互。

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

## 发布链接

- GitHub 仓库（public）：<https://github.com/lovesong726/WHX-dewu>
- 本地运行入口：<http://localhost:8213/>

## 技术架构

- 前端：原生 HTML5、CSS3、JavaScript（无第三方库、无框架、无 CDN 链接）
- 后端：Node.js + Express，RESTful + MVC 风格，统一 `/api` 前缀
- 数据：MySQL 8 主数据源（库名 `whx_three_level`），首次启动自动建库建表并从 `backend/data/whx_data.json` 导入测试数据
- 接口响应统一格式：`{ "code": 0, "message": "ok", "data": {...} }`，未登录返回 `code: 401`
- 接口测试：Postman 集合见 `backend/test-report/whx_postman_collection.json`，自动化测试报告见 `backend/test-report/whx_api_test_report.html`
- 静态资源：Express 托管 `frontend/` 目录，服务端口固定 `8213`
- 数据库：MySQL 8 + `mysql2` 连接池，表结构见 `backend/database/whx_schema.sql`；可用 `DB_DRIVER=json` 回退到 JSON 文件模式
- 大模型：硅基流动（SiliconFlow）OpenAI 兼容接口，密钥存于 `backend/.env`，由后端代理调用
- 静态资源全部本地化：图片存放于 `frontend/images/`（20 张），底部 Tab 图标使用本地 iconfont Symbol（`frontend/fonts/`），其余图标为内联 SVG，字体使用系统字体，无任何 CDN 或外链资源

## 目录、页面与还原规范

- 目录与文件全部使用英文命名，前后端分离，资源按 `css / js / images / fonts` 分类存放
- 每个页面均设置 `<meta name="viewport">`，结构包含 `<header>` 页头、`<main>` 主体、`<footer>` 页脚三部分
- 全部页面仅引用同一个外部样式入口 `frontend/css/wuhuixian.css`，由该文件按模块 `@import` 其余样式
- 每个 HTML/CSS/JS 文件头部均注释姓名、学号、时间与大模型名称
- 还原路径：**高精度还原得物 App**（自选 · 模仿），8 个页面参考 `docs/reference/` 中的原站截图，逐页对照布局、配色、字号与间距实现
- 列表页：购买页使用 CSS Grid 双列布局，探索/搜索列表使用 Flex，首页使用 CSS 多列实现瀑布流，并通过媒体查询适配移动端与桌面端
- 详情页通过 URL 参数加载：`detail.html?id=p1`，在列表展示内容之外额外呈现轮播图、商品条、作者、正文、点赞/收藏/评论
- 自定义 iconfont 图标使用 3 处以上：得物、探索、我（`<use xlink:href="#icon-a-...">`）

参考截图：

| 页面 | 参考截图 |
| --- | --- |
| 首页 | <img src="docs/reference/home.jpg" width="160"> |
| 购买页 | <img src="docs/reference/buy.jpg" width="160"> |
| 探索页 | <img src="docs/reference/explore.jpg" width="160"> |
| 搜索页 | <img src="docs/reference/search.jpg" width="160"> |
| 商品详情页 | <img src="docs/reference/detail.jpg" width="160"> |
| 登录页 | <img src="docs/reference/login.jpg" width="160"> |
| 我的 | <img src="docs/reference/mine.jpg" width="160"> |
| 个人中心 | <img src="docs/reference/profile.jpg" width="160"> |

## JavaScript 效果与动画

| 序号 | 类型 | 效果 | 用途 | 触发方式 | 关键实现 |
| --- | --- | --- | --- | --- | --- |
| 1 | JS | 轮播图 | 详情页三张商品图自动/手动切换 | 自动播放 + 点击指示点 + 触摸滑动 | `setInterval` 切换索引，`track.style.transform` 位移 |
| 2 | JS | Tab 选项卡 | 首页频道、购买分类、个人中心内容切换 | 点击标签 | `classList.toggle` 切换选中态并重绘列表 |
| 3 | JS | 搜索过滤 | 搜索页关键词实时过滤与历史记录 | 输入框 `input` + 回车 | `addEventListener('input')` + `/api/search` 请求 |
| 4 | JS | 滚动监听 | 首页顶栏阴影、回到顶部按钮显隐 | `scroll` 事件 | `window.addEventListener('scroll', ...)` 判断 `scrollY` |
| 5 | JS | 本地存储 | 搜索历史、点赞、收藏、关注、登录 token | 点击或登录成功 | `localStorage.setItem / getItem` |
| 6 | JS | 表单校验 | 登录、注册、后台表单 | `submit` 事件 | 手机号 `^1[3-9]\d{9}$`、昵称与密码长度正则 |
| 7 | JS | 点赞与评论 | 首页、详情页互动 | 点击按钮 | 更新 localStorage 计数并播放心跳动画 |
| 8 | JS | Canvas 绘图 | 仪表盘分类/点赞图表、首页与个人中心粒子背景 | 页面加载 + `requestAnimationFrame` | Canvas 2D API 读取 `/api/admin/dashboard` 数据 |
| 9 | 动画 | transition | 卡片按压、Tab 下划线、Tabbar 图标上浮 | hover / active | `transition: transform .25s ease` |
| 10 | 动画 | animation | 图片骨架屏、点赞心跳、Toast 入场、红点呼吸 | 页面加载 / 点击 | `@keyframes` + `animation: ... infinite` |
| 11 | 动画 | canvas | 首页背景粒子、个人中心头部粒子 | 页面加载 | `requestAnimationFrame` 持续绘制 |

> 说明：项目执行 AGENTS.md 的「禁止第三方库与 CDN」规则，图表使用原生 Canvas 实现，未引入 ECharts。

目录结构：

```
project-root/
├─ AGENTS.md                 # 项目开发规则
├─ README.md                 # 项目说明
├─ whx_prompt.md             # AI 指令记录
├─ docs/
│  └─ reference/            # 得物原站参考截图（英文命名）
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
│  ├─ css/                   # 样式，wuhuixian.css 为全站统一入口
│  ├─ js/                    # 脚本（whx_ 前缀）
│  ├─ fonts/                 # iconfont 图标字体
│  └─ images/                # 图片目录
└─ backend/                  # 服务端
   ├─ app.js                 # Express 入口（8213 端口，启动时初始化数据库）
   ├─ .env                   # 数据库凭据（不提交）
   ├─ config/whx_db.js       # MySQL 连接池、建库建表与种子数据
   ├─ database/              # whx_schema.sql 建表脚本等
   ├─ data/whx_data.json     # 首次启动的种子数据 / JSON 回退数据
   ├─ models/                # 数据模型（MySQL 主实现 + JSON 回退）
   ├─ controllers/           # 控制器
   ├─ routes/                # 路由
   ├─ utils/                 # 响应、鉴权、密码工具
   ├─ test-report/           # Postman 集合与接口测试报告
   ├─ whx_interface.md       # 接口文档
   └─ whx_database.md        # 数据库与数据存储记录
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
> 前台演示手机号：`18949049609`（验证码模式自动注册并登录）。

## 本地运行步骤

1. 确认本机 MySQL 8 已启动，并在 `backend/.env` 中填写 `DB_USER`、`DB_PASSWORD`、`DB_HOST`、`DB_NAME`（默认 `whx_three_level`）。也可以复制模板：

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

4. 启动服务（首次启动会自动建库、建表并导入测试数据）：

   ```bash
   npm start
   ```

5. 浏览器访问：

   - 项目导航首页：<http://localhost:8213/>
   - 得物首页：<http://localhost:8213/home.html>

> 如需换机运行，仅需 `backend/` 目录与 `frontend/` 目录；数据库凭据放在 `backend/.env`，不会提交到仓库。
> 若本机暂时没有 MySQL，可在 `backend/.env` 中设置 `DB_DRIVER=json` 回退到 JSON 文件模式。

## 记录文件

- `whx_prompt.md`：每次开发指令与模型记录（追加写入）
- `backend/whx_interface.md`：接口路径、参数、响应示例（追加写入）
- `backend/whx_database.md`：建表与测试数据 SQL（追加写入）
