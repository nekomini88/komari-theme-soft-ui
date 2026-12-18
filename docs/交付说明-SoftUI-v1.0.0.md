# Komari Soft UI v1.0.0 交付说明（2026-12-18）

## 1. 输入与交付物

- 输入包：`hermes视频/komari-soft-pack-2026-12-18.tar.gz`
  - sha256 复核：`a17ca41ce632a7ebe7a1a22c8d95d76ee48a901042df0ff7aba7f3eda35e5b99`（`a17ca41c…b99`）
  - 包含：`komari-soft-theme-plan-2026-12-18.md`、`reference.webp`（2048×1152 RGB）
  - 参考图实测特征：暖奶油底 ≈`#F3EFE7`、卡片 ≈`#FAF7F0`、左上白高光与右下暖灰影、24px 级大圆角、pastel 圆角图标芯片、暖橙/绿/蓝环与深棕标题
- 主题身份：`Komari Soft UI` / short `SoftUI` / version `1.0.0`
- 源码目录：`/root/komari-theme-soft-ui/`
- 线上部署：`/data/apps/komari/data/theme/SoftUI/`；面板 `https://komari.nekomini520.com/`，active theme=`SoftUI`
- 部署前数据库备份：`/data/apps/komari/data/komari.db.bak-before-softui-20261218-000927`
- 主题包：`release/komari-theme-SoftUI-v1.0.0.zip`（3,519,068 B，sha256 `234675218bc2d291973297da48663fa11f47284be4ab50adae239b2e4d46a2c7`）
- 截图包：`release/SoftUI-screenshots-20261218.zip`（5,881,623 B，sha256 `cb6058ce887e48e95bbae9838afbd405c5b2fcb8570027ec7b147d5aaee441a9`）
- 预览图：`dist/assets/preview.webp`（720×450，31,920 B，sha256 `0aed9fd6a5271bbf7af97e45f2e39a6190fb2fec97a5f147156ff1035abb05ea`）；根 `preview.png` 为 1440×900 真实截图（375,967 B，sha256 `a011326dbe711dc2ec2f62c5dd7a03eb7139a08f0424455f9a54a97c32356f27`）
- 上传回执（zip 站 `hermes视频/`，服务端 sha/bytes 校验通过）：
  - 主题包：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.0.0.zip`
  - 截图包：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-screenshots-20261218.zip`
  - 本说明：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.0.0-delivery-20261218.md`
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`，分支 `main`，tag / Release `v1.0.0`（附主题 ZIP 与截图 ZIP）

## 2. 方案落地

- 令牌层：`src/soft-ui-tokens.css`（独立文件，先于 `global.css` 引入避免 Tailwind v4 吞 `:root`）；覆盖层 `src/soft-ui.css`（在 Radix styles 后引入）。
- 暖奶油 Soft UI / 新拟态配方：
  - 背景 `#F3EFE7` + 四层 radial 暖光/杏橙光晕 + 线性渐变；卡片 `#FDFBF7 → #FAF7F0`、24–28px 圆角、1px 柔白边、双向柔影（`12px 12px 26px rgba(166,132,96,.22)` + `-10px -10px 22px rgba(255,255,255,.92)` + 顶部内高光）。
  - 凹陷控件：`.km-top-card` 浮雕，搜索框 / 分段控件 / 开关 / 页头信息网格用内阴影；按钮与图标按钮为胶囊/圆形柔影；弹层为实色暖奶油软影卡（无玻璃模糊）。
  - 圆润无衬线字体栈（`ui-rounded / SF Pro Rounded / Nunito Sans / PingFang SC`），数字 `tabular-nums`，标题与中文正文使用深棕 `#2F241D` 与暖棕 `#5C4E43`。
  - 深色态：暖深棕（底 `#211813`、卡 `#2D221C`、正文 `#F7EFE5`、环轨 `#4A3A2F`）整套令牌覆盖，非简单反色。
- 环形仪表（SVG `RingGauge`，圆头渐变弧 + 底部轨道 + 中心粗体数值 + `aria-label`）：
  - 首页 4 张 KPI 环形卡：CPU（橙）/ 内存（绿）/ 磁盘（紫）/ 总流量（蓝），中心百分比，底部在线数或已用/总量/配额；`SoftKpiRings` 按在线节点聚合 CPU 平均、内存与磁盘加权占用、流量合计/配额合计。
  - 节点卡片：`SoftNodeGauges` 提供 3 个紧凑环形仪表（CPU/内存/磁盘）+ 各自 4px 细进度条（与环同语义渐变，同一基线 y=817）；原有流量配额细条保留；表格视图沿用官方进度条并换软 UI 令牌。
  - 详情页：`SoftDetailGauges` 4 个 128px 大型环形仪表；无流量配额节点中心显示累计流量、下方显示 `↑/↓` 累计（避免与中心数值重复），有配额则显示百分比与已用/上限。
