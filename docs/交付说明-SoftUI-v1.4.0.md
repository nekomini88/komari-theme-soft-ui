# Komari Soft UI 交付说明（v1.4.0 · 统一定版配色，去除象牙白）

日期：2026-12-18　｜　主题：`Komari Soft UI`（short `SoftUI`）　｜　版本：`1.4.0`
返修输入单（定版）：`hermes视频/komari-soft-revision-pack-2026-12-18.tar.gz`，sha256 `82fc6b26fb5d9a6b1e15424d451cb1b832428e1c1cb5aef9bda02830ffe15956`

## 一、定版变更（「统一配色（Chan 2026-12-18 定版，去除象牙白）」）

- **全站一套暖奶油，不再引入象牙白或其他底色**
  - 页面底 `#EFE7DA`（计算值 `rgb(239,231,218)`）；卡片 `#F7F1E6`（亮面/悬浮/控件亮面同为 `#F7F1E6`，计算渐变两端均为 `rgb(247,241,230)`）；环轨 `#E2D5C3`（SVG stroke `rgb(226,213,195)`）；内凹/表头/抽屉 `#EDE2D2`。
  - 删除上一版 `--sf-ivory` 令牌与象牙白 `#F6F1E7`；背景柔光改为仅 palette 色低透明光晕（珊瑚/金黄/薰衣草/薄荷），`linear-gradient` 旧底色移除；源码、`dist/`、主题 JSON `grep -i f6f1e7` 无结果。
- **晨光主渐变 + 环形四色**
  - 主渐变金黄 `#FFC65C` → 珊瑚橘 `#FF8A5B` → 薰衣草 `#B9B3D9` 用于卡片边缘蜜桃-粉蓝渐变描边（135°，叠粉灰 `#E3CFC2` 与薄荷过渡）与暖色外光晕。
  - 四色环：CPU 金黄（`#FFC65C → #F5B544`）、内存 薄荷绿（`#BFE3DC → #6FBFAE`）、磁盘 薰衣草（`#B9B3D9 → #9E94CC`）、总流量 珊瑚（`#FFB69E → #FF8A5B`）；KPI 104px / 节点小环 84px / 详情 128px 全部统一；图标芯片同步金黄/薄荷/薰衣草/珊瑚 pastel。
  - 环轨统一 `#E2D5C3`（不再使用上版 tint 轨道）；中心数字大号加粗；圆头渐变色弧 + 同色柔光。
- **点缀与行动色**
  - 点缀：琥珀 `#F5B544` / 薄荷 `#BFE3DC` / 粉灰 `#E3CFC2` / 深青灰 `#356E82`（顶部状态条圆点、开关、菜单高亮等低位使用）。
  - 行动色 iOS 蓝 `#0A84FF` 仅用于按钮/链接/焦点：登录与 404 按钮蓝渐变 `#0A64C8 → #0851A6`（白字 6.65:1），链接与服务器列表项 `#0A5DB8`（深色 `#9AD0FF`，对卡片 5.71 / 9.70），焦点环 `#0A84FF`；Radix accent 阶梯为 iOS 蓝阶。
  - 状态绿明确：浅色 `#2F9E57` 点 / `#C8ECD5` 胶囊 / `#155A33` 文字（6.46:1）；修复品牌区规则覆盖在线胶囊文字的问题（在线胶囊文字显式 `#155A33`）；节点在线徽标同阶。
- **保留**：v1.1.0 的 6 条返修（暖奶油浮雕层次与强双向柔影、粗环圆头/大数字、顶部 4 胶囊桌面单行 + 移动 2×2、KPI 降高约 173px、节点卡价格/到期合并与 OS 弱化及虚线数据行、配额本地化 `取最大(19.53 TB)`、内凹搜索/凸起分段、离线灰化去饱和不降整卡透明度）、8 个 managed 配置键、自有品牌 favicon / PWA icon、5 语言 i18n 与 7 组单测。
- **深色态**：暖深棕令牌（页面 `#1E1612`、卡片 `#2B2019` / `#34271E`、环轨 `#4E3D31`）与四色环、渐变描边、iOS 蓝按钮同步。

