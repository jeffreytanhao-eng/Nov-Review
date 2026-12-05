# Openspace 整体技术架构演示

深色、可交互的架构演示页。用于向内外部展示 Openspace 产品、数据中台、外部编目与自有采集的关系。

路径：`/workspace/openspace-architecture-demo`

## 打开方式

在项目目录启动本地静态服务后，用浏览器打开：

```bash
cd /workspace/openspace-architecture-demo
python3 -m http.server 4173
```

浏览器访问：<http://127.0.0.1:4173/>

也可以直接用浏览器打开 `index.html`。缩放与拖拽不依赖后端；推荐用本地服务，避免个别浏览器对本地文件的限制。

## 交互

- 滚轮：以光标为中心放大 / 缩小
- 左键拖拽：平移画布（点击卡片链接时不会开始拖拽）
- 右下角「复位视图」，或双击空白处、按 `0` 复位
- `+` / `-` 键也可缩放

已完成、开发中且带地址的卡片，以及外部数据源网页卡片，点击后在新标签页打开。其它部门应用、AOE 数据采集、规划中的信采补源不可跳转。

## 外部链接核对（2026-12-03）

| 卡片 | 使用的地址 | 说明 |
| --- | --- | --- |
| Watcher | https://openspace-satellite-watcher.vercel.app/ | 已完成站点 |
| Safety | https://openspace-safety.com/ | 已完成站点 |
| Toolkits | http://39.106.193.166/situation | 开发中，内网演示 |
| Openspace OS | https://github.com/Openspace-ea/OpenspaceOS-core | 开发中仓库 |
| SpaceTrack | https://www.space-track.org | HTTP 200 |
| GCAT | https://planet4589.org/space/gcat/ | HTTP 200 |
| Launch Library | https://thespacedevs.com/llapi/ | `https://launchlibrary.net` 会 301 到 The Space Devs 首页；Launch Library 2 的正式介绍页为该地址，HTTP 200 |

AOE 数据采集按需求做成已完成，但暂无线上地址，故不可点击。
