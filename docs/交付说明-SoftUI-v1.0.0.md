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
- 主题包：`release/komari-theme-SoftUI-v1.0.0.zip`（3,520,685 B，sha256 `b83ec8cf682edea87602df1f7044e967c27e1e3690d0a60c287cd43d97543e53`）
- 截图包：`release/SoftUI-screenshots-20261218.zip`（6,005,366 B，sha256 `9d5ba22e44eda992ae73d58e3d690e2e6ffa80ea632177dba673ed8acf581070`）
- 预览图：`dist/assets/preview.webp`（720×450，31,900 B，sha256 `8c08993ea01655a58e959755e6048e3328ead4cfbe59c503efb964fbd80248f1`）；根 `preview.png` 为 1440×900 真实截图（377,311 B，sha256 `9ffcd4c4fe16f8b0420370744f4748a5c05a6cd224fd409b7968cff927d0132e`）
- 上传回执（zip 站 `hermes视频/`，服务端 sha/bytes 校验通过）：
  - 主题包：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/komari-theme-SoftUI-v1.0.0.zip`
  - 截图包：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-screenshots-20261218.zip`
  - 本说明：`https://zip.nekomini520.com/f/hermes%E8%A7%86%E9%A2%91/SoftUI-v1.0.0-delivery-20261218.md`
- GitHub：`https://github.com/nekomini88/komari-theme-soft-ui`，分支 `main`，tag / Release `v1.0.0`（附主题 ZIP 与截图 ZIP）：`https://github.com/nekomini88/komari-theme-soft-ui/releases/tag/v1.0.0`

## 2. 方案落地

- 令牌层：`src/soft-ui-tokens.css`（独立文件，先于 `global.css` 引入避免 Tailwind v4 吞 `:root`）；覆盖层 `src/soft-ui.css`（在 Radix styles 后引入）。
- 暖奶油 Soft UI / 新拟态配方：
  - 背景 `#F3EFE7` + 四层 radial 暖光/杏橙光晕 + 线性渐变；卡片 `#FDFBF7 → #FAF7F0`、24–28px 圆角、1px 柔白边、双向柔影（`12px 12px 26px rgba(166,132,96,.22)` + `-10px -10px 22px rgba(255,255,255,.92)` + 顶部内高光）。
  - 凹陷控件：`.km-top-card` 浮雕，搜索框 / 分段控件 / 开关 / 页头信息网格用内阴影；按钮与图标按钮为胶囊/圆形柔影；弹层为实色暖奶油软影卡（无玻璃模糊）。
  - 圆润无衬线字体栈（`ui-rounded / SF Pro Rounded / Nunito Sans / PingFang SC`），数字 `tabular-nums`，标题与中文正文使用深棕 `#2F241D` 与暖棕 `#5C4E43`。
  - 深色态：暖深棕（底 `#211813`、卡 `#2D221C`、正文 `#F7EFE5`、环轨 `#4A3A2F`）整套令牌覆盖，非简单反色。
- 环形仪表（SVG `RingGauge`，圆头渐变弧 + 底部轨道 + 中心粗体数值 + 含 sublabel 的 `aria-label`）：
  - 首页 4 张 KPI 环形卡：CPU（橙）/ 内存（绿）/ 磁盘（紫）/ 总流量（蓝），中心百分比，底部在线数或已用/总量/配额；`aggregateSoftKpi` 仅聚合在线节点：CPU 平均、内存与磁盘按容量加权、流量配额仅计 `traffic_limit > 0` 的在线节点并按各节点 `traffic_limit_type`（sum/max/min/up/down）计算。
  - 节点卡片：`SoftNodeGauges` 3 个紧凑环形仪表（CPU/内存/磁盘）+ 各自 4px 细进度条（与环同语义渐变，同一基线）；原有流量配额细条保留；表格视图沿用官方进度条并换软 UI 令牌。
  - 详情页：`SoftDetailGauges` 4 个 128px 大型环形仪表；配额按节点类型计算并与卡片一致；无配额节点中心显示累计流量、下方显示 `↑/↓` 累计。
