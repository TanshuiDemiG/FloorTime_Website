# FloorTime_Website 部署与使用指南

本项目用于 FloorTime 官网展示与下载。包含前端（RE_TopDeck）与后端（简单静态资源服务，端口 3001）。已适配 GitHub Pages 子路径与本地 file:// 离线打开（Vite base: './' + 生产环境 HashRouter）。

## 一、环境要求
- 操作系统：Windows（推荐），macOS/Linux 也可用于前端构建与预览
- Node.js：建议安装 LTS 版本（v18+），包含 npm
- 浏览器：Chrome/Edge/Firefox 等现代浏览器
- （Windows）建议将 PowerShell 执行策略设置为允许本地脚本：
  - 临时：在执行时使用 `-ExecutionPolicy Bypass`
  - 或永久：以管理员权限执行 `Set-ExecutionPolicy RemoteSigned`

## 二、目录结构（简要）
- RE_TopDeck：前端项目（Vite）
  - public/api：静态 JSON（构建前由脚本自动生成）
  - public/files：资源目录（从 RESOURCE 自动复制）
  - scripts/generate_static.cjs：生成静态资源与 API
  - server：开发联调用的简易后端（端口 3001）
- RESOURCE：原始资源库（图片与文档）
- start-website.ps1：一键启动脚本（开发/生产预览）

## 三、依赖安装
首次或更新依赖时：
1) 前端依赖（RE_TopDeck）
```
cd RE_TopDeck
npm install
```
2) 后端依赖（RE_TopDeck/server）
```
cd RE_TopDeck/server
npm install
```

## 四、一键启动脚本（推荐）
位于项目根目录：`start-website.ps1`

- 开发模式（默认）：
```
powershell -ExecutionPolicy Bypass -File .\start-website.ps1 -Mode dev
```
行为：
- 自动安装前后端依赖
- 自动生成静态资源（public/api 与 public/files）
- 启动后端服务：http://localhost:3001/
- 启动前端开发服务：http://localhost:5173/
- 自动打开浏览器访问：http://localhost:5173/

- 生产预览模式：
```
powershell -ExecutionPolicy Bypass -File .\start-website.ps1 -Mode preview
```
行为：
- 执行 `npm run build` 生成 dist
- 启动生产预览服务：http://localhost:4173/
- 自动打开浏览器访问：http://localhost:4173/

- 跳过后端（仅前端开发预览）：
```
powershell -ExecutionPolicy Bypass -File .\start-website.ps1 -Mode dev -SkipBackend
```

## 五、手动启动（备用）
- 开发模式：
```
cd RE_TopDeck
npm install
npm run generate:static
npm run dev
```
（如需后端）
```
cd RE_TopDeck/server
npm install
npm start
```

- 生产构建与预览：
```
cd RE_TopDeck
npm run build
npm run preview
```
预览地址：http://localhost:4173/

## 六、离线启动
- 直接离线打开：在构建后将 `RE_TopDeck/dist` 整个文件夹拷贝到设备，使用浏览器打开 `dist/index.html`（支持 file://）。
- 移动端：若浏览器限制本地文件访问，可使用简易本地 HTTP 服务器（Android 可用 Termux/静态服 务器 App，iOS 可用本地服务器 App），将 dist 作为站点根目录。

## 线上访问地址示例
- 使用 gh-pages（GitHub Actions）发布后，项目页访问地址：
  - https://TanshuiDemiG.github.io/Website-FloorTime/
- 若你启用自定义域名（CNAME），则以你的域名为准；否则上述地址即为默认访问路径。

## 七、在线部署（GitHub Pages）
两种推荐方案，任选其一：
- 方案 A：docs 目录
  1) 执行构建：`cd RE_TopDeck && npm run build`
  2) 将 `RE_TopDeck/dist` 内容复制到仓库根的 `docs/` 目录
  3) 在 GitHub 仓库 Settings -> Pages 中，将 Source 设置为 `Deploy from a branch`，并选择 `main` 分支的 `/docs` 目录

- 方案 B：gh-pages 分支 + Actions（自动化）
  - 已为你创建 GitHub Actions 工作流文件：`.github/workflows/deploy.yml`，会在推送到 `main` 时自动构建并部署到 GitHub Pages。
  - 在 GitHub 仓库 Settings -> Pages -> Build and deployment 中，将 Source 设置为 `GitHub Actions`（若尚未设置）。
  - 触发方式：
    - 直接 `git push` 到 `main` 分支，或在 Actions 页面使用 `Run workflow`（支持手动触发）。
  - 部署结果：在 Actions 日志中查看 `Deploy to GitHub Pages` 步骤的输出，其中会显示 `page_url`（站点访问地址）。

注意：本项目已设置 `vite.config.js` 的 `base: './'` 且生产环境使用 `HashRouter`，适配任何子路径，无需额外修改路径。

## 八、常见问题
- 无法运行脚本：请确认以 PowerShell 运行并使用 `-ExecutionPolicy Bypass` 或已设置 `RemoteSigned`
- 端口占用：如 5173/4173/3001 被占用，请关闭占用程序或修改启动端口
- 资源不显示：请确认已执行 `npm run generate:static`（构建时 `prebuild` 会自动生成）

如需我为你配置 GitHub Actions 自动部署或进一步优化启动脚本，请告知你的偏好（docs 或 gh-pages）。

