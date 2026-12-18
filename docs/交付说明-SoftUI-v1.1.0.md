# Komari Soft UI 主题返修交付说明（v1.1.0）

日期：2026-12-18　｜　主题：`Komari Soft UI`（short `SoftUI`）　｜　版本：`1.1.0`
返修输入单：`hermes视频/komari-soft-revision-pack-2026-12-18.tar.gz`（sha256 `83cf1835548463335820caea06025a681ba56557c6522ad9861a9bdbb4a68a95`）

## 一、返修 6 条逐项落实

1. **更暖、浮雕感更强、无硬边框**：底色 `#EFE7DA`、卡片 `#F7F1E6`（亮面 `#FBF6ED`）、内凹 `#EDE2D2`；描边改为透明；双向柔影升级为 `18px 18px 36px rgba(146,107,66,.30)` + `-12px -12px 28px rgba(255,255,255,.96)` + 浅贴地影；内凹阴影 `inset 6px 6px 12px` / `inset -5px -5px 12px`；深色态整套暖深棕令牌同步。
2. **环形仪表**：轨道加深为 `#E2D5C3`（深色 `#4E3D31`）；`RingGauge` 线宽 `size>=120 ? 13 : size>=96 ? 11.5 : 9.5`；圆头彩弧 + 同色柔光；中心数字放大（大环 `2rem` / 小环 `1.22rem`，长值 `1.46rem` / `0.92rem`，两行可换行收口）；KPI 环 104px、节点小环 84px、详情 4 大环。
3. **压缩顶部与 KPI 高度**：移除原 5 格总览面板，桌面改单行浮雕胶囊条（当前时间 / 当前在线 / 流量概览 / 网络速率 + 齿轮设置，高 38px）；390px 移动端改为 2×2 紧凑小块（高约 101px，四项全部在视口内，无横向滚动/裁断）；KPI 卡紧凑内边距（`10px 12px 8px`），1600×900 实测高约 173px。
4. **节点卡片**：标题行价格/到期合并为小字（`PriceTags compact`，<=7 天红 / <=15 天橙告警色保留）；OS 行系统图标 + 弱化小字；三环居中放大（84px）+ 底部细进度条；底部总流量 / 配额 / 网络 / 运行时间虚线分隔 + 9px 垂直内边距（标签 `#594A3E`、数值 `0.82rem/680`）；配额标签本地化（如 `取最大(19.53 TB)`）；离线卡片灰化去饱和 + 降影（不再对整卡降透明度）；长节点名原生 `title`。
5. **内凹/凸起控件**：搜索框内凹阴影加深为 `--sf-shadow-in`；分段控件外槽加深、选中块浮起小柔影 + 暖棕橙粗字；深色态选中指示块使用深棕渐变 `linear-gradient(145deg,#4a382c,#3a2b21)`（并保留浅色亮面渐变）。
6. **芯片与状态色**：pastel 图标芯片加饱和（橙 `#FBDCC0` / 绿 `#D2EEDA` / 蓝 `#D9E8FC` / 紫 `#E8D9F7`）并统一内凹；在线绿显式覆盖 Radix 绿色阶（浅色 `--green-a3:#D2ECD9`、`--green-a11:#195F36`；深色 `#213B28` / `#B3EDC0`）；自有品牌 favicon / PWA icon 未变。

## 二、首轮质检发现与修复（v1.1.0 内完成）

- **深色分段控件对比度（blocking）**：选中指示块原硬编码亮色渐变，深色下选中文字对比度仅 1.56–1.93:1 → 增加 `.dark` 覆盖为深棕渐变；线上实测选中文字 `rgb(255,192,147)` 对深色指示块 7.69:1（首页/表格/详情及图表 S/M/L 全部生效）。
- **对比度探针假阴性（bug）**：原探针只看 `backgroundColor`，漏掉渐变指示块与 `::placeholder` → 探针新增简单 `linear-gradient` 求均值合成、Radix 分段控件选中指示块兄弟层叠加、placeholder 扫描；10 次 sweep 重跑 0 违规，最低通过项 5.03（首页搜索占位文字），404 深色返回按钮 5.27。
- **离线态对比度（bug）**：移除整卡/整行 `opacity`，改为 `filter: grayscale(.86) saturate(.16)` + 降影/表格行浅灰底；合成离线卡片（浅/深）与离线表格行额外 sweep 0 违规。
- **移动端状态条（risk）**：由横向隐藏滚动改为 2×2 紧凑小块，四项标签与完整数值全部在 390px 视口内（`scrollWidth == clientWidth`，无裁断）。
- **紧凑价格/配额/qol**：compact 到期保留红/橙告警色；配额类型走 i18n 标签（`取最大(19.53 TB)` 等）；`--sf-placeholder` 提深至 `#6A5C50`（对 `#EDE2D2` 5.03:1）；`test:soft` 增加 compact PriceTags 断言（7 组）。
- **文档/验收口径（nit）**：修正「等比例」错字、移除不准确的「正文最低 5.08」表述、注明对比合成图右侧按 390×844 展示（源抓拍 780×1688 / 2x）、主题包条目数写实为 521 文件 + 4 目录项。

