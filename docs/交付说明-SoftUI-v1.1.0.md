# Komari Soft UI 主题返修交付说明（v1.1.0）

日期：2026-12-18　｜　主题：`Komari Soft UI`（short `SoftUI`）　｜　版本：`1.1.0`
返修输入单：`hermes视频/komari-soft-revision-pack-2026-12-18.tar.gz`（sha256 `83cf1835548463335820caea06025a681ba56557c6522ad9861a9bdbb4a68a95`）

## 一、返修 6 条逐项落实

1. **更暖、浮雕感更强、无硬边框**：底色 `#EFE7DA`、卡片 `#F7F1E6`（亮面 `#FBF6ED`）、内凹 `#EDE2D2`；描边改为透明 `rgba(255,255,255,0)`；双向柔影升级为 `18px 18px 36px rgba(146,107,66,.30)` + `-12px -12px 28px rgba(255,255,255,.96)` + 浅贴地影；内凹阴影 `inset 6px 6px 12px` / `inset -5px -5px 12px`；深色态整套暖深棕令牌同步加强。
2. **环形仪表**：轨道加深为 `#E2D5C3`（深色 `#4E3D31`）；`RingGauge` 线宽改为 `size>=120 ? 13 : size>=96 ? 11.5 : 9.5`；彩弧圆头 + 同色柔光，中心数字加大加粗（大环 `2rem` / 小环 `1.22rem`，长值 `1.46rem` / `0.92rem`，两行可换行收口）；KPI 环 104px、节点小环 84px、详情 4 大环。
3. **压缩顶部与 KPI 高度**：移除原 5 格总览面板，改为单行浮雕胶囊条（当前时间 / 当前在线 / 流量概览 / 网络速率 + 齿轮设置），桌面高 38px、移动 36px（横向可滑不换行）；KPI 卡片改用紧凑内边距（`10px 12px 8px`），1600×900 实测高约 173px。
4. **节点卡片**：标题行价格/到期合并为小字（`PriceTags compact`），OS 行改为系统图标 + 弱化小字；三环居中放大（84px）并保持底部细进度条；底部总流量 / 配额 / 网络 / 运行时间改为虚线分隔 + 舒展行距（`9px` 垂直内边距、标签 `#594A3E`、数值 `0.82rem/680`）；离线卡片增强为 `grayscale(.72) saturate(.22)` + 降低透明；长节点名保留原生 `title`。
5. **内凹/凸起控件**：搜索框内凹阴影加深为 `--sf-shadow-in`；分段控件外槽加深、选中块改亮面渐变 + 浮起小柔影 + 暖棕橙粗字；圆角保持统一直角语言。
6. **芯片与状态色**：pastel 图标芯片加饱和（橙 `#FBDCC0` / 绿 `#D2EEDA` / 蓝 `#D9E8FC` / 紫 `#E8D9F7`），图标芯片统一内凹；在线绿显式覆盖 Radix 绿色阶（浅色 `--green-a3:#D2ECD9`、`--green-a11:#195F36`；深色 `#213B28` / `#B3EDC0`），状态胶囊与在线徽标更清楚；自有品牌 favicon / PWA icon 未变。

## 二、验收证据

- **与 reference 同屏对比**：`compare-reference-desktop.png`（2492×789，左 reference 2048×1152、右桌面 1600×900 实拍，同为 1200×675 等比列）；`compare-reference-mobile.png`（1590×958，左 reference、右移动 390×844@2x 实拍）。
- **独立截图**（`screenshots/`）：桌面浅/深色首页、表格浅/深色、详情浅/深色、404 浅/深色、移动首页浅色、移动卡片区浅色、移动详情浅色，共 11 张 + 2 张同屏对比。
- **对比度**：`docs/contrast-evidence-v1.1.0-20261218.json`，10 次全页 sweep（首页/表格/详情/404 浅深 + 移动首页/详情浅色）全部 **0 违规**，最差通过项 **4.82**（404 深色返回按钮），正文最低 5.08；探针 `scripts/contrast-probe-soft.js` 底色更新为 `#EFE7DA` / `#34271E`。
- **构建与测试**：`npx tsc -b` 0 错；`npm run build` 0；`npm run test:soft` 6 组通过；`scrollWidth == clientWidth`（1600/1440/390 视口均 0 溢出）。
- **线上部署**：`/data/apps/komari/data/theme/SoftUI/` 已同步 v1.1.0，`komari-komari-1` 重启后 `/api/public` theme=`SoftUI`，managed 8 键齐全（`brandTitle`/`appearanceDefault`/`defaultViewMode`/`mainContentWidth`/`showIpTagsInCard`/`showServerListInDetails`/`offlineServerPosition`/`customFooterHtml`）；站点 favicon / PWA icon 仍为自有品牌 icon。

## 三、产物与校验

- 主题包：`komari-theme-SoftUI-v1.1.0.zip`，3,572,799 B，sha256 `b4093ff6e06287134af14c9b6c447aa2cad40e116d2a778d0a8a1f684f25b364`（`komari-theme.json` + `preview.png` + `dist/`，525 项，无 `.map`）
- 截图包：`SoftUI-v1.1.0-screenshots-20261218.zip`，7,133,502 B，sha256 `b54fce301f63081cc0b6afa3888aa377bac17f64252a01ae397878dbd3641a59`（13 张截图 + 对比度证据 JSON，14 项）
- 预览图：`preview.png`（1440×900 实拍）、`preview.webp` / `public/assets/preview.webp`（720×450）
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`（tag / Release `v1.1.0`，源码与资产）
- ZIP 站：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.1.0.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.1.0-screenshots-20261218.zip`、本说明 `SoftUI-v1.1.0-delivery-20261218.md`

## 四、未覆盖 / 限制

- 线上 6/6 节点在线，未取得真实离线节点截图；离线样式仅代码与既有 class 验证。
- `/api/nodes` 不返回 `ipv4/ipv6` 字段，IP 徽标仅由 SSR 单测覆盖，线上截图未触发。
- 后台 managed 表单未逐项手工点选（v1.1.0 未改键集合与 schema，沿用 v1.0.0 验证结果）。
- 对比度与视觉检查基于 Chromium / CDP 截图与探针，不含 Firefox/Safari 真机截图。
- 低利用率（如 0.7%）彩弧按真实百分比绘制，不加最小假弧，仍会较短；已通过加粗轨道/彩弧与大号数字改善可读性。
- 容器回退：`configs.theme` 改回 `NekoVPS` 并重启 `komari-komari-1`，DB 备份保留于 `/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`。