- 顶栏与状态：`NavBar` 移除 GitHub 按钮与颜色切换，保留主题/语言/登录；品牌标题可由 `brandTitle` 覆盖；绿色状态胶囊显示 `在线 6/6`（在线集合未知时显示 `—`）。
- 列表与详情：UUID 短显 8 位（完整 UUID 在 `title`）；离线卡片与表格行降透明去饱和 + 最后上报时间；卡片与表格长节点名均有原生 `title` 提示；默认图表标题走 i18n key（5 语言）；加载页移除随机彩蛋文案只留 `loading`；`showIpTagsInCard` 在桌面与移动端均传参，`PriceTags` 在 `price=0` 时也渲染 V4/V6 徽标。
- 404 / 加载：404 全屏暖奶油光晕 + 居中软质卡片（暖橙大号 404、深棕提示、胶囊返回按钮）；加载为 28px 圆角软影卡（`position: relative; top: 30vh; margin: 0 auto`，`scrollHeight == innerHeight`，无接缝/滚动条）。
- 站点 icon：复用自有品牌 `public/favicon.ico`（`aadad1f082038bdd…`）与 `public/assets/pwa-icon.webp`（`2c8151977cc62e6c…`）、`apple-touch-icon.png`；`index.html` apple-touch 指向品牌图。
- 后台 managed 配置（8 键）：`brandTitle`、`appearanceDefault`（system/light/dark）、`defaultViewMode`（grid/table）、`mainContentWidth`、`showIpTagsInCard`、`showServerListInDetails`、`offlineServerPosition`、`customFooterHtml`。

## 3. 实测证据

### 3.1 构建、测试与产物
- `npm run test:soft`：**6 组通过**（在线聚合/加权内存磁盘/CPU 平均/流量 max vs sum 配额/无配额 null/无样本无 NaN/PriceTags price=0 与付费节点的 V4/V6 SSR 渲染）。
- `npx tsc -b`：退出 0；`npm run build`：退出 0（Vite + PWA 产物 `dist/sw.js`、`dist/workbox-*.js`）。
- `dist/index.html`：`<title>Komari Monitor</title>` 命中 1 次、描述 `A simple server monitor tool.` 命中 3 次；`dist` 无 `.map`。
- 品牌 icon：`favicon.ico` 18,120 B sha `aadad1f082038bdd…`；`pwa-icon.webp` sha `2c8151977cc62e6c…`；`apple-touch-icon.png` sha `12e48e49337934c5…`。
- 主题 ZIP 结构：根 `komari-theme.json`（5,886 B）+ `preview.png`（377,311 B）+ `dist/`；无外层包装目录、无 `.map`；525 个条目；`dist/assets/preview.webp` 与源文件一致；服务端 `/assets/preview.webp` 返回 sha `8c08993ea01655a5…`。
- `/api/public`：`theme=SoftUI`，`theme_settings` 8 键全部返回默认值（`brandTitle=""`、`appearanceDefault=system`、`defaultViewMode=grid`、`mainContentWidth=100`、`showIpTagsInCard/showServerListInDetails=true`、`offlineServerPosition=Last`、`customFooterHtml=""`）。

