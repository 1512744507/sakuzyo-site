# sakuzyo（削除）介绍站

一个介绍日本同人音乐制作人 **sakuzyo（削除 / 吉田光贵）** 的多页静态网站，
涵盖人物简介、16 首主要街机游戏音乐作品、个人专辑年表、生涯时间线与曲绘画廊。

纯 HTML + CSS + 原生 JavaScript，**零依赖、无构建步骤**。

## 在线地址

**https://1512744507.github.io/sakuzyo-site/**

（由本仓库的 `main` 分支经 GitHub Pages 直接发布；仓库地址
https://github.com/1512744507/sakuzyo-site ）

## 页面结构（7 个页面）

| 文件 | 页面 | 内容 |
| --- | --- | --- |
| `index.html` | 首页 | Hero 概览、人物速览、六首精选作品、街机版图 |
| `biography.html` | 人物简介 | 基本资料、四阶段生平、音乐风格解析、BMS 成就表 |
| `songs.html` | 主要作品 | **16 首街机作品**：时长 / 首发时间 / 收录专辑 / 曲绘 / B 站链接，支持按游戏筛选 |
| `albums.html` | 专辑年表 | 按年代分段的个人专辑与单曲清单 |
| `timeline.html` | 生涯时间线 | 2007–2026 逐年里程碑 |
| `gallery.html` | 曲绘画廊 | 专辑封面与街机曲绘图片墙 |
| `references.html` | 参考资料 | 资料来源、图片版权说明、GitHub Pages 发布流程 |

```
sakuzyo/
├── index.html
├── biography.html
├── songs.html
├── albums.html
├── timeline.html
├── gallery.html
├── references.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/            # 20 张封面 / 曲绘，全部本地存放
└── README.md
```

## 特性

- 响应式布局，适配移动端 / 平板 / 桌面
- 浅色 / 深色双主题，记忆用户偏好并跟随系统设置
- 滚动入场动画、数字滚动、导航高亮（scroll spy）
- 作品页支持按街机平台筛选（Cytus / Arcaea / maimai / 太鼓 / CHUNITHM / Phigros）
- 无障碍支持：跳转链接、键盘导航、`aria` 语义、焦点可见
- 尊重 `prefers-reduced-motion` 动效偏好
- **全部站内链接与资源使用相对路径**，部署到 GitHub Pages 子路径下依然正常

## 本地预览

推荐用任意静态服务器启动（站点本身全部使用相对路径，无需任何配置）：

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

然后访问 `http://localhost:8000`。

> 提交作业请使用 GitHub Pages 提供的 `https://` 地址访问；
> 站内不存在本地磁盘协议链接，也不含任何本机绝对路径。

## GitHub Pages 发布

本站已按下面步骤发布完成，可直接对照操作复现：

1. 新建仓库并推送：

   ```bash
   git init -b main
   git add .
   git commit -m "feat: sakuzyo 介绍站"
   git remote add origin git@github.com:1512744507/sakuzyo-site.git
   git push -u origin main
   ```

2. 仓库 **Settings → Pages** → Source 选择 **Deploy from a branch**，
   分支 `main`、目录 `/ (root)` → Save。
3. 等待构建完成，访问 **https://1512744507.github.io/sakuzyo-site/**。

> 推送使用 SSH 公钥认证。本机密钥位于
> `C:\Users\lingyue\.ssh\id_ed25519_github`，
> 对应的 `~/.ssh/config` 已写入对应主机条目：
>
> ```
> Host github.com
>     HostName github.com
>     User git
>     IdentityFile C:/Users/lingyue/.ssh/id_ed25519_github
>     IdentitiesOnly yes
> ```
>
> 私钥只保存在本机，GitHub 账号上只登记了公钥。

## 资料来源与版权

站内数据（时长、发行日、街机收录、BV 号）来自 MusicBrainz、Apple Music/iTunes、
萌娘百科、百度百科、VGMdb 与 Bilibili 公开搜索接口的交叉核对。

音乐作品与封面 / 曲绘图片的著作权归原作者、画师及发行方所有，本仓库仅作介绍性引用，
不用于商业用途。本站为课程作业性质的**非官方**站点，与 sakuzyo 本人、
DIVERSE SYSTEM 及各游戏厂商无隶属关系。

## 致谢

- sakuzyo / 削除 —— 本站的介绍对象与全部作品的著作权人
- 各位封面画师与街机游戏的美术团队
- 萌娘百科音乐游戏编辑组
