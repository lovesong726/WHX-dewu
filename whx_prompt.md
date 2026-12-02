# whx_prompt.md

> 记录规则：追加写入，禁止覆盖。格式：时间 | 提示词全文 | 大模型名称。

---

## 2026-12-02 14:54 | DeepSeek-V4.1-Flash

```text
在当前项目根目录创建 AGENTS.md，写入以下规则。

## 项目结构与技术栈
- 前端：frontend/ 目录
  - 原生 HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN 链接
  - 目录结构：frontend/ 下建 css/、js/、fonts/、images/ 子目录；
    fonts/ 存放 iconfont 图标文件（如果有）
- 后端：backend/ 目录，Node.js + Express，RESTful+MVC 风格，
  所有接口以 /api/ 为前缀，端口固定为 8213
- 使用 express.static 托管 frontend/ 静态资源目录。
- 后端通过 cors 中间件开放全部跨域访问，本配置仅用于课程作业。
- 后端依赖安装：预先将 npm 源切换为国内镜像：
  npm config set registry `https://registry.npmmirror.com`
- 后端依赖安装： npm i 包名
- 数据库：MySQL（用户名 root、密码：lovesong）
- 数据库凭据写入 backend/.env（变量名：DB_USER、DB_PASSWORD、DB_HOST、DB_NAME），
  不得出现在代码或 AGENTS.md 中；.env 同时加入 .gitignore
- 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少 8 条有真实业务意义的测试数据

## 命名与注释
- CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）
  一律以 whx_ 开头
- 每个文件头部包含注释块：
  姓名：吴慧贤 | 学号：24002120213 |
  时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}

## 记录文件（一律追加写入，禁止覆盖已有内容）
- whx_prompt.md（项目根目录）：每次向 AI 发出开发指令后，
  追加记录：时间 | 提示词全文 | 大模型名称
- backend/whx_interface.md：每次创建或修改接口后，追加：
  接口路径 | HTTP 方法 | 请求参数（含示例）|
  响应格式（含 JSON 示例）| 修改时间
- backend/whx_database.md：每次建表、改表或插入数据后，
  按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），
  要求仅凭此文件即可在新机器上完整重建数据库
- 统一 JSON 响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，
  code=0 表示成功，非 0 表示失败

## 前端约定
- 服务器返回的数据和错误信息输出到浏览器控制台（console.log / console.error）；
- 新建 HTML 页面后，在 frontend/index.html 中追加超链接入口；
  文件名包含 detail 的页面除外
```

---

## 2026-12-02 14:56 | DeepSeek-V4.1-Flash

```text
好的，执行吧

（补充确认：执行范围=先搭建项目骨架；项目主题=现有APP1：1还原）
```

---

## 2026-12-02 15:50 | DeepSeek-V4.1-Flash

```text
给我制作这些得物界面的网页代码，要求一比一还原，动画不少于 3 处（canvas、transition、animation 至少覆盖 2 种），JavaScript 效果不少于 6 个（轮播图、tab 选项卡、滚动监听、本地存储、表单校验、搜索过滤等，至少覆盖其中 3 种），图片不要求一摸一样但必须有图片的插入，能实现跳转

（随附 8 张截图：搜索页面、我的、登录、首页、商品详情页、个人中心、购买页、探索页）
```

---

## 2026-12-02 16:10 | DeepSeek-V4.1-Flash

```text
数据与接口：主数据（列表页、详情页）由 JSON 驱动，前端接口不少于 5 个，必须包含列表、详情、搜索；接口风格接近 RESTful，响应格式统一。
```

---

## 2026-12-02 16:35 | DeepSeek-V4.1-Flash

```text
创建 README.md，写明项目概况、技术架构、本地运行步骤。请初始化本项目：
1、git init + .gitignore（排除 node_modules、.env）+ 首次提交
2、按 AGENTS.md 规则创建前后端目录骨架、安装依赖、
3、创建前端首页 index.html，包括姓名吴慧贤、学号24002120213、项目名称、项目类别（自选、模仿），所有完成的 html 页面的超链接。有 canvas 背景动画。主体是页面链接导航。页面美观。
4、创建 readme.md，在根目录下，包括学号、姓名。
```

---

## 2026-12-02 16:55 | DeepSeek-V4.1-Flash

```text
在explore.html的消息中心加LLM的设计，使用硅基流动，LLM 调用：实际调用大模型能力支持至少 1 项项目功能（路径 C 可前端直连调用），API密钥是sk-byxeddpbkqhdbqtwfhhxymsenuqyrfbxrbuuunfhfsurznek
```

---

## 2026-12-02 17:10 | DeepSeek-V4.1-Flash

```text
后台管理：至少管理 3 个实体，每个实体具备增、删、改、查（列表），并包含搜索与分页；覆盖前台列表与详情的主要内容；未登录访问管理接口须被拦截；具备仪表盘，图表由接口真实数据驱动。
```

---

## 2026-12-02 17:35 | DeepSeek-V4.1-Flash

```text
规范与资源：类名、变量、函数、表名以本人姓或名的拼音开头；项目根目录提供 agents.md；文件头注释含姓名、学号、时间；图片、图标、字体全部本地，禁止 CDN，禁止使用带文字的截图充当页面图片。
```

---

## 2026-12-02 18:05 | DeepSeek-V4.1-Flash

```text
按照Symbol的方式，把每一个html下方的tab图标替换为对应的
（随附 iconfont 资源：frontend/font/iconfont.js、iconfont.css、iconfont.woff2 等）
```

---

## 2026-12-02 18:20 | DeepSeek-V4.1-Flash

```text
登录与注册：具备登录、注册页面及对应接口，表单含基本控件与校验，登录状态可保持；密码加密存储、图形验证码等高阶功能至少实现 1 项。
```

---

## 2026-12-02 18:35 | DeepSeek-V4.1-Flash

```text
数据与接口设计
（1）实体设计。确定不少于 3 个实体（如内容、分类、用户、评论），设计字段、主键与关联关系；路径 A 建库建表并导出建表 SQL，路径 B 在 BAAS 中建表，路径 C 编写 JSON 文件并在文档中说明结构。
（2）接口设计。按表 2 设计不少于 5 个接口，必须包含列表、详情、搜索；后台增删改接口必须要求登录。
（3）统一响应格式。所有接口返回统一结构，便于前端统一处理：{ "code": 0, "message": "ok", "data": { ... } }；{ "code": 401, "message": "未登录", "data": null }。
（4）接口测试。使用 Apifox / Postman 逐个测试接口，保存请求与响应截图，作为报告与接口文档的依据。
```