- 顶栏与状态：`NavBar` 移除 GitHub 按钮与颜色切换，保留主题/语言/登录；品牌标题可由 `brandTitle` 覆盖；绿色状态胶囊显示 `在线 6/6`（在线集合未知时显示 `—`）。
- 列表与详情：UUID 短显 8 位（完整 UUID 在 `title`）；离线卡片与表格行降透明去饱和 + 最后上报时间；长节点名 `title` 原生提示；默认图表标题走 i18n key（5 语言）；加载页移除随机彩蛋文案只留 `loading`。
- 404 / 加载：404 全屏暖奶油光晕 + 居中软质卡片（暖橙大号 404、深棕提示、胶囊返回按钮）；加载为 28px 圆角软影卡（`loading-light.png` 已抓取）。
- 站点 icon：复用自有品牌 `public/favicon.ico`（`aadad1f082038bdd…`）与 `public/assets/pwa-icon.webp`（`2c8151977cc62e6c…`）、`apple-touch-icon.png`；`index.html` apple-touch 指向品牌图。
- 后台 managed 配置（8 键）：`brandTitle`、`appearanceDefault`（system/light/dark）、`defaultViewMode`（grid/table）、`mainContentWidth`、`showIpTagsInCard`、`showServerListInDetails`、`offlineServerPosition`、`customFooterHtml`。

## 3. 实测证据

### 3.1 构建与产物
- `npx tsc -b`：退出 0；`npm run build`：退出 0（Vite + PWA 产物 `dist/sw.js`、`dist/workbox-*.js`）。
- `dist/index.html`：`<title>Komari Monitor</title>` 命中 1 次、描述 `A simple server monitor tool.` 命中 3 次；`dist` 无 `.map`。
- 品牌 icon：`favicon.ico` 18,120 B sha `aadad1f082038bdd…`；`pwa-icon.webp` sha `2c8151977cc62e6c…`；`apple-touch-icon.png` sha `12e48e49337934c5…`。
- 主题 ZIP 结构：根 `komari-theme.json`（5,886 B）+ `preview.png`（375,967 B）+ `dist/`；无外层包装目录、无 `.map`；`dist/assets/preview.webp` 与源文件一致；服务端 `/assets/preview.webp` 返回 sha `0aed9fd6a5271bbf…`。
- `/api/public`：`theme=SoftUI`，`theme_settings` 8 键全部返回默认值（`brandTitle=""`、`appearanceDefault=system`、`defaultViewMode=grid`、`mainContentWidth=100`、`showIpTagsInCard/showServerListInDetails=true`、`offlineServerPosition=Last`、`customFooterHtml=""`）。

### 3.2 桌面、移动、404、加载（截图见 `screenshots/` 与截图包）
- 桌面 1440×1000：`home-light.png`、`home-dark.png`、`table-light.png`、`table-dark.png`、`detail-light.png`、`detail-dark.png`、`404-light.png`（1440×900）、`404-dark.png`、`loading-light.png`。
- 首页实测：4 张 KPI 环形卡 `CPU 5% 6/6 在线`、`内存 16% 7.32 GB / 45.47 GB`、`磁盘 16% 833.09 GB / 5.05 TB`、`总流量 7% 1.29 TB / 19.53 TB`；节点卡片 6 张、小环 18 个、细进度条 18 条（首卡 3 条同 y=817、高 4px，填充宽 1/31/49px 对应 1%/41%/65%）；桌面 `scrollWidth-clientWidth=0`。
- 顶部总览 5 格实测值完整显示（如 `流量概览 ↑ 626.10 GB / ↓ 699.42 GB`），无省略截断；KPI 底部容量文本完整（修复了环形组件宽度约束导致的 `5.05…` 截断）。
- 详情页：4 个大型环 `CPU 1%`、`内存 41% 397.0 MB / 961.7 MB`、`磁盘 65% 6.31 GB / 9.74 GB`、`总流量 5.31 GB ↑ 1.90 GB ↓ 3.41 GB`；短 UUID `2ff39bd0`；5 张图表卡与服务器列表侧栏存在；无横向溢出；长值字号 21.12px（`is-long`）不挤环。
- 移动 390×844（DPR2）：`home-mobile-light.png`、`home-mobile-rings-light.png`、`home-mobile-cards-light.png`、`detail-mobile-light.png`、`detail-mobile-gauges-light.png`；`scrollWidth-clientWidth=0`；KPI 2 列（175px×2），6 张卡片宽 362px 右边界 376px，18 小环 + 18 细条无溢出；详情仪表 2×2（162px×2）无文字/环溢出；顶栏紧凑显示 `NekoVPS 在线 6/6 登录`。
- 表格视图：切 `nodeViewMode=table` 后 6 行 `.km-node-table-row`、0 张 `.km-node-card`，7 列表头完整、无横向溢出。
- 404：主题路由 `/404` 命中 `.km-page-404`，文案「404 真不巧，网页被小鞠吃掉了。 回到主页」，浅/深均为中心软质卡与暖奶油光晕背景。
- 加载：通过 CDP 暂停 `*chunk-Index-*` 捕获 `loading-light.png`；`.km-loading-card` 存在，文案「加载中...」，圆角 28px、奶油渐变底 + 双向柔影。

