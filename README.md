# Devision — Global IoT Platform & Development Board Ecosystem

> 全球物联网平台与智能开发板生态官网 · 电影级暗色高端视觉 · 八国语言

Devision 是一个面向全球开发者的物联网平台与开发板品牌官网示例，包含品牌首页、下载中心与开发者控制台登录页。站点为纯静态实现，可直接部署在 GitHub Pages。

## ✨ 页面一览

| 页面 | 文件 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 品牌主视觉、全球数据统计、开发板系列、云端平台、开发者生态、CTA |
| 下载中心 | `downloads.html` | 开发工具 / 固件 / SDK / 烧录工具分类筛选，真实固件包卡片与更新日志表 |
| 登录页 | `login.html` | 仅支持 GitHub 身份登录，校验通过后展示 GitHub 头像与昵称 |

## 🎨 设计语言（参考虚幻 5 官网）

- 近黑底色 `#040609`，青蓝 `#29d8ff` / 蓝 `#4f8cff` / 紫 `#8b7cff` 渐变光晕
- 细网格背景、发丝边框、玻璃拟态卡片、超大粗体 display 标题、分区序号（01 / 02 / 03）
- 悬停上浮 + 顶部渐变线、发光按钮、滚动渐入与数字滚动计数
- 响应式布局：桌面 / 平板 / 手机自适应，移动端折叠菜单

## 🌐 八国语言

| 代码 | 语言 |
| --- | --- |
| `en` | English |
| `zh-CN` | 简体中文 |
| `ja` | 日本語 |
| `ko` | 한국어 |
| `de` | Deutsch |
| `fr` | Français |
| `es` | Español |
| `pt` | Português |

- 文案字典：`assets/i18n/dict.js`，加载与切换逻辑：`assets/js/i18n.js`
- 语言选择持久化到 `localStorage`（键 `devision_lang`），未手动选择时按浏览器语言探测
- 产品名、型号、版本号、SHA 不翻译

## 📁 目录结构

```
devision/
├── index.html              # 首页
├── downloads.html          # 下载中心
├── login.html              # GitHub 登录页
├── assets/
│   ├── css/
│   │   └── style.css       # 全局样式与设计系统
│   ├── i18n/
│   │   └── dict.js         # 八语言文案字典
│   └── js/
│       ├── i18n.js         # 语言探测 / 应用 / 切换器
│       ├── main.js         # 导航、动画、计数、筛选、固件兜底下载
│       └── login.js        # GitHub 登录校验逻辑
└── README.md
```

## 📦 固件包

下载中心的 5 个 mpython 掌控板固件包（`v2.1.0`）以 GitHub Release 资产方式托管，发布后按钮直链：

```
https://github.com/JoeyElren/devision/releases/download/v2.1.0/mpython-master-brand-v2.1.0.zip
https://github.com/JoeyElren/devision/releases/download/v2.1.0/mpython-master-instrument-v2.1.0.zip
https://github.com/JoeyElren/devision/releases/download/v2.1.0/mpython-master-linux-v2.1.0.zip
https://github.com/JoeyElren/devision/releases/download/v2.1.0/mpython-master-post-v2.1.0.zip
https://github.com/JoeyElren/devision/releases/download/v2.1.0/mpython-master-radar-v2.1.0.zip
```

> 在仓库 **Releases → Draft a new release** 中新建标签 `v2.1.0`，把对应 5 个 zip 拖入附件区即可，链接永久生效。

## 🚀 本地预览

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
3. 等待片刻后通过 `https://joeyelren.github.io/devision/` 访问。

## 🔐 登录方案说明

站点为纯静态页面，标准 GitHub OAuth 的 `code → token` 交换必须由后端完成，且设备码流程端点不返回 CORS 头，浏览器端会被跨域拦截。当前登录采用以下方案：

- 用户在 GitHub 生成只读（`read:user`）个人访问令牌（PAT）；
- 前端直连 `https://api.github.com/user` 校验令牌有效性（该域允许跨域）；
- 校验通过后，用户信息仅保存在浏览器 `sessionStorage`，会话关闭即清除，不经过任何自建服务器。

`assets/js/login.js` 中预留了 `OAUTH_BACKEND` 开关：将来接入后端 OAuth 服务后，将该常量指向后端地址即可切换为标准 OAuth，前端页面无需改动。

## 🛠 技术栈

- 原生 HTML / CSS / JavaScript，无构建依赖、无第三方框架
- 图标为内联 SVG，字体使用系统字体栈与等宽字体栈
