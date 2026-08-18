# AI Coding 项目指南 H5

这是微信小程序内容对应的独立 H5 版本，使用原生 HTML、CSS 和 JavaScript，不需要安装前端框架。

## 在线访问

GitHub Pages：<https://shui234.github.io/ai-coding-guide-h5/>

## 打开方式

直接双击 `h5/index.html` 即可打开。也可以在项目根目录运行静态服务器：

```bash
python -m http.server 4173 --directory h5
```

然后访问 `http://127.0.0.1:4173/`。

## 已包含功能

- 响应式首页，桌面端侧栏与手机端底部导航
- 100 个项目的搜索、筛选、排序、收藏与详情
- 20 套教程的分类、搜索、学完状态与步骤提示词
- 工具选型器、20 条提示词、14 个工具详情
- 5 题阶段测试和个性化项目推荐
- 收藏、学完、复制次数和测试结果的浏览器本地保存
- 我的进度页面

## 同步小程序数据

项目、教程、提示词或工具数据更新后，在项目根目录运行：

```bash
node scripts/build-h5-data.js
node scripts/validate-h5.js
```

构建脚本会读取原有 `data/*.js`，重新生成 `h5/data/content.js`。

## 部署

当前目录是完整的静态网站和独立 Git 仓库，可以直接发布到 GitHub Pages，也可以部署到 Vercel、Netlify、Cloudflare Pages 或普通静态服务器。入口文件为 `index.html`。

## 已知限制

- H5 与微信小程序使用不同的本地存储环境，收藏和学习进度不会自动互通。
- 当前没有登录、云同步、支付、在线 AI 调用或后台 CMS。
- 浏览器隐私模式或清理站点数据后，本地进度可能被删除。