### 3.3 对比度扫描（WCAG AA：正文 4.5 / 大字 3.0）
- 方法：`contrast-probe.js` sweep 模式全页叶子文本；因软 UI 卡片用渐变底，`effBg` 只读 `backgroundColor` 会忽略渐变，故将基底改为保守值（浅色 `[243,239,231]` = `#F3EFE7`，深色 `[53,41,32]` = 较亮深色卡面）并跳过 `html` 背景叠加；颜色经 canvas 转 sRGB（避免 oklch 误算），opacity 父链连乘。
- 结果：
  - 首页浅色：checked 182，**0 违规**；
  - 首页深色：checked 182，**0 违规**；
  - 详情浅色：checked 155，**0 违规**；
  - 详情深色：checked 155，**0 违规**；
  - 表格浅色：checked 107，**0 违规**；
  - 表格深色：checked 107，**0 违规**；
  - 404 浅色：checked 3，**0 违规**；
  - 404 深色：checked 3，**0 违规**。
- 文字修复：次级文字提至 `#5C4E43`（浅）/ `#D4C4B4`（深）、muted `#6E6055`/`#B8A797`；状态徽标绿色文字档深色化；登录/404 主按钮使用压暗暖橙渐变（浅 `#B5531C→#9E4517`、深 `#B8551D→#A64A18`，白字最浅端 4.82–4.98，并用 `--sf-orange-button-solid` 作 fallback）确保白字可读；深色环轨提亮至 `#4A3A2F`；浅色环轨加深至 `#E7DCCD`。

### 3.4 后台配置接线与切换回退
- 临时修改部署目录 `komari-theme.json` 默认值 → `docker restart komari-komari-1` → 清空本地 `appearance`/`nodeViewMode` 后打开：
  - `brandTitle="Soft UI · NekoVPS"` → 顶栏品牌文本变为 `Soft UI · NekoVPS`；
  - `appearanceDefault=dark` → 无本地偏好时 `html.dark` 生效、深色态渲染；
  - `defaultViewMode=table` → 表格 6 行、卡片 0 张，`localStorage.nodeViewMode=table`。
- 已还原部署目录清单并以 `cmp` 确认与源码 `komari-theme.json` 一致，重启后 `/api/public` 复核恢复 `brandTitle="" / appearanceDefault=system / defaultViewMode=grid`。
- 主题切换：`configs.theme` SoftUI → NekoVPS → SoftUI 各重启后 `/api/public` theme 正确切换；`/favicon.ico` 始终为自有品牌哈希 `aadad1f082038bdd…`；SoftUI `/assets/pwa-icon.webp` 为品牌哈希 `2c8151977cc62e6c…`。NekoVPS（Vue 基座）无 webp pwa-icon 文件，仅 favicon 匹配，属基座既有结构。

## 4. 未做 / 限制（逐条列明）
- 后台 `/admin` managed 表单未实际登录逐项点选；`brandTitle` / `appearanceDefault` / `defaultViewMode` 通过临时切换默认值验证，其余 5 个官方透传键未单独改值验证；验证后已全部恢复。
- 真实离线节点样本当前不存在（6/6 在线）：离线卡片降透明去饱和与最后上报时间已接线（`Node.tsx` / `NodeTable.tsx`）并通过类型/构建，但未取得真实离线节点截图。
- 未在各浏览器引擎逐一测试；实际验证为 Chromium（CDP）。Firefox/Safari 字体 `ui-rounded` 会回退到系统圆润无衬线。
- 自定义页脚 HTML、非 100 的 `mainContentWidth`、IP 标签开关、详情页服务器列表开关等官方透传配置未逐一改值验证。
- 低占用率环形弧（如 1%–2%）按真实数值只显示圆头短弧，未设置最小假弧长，避免伪造数据。
