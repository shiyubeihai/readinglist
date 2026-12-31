# 81天阅读计划

本地优先的 81 天阅读计划与打卡工具。单页应用，数据存在浏览器的 localStorage 里，不上传服务器。

## 功能

- 81 天计划：从 2026-12-31 起算，共 12 个周段（前 11 周各 7 天，最后一周 4 天）。每周目标、主题、图书/任务清单由你自己填，不预设哪周读什么。
- 每日记录：+15/+30/+45/+60 分钟快捷打卡，或自定义分钟；可写一句笔记。
- 统计：81 天总体进度环、本周每日时长柱状图、连续阅读天数。
- 主页日历：公历 + 农历、二十四节气、节日与纪念日、月相；点击日期看当日详情。
- 主页背景：默认薄荷绿到浅灰蓝的渐变；可在设置里换一张 ≤500KB 的图片。
- 建议书单：14 本候选书，点一下才加入当前周，不会自动排程。
- 备份：导出/导入 JSON。
- 微信读书：保存 API Key，测试读取本周阅读时长（走微信读书官方 Agent Gateway）。

## 本地运行

需要 HTTP 服务（直接双击 `index.html` 也能看，但 PWA 安装与 Service Worker 需要 `http://localhost` 或 HTTPS）。

macOS 上可直接双击 `start.command`，会自动起本地服务并打开浏览器。

```bash
cd 81天阅读计划
uv run --no-project python -m http.server 8765
# 浏览器打开 http://localhost:8765
```

## 部署到手机

- Android：把文件夹推到 GitHub Pages（或其他静态托管），Chrome 打开后“安装应用”即可；也可用 Termux 本地起服务。
- iPhone：静态托管 + Safari“添加到主屏幕”；或用 Capacitor 打包。

## 微信读书接口

- 在 https://weread.qq.com/r/weread-skills 登录生成 API Key（`wrk-...`）。
- 网关：`POST https://i.weread.qq.com/api/agent/gateway`
- 头：`Authorization: Bearer <key>`，`Content-Type: application/json`
- 体：`{"api_name":"/readdata/detail","mode":"weekly","baseTime":0,"skill_version":"1.0.7"}`

注意：浏览器直接跨域请求可能被拦截。若“测试连接”报跨域错误，需要用 Capacitor 打包走原生 HTTP，或在中间加一层代理。API Key 只存在本机，请不要提交到公开仓库。

## 数据

所有数据保存在 `localStorage` 的 `read81_v1` 键下，首次打开会尝试从旧版 `tenweek_v1` 迁移。换设备前先“导出备份”。
