# Komari Soft UI 主题返修交付说明（v1.2.0 · 晨光奶油配色）

日期：2026-12-18　｜　主题：`Komari Soft UI`（short `SoftUI`）　｜　版本：`1.2.0`
返修输入单（新版）：`hermes视频/komari-soft-revision-pack-2026-12-18.tar.gz`，sha256 `097cad5958476c2a9a80b7fad09746f0149e0f96a6e9c6001e7b26a2089a0e73`（在 v1.1.0 的 6 条返修单基础上追加「配色补充（Chan 2026-12-18 选定，源 X @raufan 晨光奶油系）」）

## 一、新版配色补充落实（v1.2.0）

- **暖奶油/象牙白基底**：页面底色保持第 1 条返修要求的 `#EFE7DA` 加深暖奶油，卡片 `#F7F1E6`；补充的象牙白 `#F6F1E7` 用作高光/页面柔光中心（`--sf-ivory`）与卡片亮面 `#FBF6EE`，整体更暖更柔而不冲淡卡底层次。
- **主渐变金黄 → 珊瑚橘 → 薰衣草**：转译为卡片边缘淡淡的蜜桃-粉蓝渐变描边 + 同色光晕（`--sf-card-edge` / `--sf-card-halo`，135°：金 `#FFC65C` → 珊瑚 `#FF8A5B` → 粉灰 `#E3CFC2` → 薰衣草 `#B9B3D9` → 薄荷 `#BFE3DC`，浅色描边 1px、透明度 0.86；深色 0.68），并用于页面背景柔光（左上金、右下珊瑚、右上薰衣草 + 象牙白中心），取代此前偏橘的单色氛围。
- **四色环形仪表**：`RingGauge` 由旧 orange/green/purple/blue 语义重命名为 `gold / mint / lavender / coral`，首页 KPI、节点小环、详情四大环统一为 CPU 金黄（`#FFC65C → #F5B544`）、内存薄荷绿（`#BFE3DC → #6FBFAE`）、磁盘薰衣草（`#B9B3D9 → #9E94CC`）、流量珊瑚（`#FFB69E → #FF8A5B`）；图标芯片同步为琥珀/薄荷/薰衣草/珊瑚 pastel 色（文字对比 5.47–6.59:1），节点进度条与用量条按同色映射（normal 薄荷 / warn 琥珀 / high 珊瑚）。
- **行动色 iOS 蓝 #0A84FF 只用于按钮/链接**：登录按钮与 404 返回按钮改为 iOS 蓝渐变（实测白字 6.65:1，`#0A64C8 → #0851A6`）；链接/服务器列表项文字用下沉蓝 `#0A5DB8`（深色 `#9AD0FF`，对卡片 5.71:1 / 9.70:1）；焦点环用 `#0A84FF`；Radix accent 色阶改为 iOS 蓝阶梯。除此以外环形、芯片、状态点、选中态、开关（深青灰 `#356E82`）、表格悬浮（暖金）均不使用行动蓝。
- **粉彩点缀**：琥珀 `#F5B544`、薄荷 `#BFE3DC`、粉灰 `#E3CFC2`、深青灰 `#356E82` 分别用于时间点/数据点/开关/卡片边缘与背景柔光。
- **状态绿更明确**：浅色在线绿提升为 `#2F9E57`、胶囊底 `#C8ECD5`、文字 `#155A33`（6.46:1），与内存薄荷芯片区分更清楚；深色沿用 `#7FD492` / `#B3EDC0` / `#213B28`。
- **深色态**：整套暖深棕令牌与四色环、渐变描边、行动蓝同步（页面 `#1E1612`、卡片 `#2B2019` / `#34271E`、环轨 `#4E3D31`）。

## 二、v1.1.0 原有 6 条返修与质检修复（保留）

1. 暖奶油底 `#EFE7DA` / 卡片 `#F7F1E6` / 内凹 `#EDE2D2`，透明硬描边，强双向浮雕柔影，深色暖棕令牌同步。
2. 环形轨道 `#E2D5C3`，线宽 13/11.5/9.5，圆头彩弧 + 柔光，中心数字 2rem / 1.22rem；KPI 104px、节点 84px、详情 128px。
3. 顶部 4 个状态胶囊（桌面单行 38px；移动 2×2 紧凑块约 101px 全部可见）+ KPI 卡降高至约 173px。
4. 节点卡价格/到期合并小字（保留 <=7 天红 / <=15 天橙告警）、OS 行弱化、三环居中放大、底部数据虚线分隔 + 舒展行距、配额类型本地化（`取最大(19.53 TB)`）、离线灰化去饱和 + 降影（不降整卡透明度）。
5. 内凹搜索框、凸起分段控件（深色选中指示块为深棕渐变 `linear-gradient(145deg,#4a382c,#3a2b21)`，实测对比 8.7:1）。
6. 在线绿明确、离线去饱和；自有品牌 favicon / PWA icon 保持。

