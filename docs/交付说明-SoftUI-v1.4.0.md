# Komari Soft UI 主题说明（v1.4.0）

## 配色规范

- 页面底：`#EFE7DA`　卡片：`#F7F1E6`　内凹控件：`#EDE2D2`　环轨：`#E2D5C3`
- 文字：主文字 `#2E241C`、次级 `#594A3E`、弱化 `#6A5C50`、占位 `#6A5C50`
- 晨光主渐变：金黄 `#FFC65C` → 珊瑚橘 `#FF8A5B` → 薰衣草 `#B9B3D9`（卡片边缘蜜桃-粉蓝渐变描边与暖色光晕，135°）
- 点缀：琥珀 `#F5B544` / 薄荷 `#BFE3DC` / 粉灰 `#E3CFC2` / 深青灰 `#356E82`
- 行动色：iOS 蓝 `#0A84FF` 用于按钮、链接与焦点；登录/404 按钮蓝渐变 `#0A64C8 → #0851A6`（白字 6.65:1），链接文字 `#0A5DB8`（深色 `#9AD0FF`，对卡片 5.71 / 9.70），开关深青灰 `#356E82`
- 在线状态绿：点 `#2F9E57` / 胶囊底 `#C8ECD5` / 文字 `#155A33`（6.46:1）
- 环形四色：CPU 金黄 `#FFC65C → #F5B544`、内存薄荷绿 `#BFE3DC → #6FBFAE`、磁盘薰衣草 `#B9B3D9 → #9E94CC`、总流量珊瑚 `#FFB69E → #FF8A5B`
- 阴影：双向浮雕柔影（左上白高光 `-12px -12px 28px rgba(255,255,255,.96)` + 右下暖棕影 `18px 18px 36px rgba(146,107,66,.30)`）；内凹 `inset 6px 6px 12px rgba(146,107,66,.24)` / `inset -5px -5px 12px rgba(255,255,255,.92)`
- 深色态：页面 `#1E1612`、卡片 `#2B2019` / `#34271E`、环轨 `#4E3D31`，四色环、渐变描边与行动色同步

## 功能与组件

- **顶栏与状态条**：品牌标题、在线状态胶囊、主题/语言/登录按钮；桌面单行 4 胶囊（当前时间 / 当前在线 / 流量概览 / 网络速率 + 齿轮设置），移动端 2×2 紧凑布局全部可见。
- **KPI 总览**：4 张环形卡（CPU 金黄 / 内存 薄荷绿 / 磁盘 薰衣草 / 总流量 珊瑚），环 104px，卡片高约 173px（1600×900）。
- **节点卡片**：价格/到期合并小字、弱化 OS 行、三环 84px + 细进度条、底部数据行虚线分隔 + 行距、配额类型本地化（`取最大(19.53 TB)`）、离线灰化去饱和 + 降影 + 最后上报时间、长名称 `title`。
- **表格视图**：内凹表头、圆角表格卡、行悬浮暖金高亮、在线/离线状态与最后上报时间。
- **详情页**：标题 + 8 位短 UUID 胶囊、4 个 128px 环形仪表、内凹信息网格、圆角服务器列表侧栏、软影图表卡片与胶囊控件。
- **搜索与视图**：内凹搜索框、凸起分段视图切换（网格/列表）。
- **404 / 加载页**：居中软质卡片；404 大号珊瑚粗体 + iOS 蓝胶囊返回按钮；加载卡片 28px 圆角软影 + 珊瑚色转圈。
- **动效**：环形弧与细进度条 0.65–0.7s 缓动；`prefers-reduced-motion` 关闭装饰过渡。

## 验收与环境

- **对比度**：`docs/contrast-evidence-v1.4.0-20261218.json`，10 次全页文本扫描（首页/表格/详情/404 浅色与深色 + 移动首页/详情）0 违规，最差通过项 5.03（首页占位文字；404 按钮 6.58）；合成离线卡片浅/深与离线表格行扫描 0 违规。
- **构建与测试**：`npx tsc -b` 0 错；`npm run build` 0；`npm run test:soft` 7 组通过；1600/1440/390 视口 `scrollWidth == clientWidth`，无横向溢出。
- **线上部署**：`/data/apps/komari/data/theme/SoftUI/` 为 v1.4.0，`/api/public` theme=`SoftUI`，managed 8 键齐全；站点 favicon / PWA icon 为自有品牌 icon。
- **环境**：Chromium / CDP 验证，支持浅色 / 深色 / system。

## 产物

- 主题包：`komari-theme-SoftUI-v1.4.0.zip`，3,464,258 B，sha256 `079fa7c26937a1b56351752642413e27564ceb11bca291bee332c2e5ed3805e8`（`komari-theme.json` + `preview.png` + `dist/`；525 条目 = 521 文件 + 4 目录项，无 `.map`）
- 截图包：`SoftUI-v1.4.0-screenshots-20261218.zip`，6,229,331 B，sha256 `5174e558a64683b0985274f26e2740b91b581142e34ed7414427e23a20c35fcd`（13 张截图 + 对比度证据 JSON，14 项）
- 预览图：`preview.png`（1440×900）、`preview.webp` / `public/assets/preview.webp`（720×450）
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`（tag / Release `v1.4.0`）
- ZIP 站：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.4.0.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.4.0-screenshots-20261218.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.4.0-delivery-20261218.md`

## 已知限制

- 线上 6/6 节点在线，未取得真实离线节点截图；离线样式以合成离线态扫描验证。
- `/api/nodes` 不返回 `ipv4/ipv6` 字段，IP 徽标由 SSR 单测覆盖。
- 后台 managed 表单未逐项手工点选（键集合与 schema 未变）。
- 低利用率（如 0.7%）彩弧按真实百分比绘制，不加最小假弧。
- 加载页沿用既有布局。
- 回退：`configs.theme` 改回 `NekoVPS` 并重启 `komari-komari-1`；DB 备份 `/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`。
