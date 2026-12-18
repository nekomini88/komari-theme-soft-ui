# Komari Soft UI 交付说明（v1.3.0 · 对齐样图统一配色）

日期：2026-12-18　｜　主题：`Komari Soft UI`（short `SoftUI`）　｜　版本：`1.3.0`
参考包：`hermes视频/komari-soft-revision-pack-2026-12-18.tar.gz`（sha256 `097cad5958476c2a9a80b7fad09746f0149e0f96a6e9c6001e7b26a2089a0e73`）＋ `reference.webp`

## 一、本轮修改原因

反馈「样图颜色非常统一、样式好看，现版颜色有差异、视觉不如样图」。逐项对照 `reference.webp` 后确认：v1.2.0 的冷蓝行动色、偏黄/偏灰的底与卡、彩虹感渐变描边、过饱和四色（金/薄荷/珊瑚）以及中性灰偏冷，是造成整体不如样图统一的原因。v1.3.0 以样图为最终视觉口径重新统一配色。

## 二、v1.3.0 配色对齐内容

1. **统一暖奶油壳**
   - 页面底 `#F4E9DA`（暖燕麦奶油）、卡片 `#FDF6EC`（亮面 `#FFF9F1`）、内凹 `#F2E5D6`、环轨 `#E9DFD0`；卡片比底亮一级，靠亮度差与暖棕柔影分层，不再靠彩色描边。
   - 主文字 `#382C20`、次级 `#695746`、弱化 `#786656`、placeholder `#6B5A4B`，全部暖棕灰；Radix 灰阶同步改暖（`--gray-8..12`）。
   - 双向浮雕柔影收敛为暖棕低透明大模糊：`18px 20px 42px rgba(140,95,55,.22)` + `-10px -10px 26px rgba(255,255,255,.90)`，inset 同步柔化；卡片边缘仅保留极淡桃粉→象牙→雾蓝柔光（浅色 0.55、深色 0.42 透明度），去掉彩虹感描边。
   - 背景柔光改暖奶油桃/杏为主、雾蓝与鼠尾草仅极低透明度点缀，去掉偏粉灰的冷光。

2. **四分类色对齐样图（低饱和、等明度、同奶油化）**
   - CPU 杏橙 `#F09150`（弧 `#F6BD93 → #EE8D4C`，浅橙芯片 `#FCE0C4`）
   - 内存鼠尾草绿 `#8FBF8E`（弧 `#BBD9B5 → #85B987`，芯片 `#E2F0DC`）
   - 磁盘灰紫 `#AC93D4`（弧 `#D3C4EA → #AA90D2`，芯片 `#E9DFF6`）
   - 总流量/网络雾蓝 `#7FA6D9`（弧 `#B8D0ED → #7DA5D8`，芯片 `#DCE9F6`）
   - 每色环轨加极浅同色 tint（`#F4DDCB` / `#E1EDDD` / `#E7E0F3` / `#DFEAF6`，深色同步），低利用率（0–20%）环不显空；图标芯片 tint 更明确、仍有 ≥4.85:1 对比。
   - 状态绿改鼠尾草绿系 `#5B9C69` / 文字 `#2B6742` / 胶囊底 `#DFF0DC`，与内存绿同族；在线胶囊文字显式保持深绿（修正此前被品牌区规则压成深棕的问题）。

3. **行动色收回暖色锚点**
   - 样图的锚点是暖杏橙（Logo、激活态、CTA、开关、CPU 环）；v1.2.0 的冷蓝按钮与彩虹描边是「颜色差异」最大来源。v1.3.0 统一改为暖陶土杏橙：`#B25C22`（按钮渐变 `#B25C22 → #9F4F1A`，白字 4.72:1）、链接文字 `#9A4C18`（对卡片 5.82:1）、开关/选中态/焦点环/加载转圈/404 按钮同族；Radix accent 阶梯改暖陶土阶。
   - 表格/服务器行悬浮改暖杏浅 tint；用量条 normal 鼠尾草 / warn 杏橙 / high 深陶土；404 大字为陶土杏橙。