## 二、验收证据

- **计算样式核对**：线上 `html` 背景 `rgb(239,231,218)`=`#EFE7DA`；卡面渐变 `rgb(247,241,230)→rgb(247,241,230)`=`#F7F1E6`；环轨 stroke `rgb(226,213,195)`=`#E2D5C3`；环类 `soft-ring-gold/mint/lavender/coral`；登录按钮 `linear-gradient(rgb(10,100,200),rgb(8,81,166))` 白字；无任何 `#F6F1E7`。
- **与 reference 同屏对比**：`compare-reference-desktop.png`（2492×789，左 reference 2048×1152、右桌面 1600×900 实拍，同为 1200×675 等比例）；`compare-reference-mobile.png`（1590×958，左 reference、右移动 390×844 实拍，合成图按 390×844 展示，源抓拍为 780×1688 DPR2）。
- **独立截图**（`screenshots/`）：桌面浅/深色首页、表格浅/深色、详情浅/深色、404 浅/深色、移动首页浅色、移动卡片区浅色、移动详情浅色，共 11 张 + 2 张同屏对比。
- **对比度**：`docs/contrast-evidence-v1.4.0-20261218.json`，10 次全页 sweep（首页/表格/详情/404 浅深 + 移动首页/详情浅色）全部 **0 违规**，最差通过项 **5.03**（首页 `::placeholder`；404 按钮 6.58）；合成离线卡片浅/深与离线表格行额外扫描 0 违规。
- **构建与测试**：`npx tsc -b` 0 错；`npm run build` 0；`npm run test:soft` 7 组通过；`scrollWidth == clientWidth`（1600/1440/390 视口均 0 溢出）。
- **线上部署**：`/data/apps/komari/data/theme/SoftUI/` 已同步 v1.4.0，`komari-komari-1` 重启后 `/api/public` theme=`SoftUI`，managed 8 键齐全；favicon / PWA icon 仍为自有品牌 icon。

## 三、产物与校验

- 主题包：`komari-theme-SoftUI-v1.4.0.zip`，3,464,540 B，sha256 `70deed9918516a5317b47dfad6a270275f6e820f25508d709fdd8719b9a82a49`（`komari-theme.json` + `preview.png` + `dist/`；525 条目 = 521 文件 + 4 目录项，无 `.map`）
- 截图包：`SoftUI-v1.4.0-screenshots-20261218.zip`，6,229,331 B，sha256 `5174e558a64683b0985274f26e2740b91b581142e34ed7414427e23a20c35fcd`（13 张截图 + 对比度证据 JSON，14 项）
- 预览图：`preview.png`（1440×900 实拍）、`preview.webp` / `public/assets/preview.webp`（720×450）
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`（tag / Release `v1.4.0`，源码与资产；历史 Release 保留）
- ZIP 站：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.4.0.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.4.0-screenshots-20261218.zip`、本说明 `SoftUI-v1.4.0-delivery-20261218.md`

## 四、未覆盖 / 限制

- 线上 6/6 节点在线，未取得真实离线节点截图；离线样式用合成离线态 sweep 验证（0 违规）。
- `/api/nodes` 不返回 `ipv4/ipv6` 字段，IP 徽标仅由 SSR 单测覆盖，线上截图未触发。
- 后台 managed 表单本轮未逐项手工点选（未改键集合与 schema，沿用 v1.0.0 验证结果）。
- 对比度与视觉检查基于 Chromium / CDP 截图与探针，不含 Firefox/Safari 真机截图。
- 低利用率（如 0.7%）彩弧按真实百分比绘制，不加最小假弧，仍会较短；通过加粗圆头弧、大号数字与统一暖灰轨道 `#E2D5C3` 保持识别度。
- 加载页沿用 v1.0.0 布局（令牌同步），本轮未重拍加载页截图。
- 容器回退：`configs.theme` 改回 `NekoVPS` 并重启 `komari-komari-1`，DB 备份保留于 `/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`。
