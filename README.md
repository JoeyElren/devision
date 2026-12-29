# Devision — Global IoT Platform & Development Board Ecosystem

> 全球物联网平台与智能开发板生态官网 · 高端暗色风格静态站点

Devision 是一个面向全球开发者的物联网平台与开发板品牌官网示例，包含品牌首页、下载中心与开发者控制台登录页。站点为纯静态实现，可直接部署在 GitHub Pages。

## ✨ 页面一览

| 页面 | 文件 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 品牌主视觉、全球数据统计、开发板系列、云端平台、开发者生态、CTA |
| 下载中心 | `downloads.html` | 开发工具 / 固件 / SDK / 烧录工具分类筛选，版本信息与更新日志表 |
| 登录页 | `login.html` | 仅支持 GitHub 身份登录，校验通过后展示 GitHub 头像与昵称 |

## 🎨 设计特点

- 暗色高端视觉：深空底色 + 青蓝紫渐变光晕 + 细网格背景 + 玻璃拟态卡片
- 响应式布局：桌面 / 平板 / 手机自适应，含移动端折叠菜单
- 滚动渐入动画、数字滚动计数、下载分类筛选等交互
- 共享设计系统：`assets/css/style.css` 统一管理色彩、字号、圆角与组件

## 📁 目录结构

```
devision/
├── index.html          # 首页
├── downloads.html      # 下载中心
├── login.html          # GitHub 登录页
├── assets/
│   ├── css/
│   │   └── style.css   # 全局样式与设计系统
│   └── js/
│       ├── main.js     # 导航、动画、计数、筛选等通用行为
│       └── login.js    # GitHub 登录校验逻辑
└── README.md
```

## 🚀 本地预览

直接用浏览器打开 `index.html` 即可；或在目录下起一个静态服务：

```bash
# Python
python3 -m http.server 8080

# 或 Node
npx serve .
```

访问 http://localhost:8080

## 🌐 部署到 GitHub Pages

1. 将本仓库推送到 GitHub（公开仓库）。
2. 仓库 **Settings → Pages**，Source 选择 `main` 分支、根目录 `/`，保存。
3. 等待片刻后通过 `https://<用户名>.github.io/devision/` 访问。

## 🔐 登录方案说明

站点为纯静态页面，标准 GitHub OAuth 的 `code → token` 交换必须由后端完成，且设备码流程端点不返回 CORS 头，浏览器端会被跨域拦截。当前登录采用以下方案：

- 用户在 GitHub 生成只读（`read:user`）个人访问令牌（PAT）；
- 前端直连 `https://api.github.com/user` 校验令牌有效性（该域允许跨域）；
- 校验通过后，用户信息仅保存在浏览器 `sessionStorage`，会话关闭即清除，不经过任何自建服务器。

`assets/js/login.js` 中预留了 `OAUTH_BACKEND` 开关：将来接入后端 OAuth 服务后，将该常量指向后端地址即可切换为标准 OAuth，前端页面无需改动。

## 🛠 技术栈

- 原生 HTML / CSS / JavaScript，无构建依赖、无第三方框架
- 图标为内联 SVG，字体使用系统字体栈与等宽字体栈