4. **保留项**：仍保留 v1.1.0 的 6 条返修（暖奶油浮雕层次、粗环圆头/大数字、顶部 4 胶囊桌面单行 + 移动 2×2、KPI 降高约 173px、节点卡价格/到期合并与 OS 弱化及虚线数据行、配额本地化、内凹搜索/凸起分段、离线灰化去饱和不降整卡透明度），以及管理配置 8 键、自有品牌 favicon / PWA icon、四语言 i18n 与 7 组单测。

## 三、验收证据

- **与 reference 同屏对比**：`compare-reference-desktop.png`（2492×789，左 reference 2048×1152、右桌面 1600×900 实拍，同为 1200×675 等比例）；`compare-reference-mobile.png`（1590×958，左 reference、右移动 390×844 实拍，合成图按 390×844 展示，源抓拍为 780×1688 DPR2）。
- **独立截图**（`screenshots/`）：桌面浅/深色首页、表格浅/深色、详情浅/深色、404 浅/深色、移动首页浅色、移动卡片区浅色、移动详情浅色，共 11 张 + 2 张同屏对比。
- **对比度**：`docs/contrast-evidence-v1.3.0-20261218.json`，10 次全页 sweep（首页/表格/详情/404 浅深 + 移动首页/详情浅色）全部 **0 违规**，最差通过项 **5.03**（404 深色返回按钮；首页最低 5.19）；深色分段选中文字 8.23；合成离线卡片浅/深与离线表格行额外扫描 0 违规。
- **构建与测试**：`npx tsc -b` 0 错；`npm run build` 0；`npm run test:soft` 7 组通过；`scrollWidth == clientWidth`（1600/1440/390 视口均 0 溢出）。
- **线上部署**：`/data/apps/komari/data/theme/SoftUI/` 已同步 v1.3.0，`komari-komari-1` 重启后 `/api/public` theme=`SoftUI`，managed 8 键齐全；favicon / PWA icon 仍为自有品牌 icon。

## 四、产物与校验

- 主题包：`komari-theme-SoftUI-v1.3.0.zip`，3,568,203 B，sha256 `d467eee47955266315a6d1fa871f222faaf0a0cb07401c667067d1af35ac4e92`（`komari-theme.json` + `preview.png` + `dist/`；525 条目 = 521 文件 + 4 目录项，无 `.map`）
- 截图包：`SoftUI-v1.3.0-screenshots-20261218.zip`，7,224,001 B，sha256 `52e64bcf417eb78575e92f3b62bacb0aad051e09ba62b7995e0bc81840f79697`（13 张截图 + 对比度证据 JSON，14 项）
- 预览图：`preview.png`（1440×900 实拍）、`preview.webp` / `public/assets/preview.webp`（720×450）
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`（tag / Release `v1.3.0`，源码与资产；v1.1.0 / v1.2.0 Release 保留）
- ZIP 站：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.3.0.zip`、`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.3.0-screenshots-20261218.zip`、本说明 `SoftUI-v1.3.0-delivery-20261218.md`

## 五、未覆盖 / 限制

- 线上 6/6 节点在线，未取得真实离线节点截图；离线样式用合成离线态 sweep 验证（0 违规）。
- `/api/nodes` 不返回 `ipv4/ipv6` 字段，IP 徽标仅由 SSR 单测覆盖，线上截图未触发。
- 后台 managed 表单本轮未逐项手工点选（未改键集合与 schema，沿用 v1.0.0 验证结果）。
- 对比度与视觉检查基于 Chromium / CDP 截图与探针，不含 Firefox/Safari 真机截图。
- 低利用率（如 0.7%）彩弧按真实百分比绘制，不加最小假弧，仍会较短；用同色浅 tint 轨道补足环体识别度。
- 加载页沿用 v1.0.0 布局（令牌同步更新），本轮未重拍加载页截图。
- 容器回退：`configs.theme` 改回 `NekoVPS` 并重启 `komari-komari-1`，DB 备份保留于 `/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`。