### 3.2 桌面、移动、404、加载（截图见 `screenshots/` 与截图包）
- 截图 14 张：`home-light.png`、`home-dark.png`、`table-light.png`、`table-dark.png`、`detail-light.png`、`detail-dark.png`、`404-light.png`（1440×900）、`404-dark.png`、`loading-light.png`、`home-mobile-light.png`、`home-mobile-rings-light.png`、`home-mobile-cards-light.png`、`detail-mobile-light.png`、`detail-mobile-gauges-light.png`。
- 首页实测：4 张 KPI 环形卡 `CPU 3% 6/6 在线`、`内存 17% 7.54 GB / 45.47 GB`、`磁盘 16% 833.15 GB / 5.05 TB`、`总流量 0.7% 137.89 GB / 19.53 TB`；节点卡片 6 张、小环 18 个、细进度条 18 条；桌面 `scrollWidth-clientWidth=0`。
- 流量口径实测：特殊配额节点卡片显示 `总流量 0.7%`、`Max(19.53 TB)`，其详情页大环显示 `0.7% 总流量 137.89 GB / 19.53 TB`，首页 KPI 同为 `0.7% 137.89 GB / 19.53 TB`，三处一致；配额 `used` 取 max(137.89, 80.63 GB)，不再把无配额节点流量混入分子。
- 顶部总览 5 格实测值完整显示（如 `流量概览 ↑ 626.42 GB / ↓ 699.61 GB`），无省略截断；KPI 底部容量文本完整。
- 详情页：4 个大型环 `CPU 1%`、`内存 41% 397.4 MB / 961.7 MB`、`磁盘 65% 6.31 GB / 9.74 GB`、`总流量 5.31 GB ↑ 1.90 GB ↓ 3.41 GB`；短 UUID `2ff39bd0`；5 张图表卡与服务器列表侧栏存在；无横向溢出。
- 移动 390×844（DPR2）：`scrollWidth-clientWidth=0`；KPI 2 列（175px×2），顶栏紧凑显示 `NekoVPS 在线 6/6 登录`；6 张卡片宽 362px、18 小环 + 18 细条、`ringOverflow=false`；详情仪表 2×2（162px×2）无文字/环溢出。
- 表格视图：切 `nodeViewMode=table` 后 6 行 `.km-node-table-row`、0 张 `.km-node-card`，7 列表头完整、无横向溢出；长节点名挂 `title`。
- 404：主题路由 `/404` 命中 `.km-page-404`，文案「404 真不巧，网页被小鞠吃掉了。 回到主页」，浅/深均为中心软质卡与暖奶油光晕背景。
- 加载：CDP 暂停 `*chunk-Index-*` 捕获 `loading-light.png`；页面级 Loading 类为 `km-loading-card km-loading-page`，尺寸 340×136、位于 (550,270)、`position: relative; top: 270px; margin-top: 0`，圆角 28px、文案「加载中...」；`scrollHeight=900 == innerHeight=900`，`body.scrollHeight=900`，`overflow: hidden`，无背景接缝与多余滚动条。局部 Suspense fallback（如暂停 `chunk-NodeTable-*` 的表格加载）无 `km-loading-page` 类：`backgroundImage=none`、`boxShadow=none`、`position: static`、`body.overflow=visible`，不会锁滚动或偏移 30vh。
- RPC2 不可用态：测试注入拦截 WebSocket/fetch 的 `/api/rpc2` 请求（夹具），过宽限期后 4 张 KPI 均显示 `CPU — —` / `内存 — —` / `磁盘 — —` / `总流量 — —`（环值与 sublabel 均为 `—`），恢复后可正常显示数值；控制台/页面出现对应错误提示属测试夹具预期。

### 3.3 对比度扫描（WCAG AA：正文 4.5 / 大字 3.0）
- 探针已纳入仓库：`scripts/contrast-probe-soft.js`；逐项结果：`docs/contrast-evidence-20261218.json`（旧失败 JSON 已清理）。
- 方法：sweep 模式全页叶子文本；因软 UI 卡片用渐变底，`effBg` 将半透明 `backgroundColor` 合成到保守基底（浅色 `[243,239,231]` = `#F3EFE7`，深色 `[53,41,32]` = 较亮深色卡面）并跳过 `html` 背景叠加；颜色经 canvas 转 sRGB（避免 oklch 误算），opacity 父链连乘；结果同时记录最低通过项比例。
- 10 次 sweep 全部 **0 违规**：
  - 首页浅色 checked 182（最低 4.58）、首页深色 182（最低 6.68）；
  - 表格浅色 107（最低 4.90）、表格深色 107（最低 6.30）；
  - 详情浅色 155（最低 5.13）、详情深色 155（最低 8.81）；
  - 404 浅色 3（最低 4.98）、404 深色 3（最低 4.82）；
  - 移动首页浅色 183（最低 4.58）、移动详情浅色 147（最低 5.13）。
- 文字与按钮修复：次级文字 `#5C4E43`（浅）/ `#D4C4B4`（深）、muted `#6E6055`/`#B8A797`；状态徽标绿色文字档深色化；登录/404 主按钮压暗暖橙渐变（浅 `#B5531C→#9E4517`、深 `#B8551D→#A64A18`，白字最浅端 4.82–4.98），并提供 `--sf-orange-button-solid` fallback；深色环轨提亮至 `#4A3A2F`、浅色环轨加深至 `#E7DCCD`。

### 3.4 后台配置接线与切换回退
- 临时修改部署目录 `komari-theme.json` 默认值 → `docker restart komari-komari-1` → 清空本地 `appearance`/`nodeViewMode` 后打开：
  - `brandTitle="Soft UI · NekoVPS"` → 顶栏品牌文本变为 `Soft UI · NekoVPS`；
  - `appearanceDefault=dark` → 无本地偏好时 `html.dark` 生效、深色态渲染；
  - `defaultViewMode=table` → 表格 6 行、卡片 0 张，`localStorage.nodeViewMode=table`。