对比度探针 `scripts/contrast-probe-soft.js` 支持 linear-gradient 均值合成、Radix 分段控件选中指示块兄弟层、placeholder 扫描。

## 三、验收证据

- **与 reference 同屏对比**：`compare-reference-desktop.png`（2492×789，左 reference 2048×1152、右桌面 1600×900 实拍，同为 1200×675 等比例）；`compare-reference-mobile.png`（1590×958，左 reference、右移动 390×844 实拍，合成图按 390×844 展示，源抓拍为 780×1688 DPR2）。
- **独立截图**（`screenshots/`）：桌面浅/深色首页、表格浅/深色、详情浅/深色、404 浅/深色、移动首页浅色、移动卡片区浅色、移动详情浅色，共 11 张 + 2 张同屏对比。
- **对比度**：`docs/contrast-evidence-v1.2.0-20261218.json`，10 次全页 sweep（首页/表格/详情/404 浅深 + 移动首页/详情浅色）全部 **0 违规**，最差通过项 **5.03**（首页 `::placeholder`）；404 按钮/大字 6.58；合成离线卡片浅/深与离线表格行额外扫描 0 违规。
- **构建与测试**：`npx tsc -b` 0 错；`npm run build` 0；`npm run test:soft` 7 组通过；`scrollWidth == clientWidth`（1600/1440/390 视口均 0 溢出）。
- **线上部署**：`/data/apps/komari/data/theme/SoftUI/` 已同步 v1.2.0，`komari-komari-1` 重启后 `/api/public` theme=`SoftUI`，managed 8 键齐全（`brandTitle`/`appearanceDefault`/`defaultViewMode`/`mainContentWidth`/`showIpTagsInCard`/`showServerListInDetails`/`offlineServerPosition`/`customFooterHtml`）；站点 favicon / PWA icon 仍为自有品牌 icon。

## 四、产物与校验

- 主题包：`komari-theme-SoftUI-v1.2.0.zip`，3,589,332 B，sha256 `dcf8f324b49bcc342a35b5f6a57e4523570908c7d8938eccab200937805ec8f9`（`komari-theme.json` + `preview.png` + `dist/`；525 条目 = 521 文件 + 4 目录项，无 `.map`）
- 截图包：`SoftUI-v1.2.0-screenshots-20261218.zip`，7,534,589 B，sha256 `b3b66db37046fe06b30a9fba94863a5c12574d9c4fb93fbcb5f656acb6939e21`（13 张截图 + 对比度证据 JSON，14 项）
- 预览图：`preview.png`（1440×900 实拍）、`preview.webp` / `public/assets/preview.webp`（720×450）
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`（tag / Release `v1.2.0`，源码与资产；v1.1.0 Release 保留）
- ZIP 站：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.2.0.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.2.0-screenshots-20261218.zip`、本说明 `SoftUI-v1.2.0-delivery-20261218.md`

## 五、未覆盖 / 限制

- 线上 6/6 节点在线，未取得真实离线节点截图；离线样式用合成离线态 sweep 验证（0 违规）。
- `/api/nodes` 不返回 `ipv4/ipv6` 字段，IP 徽标仅由 SSR 单测覆盖，线上截图未触发。
- 后台 managed 表单本轮未逐项手工点选（v1.2.0 未改键集合与 schema，沿用 v1.0.0 验证结果）。
- 对比度与视觉检查基于 Chromium / CDP 截图与探针，不含 Firefox/Safari 真机截图。
- 低利用率（如 0.7%）彩弧按真实百分比绘制，不加最小假弧，仍会较短；已通过加粗轨道/彩弧与大号数字改善可读性。
- 加载页样式沿用 v1.0.0（配色令牌同步更新），本轮 6+配色返修未重拍加载页截图。
- 容器回退：`configs.theme` 改回 `NekoVPS` 并重启 `komari-komari-1`，DB 备份保留于 `/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`。