## 三、验收证据

- **与 reference 同屏对比**：`compare-reference-desktop.png`（2492×789，左 reference 2048×1152、右桌面 1600×900 实拍，同为 1200×675 等比例）；`compare-reference-mobile.png`（1590×958，左 reference、右移动 390×844 实拍，合成图按 390×844 展示，源抓拍为 780×1688 DPR2）。
- **独立截图**（`screenshots/`）：桌面浅/深色首页、表格浅/深色、详情浅/深色、404 浅/深色、移动首页浅色、移动卡片区浅色、移动详情浅色，共 11 张 + 2 张同屏对比。
- **对比度**：`docs/contrast-evidence-v1.1.0-20261218.json`，10 次全页 sweep（首页/表格/详情/404 浅深 + 移动首页/详情浅色）全部 **0 违规**，最差通过项 **5.03**（首页 `::placeholder`；交互按钮最低为 404 深色返回按钮 5.27，深色分段选中文字 7.69）；探针 `scripts/contrast-probe-soft.js` 底色 `#EFE7DA` / `#34271E`。
- **构建与测试**：`npx tsc -b` 0 错；`npm run build` 0；`npm run test:soft` **7 组通过**；`scrollWidth == clientWidth`（1600/1440/390 视口均 0 溢出）。
- **线上部署**：`/data/apps/komari/data/theme/SoftUI/` 已同步 v1.1.0，`komari-komari-1` 重启后 `/api/public` theme=`SoftUI`，managed 8 键齐全（`brandTitle`/`appearanceDefault`/`defaultViewMode`/`mainContentWidth`/`showIpTagsInCard`/`showServerListInDetails`/`offlineServerPosition`/`customFooterHtml`）；站点 favicon / PWA icon 仍为自有品牌 icon。

## 四、产物与校验

- 主题包：`komari-theme-SoftUI-v1.1.0.zip`，3,573,752 B，sha256 `7968c4365b911ea8dcf6f7ce20e7080f6b24ade7d7d309f634433b6f2ef3a3a1`（`komari-theme.json` + `preview.png` + `dist/`；525 条目 = 521 文件 + 4 目录项，无 `.map`）
- 截图包：`SoftUI-v1.1.0-screenshots-20261218.zip`，7,172,304 B，sha256 `1ba45a536c0a6daec06e2b6dd58817fff7c97068c789c8e148db35a34fb1581c`（13 张截图 + 对比度证据 JSON，14 项）
- 预览图：`preview.png`（1440×900 实拍）、`preview.webp` / `public/assets/preview.webp`（720×450）
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`（tag / Release `v1.1.0`，源码与资产）
- ZIP 站：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.1.0.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.1.0-screenshots-20261218.zip`、本说明 `SoftUI-v1.1.0-delivery-20261218.md`

## 五、未覆盖 / 限制

- 线上 6/6 节点在线，未取得真实离线节点截图；离线样式用合成离线态 sweep 验证（0 违规）。
- `/api/nodes` 不返回 `ipv4/ipv6` 字段，IP 徽标仅由 SSR 单测覆盖，线上截图未触发。
- 后台 managed 表单本轮未逐项手工点选（v1.1.0 未改键集合与 schema，沿用 v1.0.0 验证结果）。
- 对比度与视觉检查基于 Chromium / CDP 截图与探针，不含 Firefox/Safari 真机截图。
- 低利用率（如 0.7%）彩弧按真实百分比绘制，不加最小假弧，仍会较短；已通过加粗轨道/彩弧与大号数字改善可读性。
- 加载页样式沿用 v1.0.0，本轮 6 条返修未涉及，未重拍加载页截图。
- 容器回退：`configs.theme` 改回 `NekoVPS` 并重启 `komari-komari-1`，DB 备份保留于 `/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`。
