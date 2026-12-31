# 十周阅读计划 v0.1

一个本地优先的阅读计划与打卡工具。单页应用，数据存在浏览器的 localStorage 里，不上传服务器。

## 功能

- 十周计划：每周目标、可选主题、图书/任务清单，全部由你自己填，不预设哪周读什么。
- 每日记录：+15/+30/+45/+60 分钟快捷打卡，或自定义分钟；可写一句笔记。
- 统计：本周进度环、每日时长柱状图、连续阅读天数。
- 建议书单：14 本候选书，点一下才加入当前周，不会自动排程。
- 备份：导出/导入 JSON。
- 微信读书：保存 API Key，测试读取本周阅读时长（走微信读书官方 Agent Gateway）。

## 本地运行

需要 HTTP 服务（直接双击 `index.html` 也能看，但 PWA 安装与 Service Worker 需要 `http://localhost` 或 HTTPS）。

macOS 上可直接双击 `start.command`，会自动起本地服务并打开浏览器。

```bash
cd 十周阅读计划
uv run --no-project python -m http.server 8765
# 浏览器打开 http://localhost:8765
```

## 部署到手机

- Android：Termux 里起本地服务器，浏览器打开后“添加到主屏幕”；或用 Capacitor 打包成 APK。
- iPhone：把整个文件夹上传到 Cloudflare Pages / GitHub Pages 等静态托管，Safari 打开后“添加到主屏幕”。若坚持纯本地，可用 Capacitor 打包后用 Xcode 安装。

## 微信读书接口

- 在 https://weread.qq.com/r/weread-skills 登录生成 API Key（`wrk-...`）。
- 网关：`POST https://i.weread.qq.com/api/agent/gateway`
- 头：`Authorization: Bearer <key>`，`Content-Type: application/json`
- 体：`{"api_name":"/readdata/detail","mode":"weekly","baseTime":0,"skill_version":"1.0.7"}`

注意：浏览器直接跨域请求可能被拦截。若“测试连接”报跨域错误，需要用 Capacitor 打包走原生 HTTP，或在中间加一层代理。API Key 只存在本机，请不要提交到公开仓库。

## 数据

所有数据保存在 `localStorage` 的 `tenweek_v1` 键下。换设备前先“导出备份”。