- 已还原部署目录清单并以 `cmp` 确认与源码 `komari-theme.json` 一致，重启后 `/api/public` 复核恢复 `brandTitle="" / appearanceDefault=system / defaultViewMode=grid`。
- 主题切换：`configs.theme` SoftUI → NekoVPS → SoftUI 各重启后 `/api/public` theme 正确切换；`/favicon.ico` 始终为自有品牌哈希 `aadad1f082038bdd…`；SoftUI `/assets/pwa-icon.webp` 为品牌哈希 `2c8151977cc62e6c…`。NekoVPS（Vue 基座）无 webp pwa-icon 文件，仅 favicon 匹配，属基座既有结构。

### 3.5 只读质检与修复
- 只读质检子代理首轮结论：无 blocking，提出 3 项必修 + 6 项非阻塞；本交付已逐项处理：
  1. **流量配额口径**：KPI 改为仅聚合有配额在线节点并复用 `computeTrafficQuotaUsed` 按节点类型计算；详情页同步，实测三处均 `0.7% / 137.89 GB / 19.53 TB`；新增 `npm run test:soft` 覆盖 max/sum/无配额/无样本。
  2. **`showIpTagsInCard`**：移动端补传 `ip4/ip6`，`PriceTags` 将 IP 徽标移到 `price==0` 早退之前；SSR 单测确认 price=0 与付费节点均输出 V4/V6。
  3. **GitHub tag/Release**：已补 `v1.0.0` tag 与 Release（附两个 ZIP）；交付说明不再提前声称未完成状态。
  4. 对比度证据：探针纳入仓库、保存最低通过比例与完整 sweep 结果，清理旧失败 JSON，README 同步 404 浅/深色结果。
  5. KPI 加载/不可用态：接入 `unavailable`（`live_data===null && !showCallout`），loading/不可用/无样本一律显示 `—`，不显示假 0；已用夹具验证。
  6. 加载页接缝与滚动条：改相对定位 + `overflow: hidden`，实测 `scrollHeight == innerHeight`、无接缝；第二轮复核指出该样式会波及局部 Loading，已限定为 `.km-loading-card.km-loading-page`（页面级），局部 fallback 实测无卡片样式/无锁滚动。
  7. 无障碍/i18n：`RingGauge` 的 `aria-label` 纳入 sublabel；两个 section 的 `aria-label` 走 i18n（5 语言新增 `soft.resourceOverview` / `soft.nodeResourceUsage`）。
  8. `build-theme.sh`：旧脚本与当前 `preview.png` 根不符，已删除（不再保留失效打包入口）。
  9. 表格长节点名：`TableNodeName` 增加 `title={name}`。
- 第二轮只读复核结论：**通过**（无 blocking/必修项）；唯一低优先级建议为局部 Loading 样式作用域，已按上述第 6 项修复并复测。

## 4. 未做 / 限制（逐条列明）
- 后台 `/admin` managed 表单未实际登录逐项点选；`brandTitle` / `appearanceDefault` / `defaultViewMode` 通过临时切换默认值验证，其余 5 个官方透传键未单独改值验证；验证后已全部恢复。
- 真实离线节点样本当前不存在（6/6 在线）：离线卡片降透明去饱和与最后上报时间已接线（`Node.tsx` / `NodeTable.tsx`）并通过类型/构建，但未取得真实离线节点截图。
- 面板公开 `/api/nodes` 当前不返回 `ipv4`/`ipv6` 字段（相关开关/数据未下发），故 IP 徽标修复以 SSR 单测与源码审阅验证，未取得真实 IP 标签页面截图。
- 未在各浏览器引擎逐一测试；实际验证为 Chromium（CDP）。Firefox/Safari 字体 `ui-rounded` 会回退到系统圆润无衬线。
- 自定义页脚 HTML、非 100 的 `mainContentWidth`、详情页服务器列表开关等官方透传配置未逐一改值验证。
- 低占用率环形弧（如 1%–2%）按真实数值只显示圆头短弧，未设置最小假弧长，避免伪造数据。
