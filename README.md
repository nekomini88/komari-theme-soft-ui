# Komari Soft UI

参考样图「暖奶油统一配色」对齐的 Soft UI / Claymorphism 风格 Komari Monitor 主题（v1.6.2 面板验证）。基于官方 React 前端 `komari-monitor/komari-web` fork，保留完整数据层、`/admin` 与 `/terminal`。

- 主题名：`Komari Soft UI`，short `SoftUI`，version `1.3.0`
- 配色（对齐样图 · 统一暖奶油）：暖奶油燕麦底 `#F4E9DA`、亮奶白卡片 `#FDF6EC`（亮面 `#FFF9F1`）、内凹控件 `#F2E5D6`、环轨 `#E9DFD0`；主文字暖深棕 `#382C20`、次级 `#695746`、弱化 `#786656`
- 四分类色（低饱和、等明度、同奶油化处理）：杏橙 `#F09150`（CPU）、鼠尾草绿 `#8FBF8E`（内存）、雾蓝 `#7FA6D9`（总流量/网络）、灰紫 `#AC93D4`（磁盘）；图标芯片统一「浅同色 tint 底 + 较深同色图形」，环轨也带极浅同色 tint，低利用率环不显空
- 行动色：暖杏橙/陶土 `#B25C22` 作为唯一暖色锚点（登录、404 返回按钮、链接、开关、选中态、焦点环），实心按钮渐变 `#B25C22 → #9F4F1A`（白字 4.72:1），链接文字 `#9A4C18`（对卡片 5.82:1）
- 风格细节：24–28px 大圆角、透明硬描边、暖棕低透明大模糊双向浮雕柔影（左上白高光 + 右下暖棕影）、内凹搜索/分段控件、极淡桃粉-雾蓝卡片边缘柔光（不抢色）
- 深色态：整套暖深棕令牌（页面 `#1F1814`、卡片 `#2A211B` / `#33271F`、环轨 `#57443A`），四色环与行动色同步降亮度
- 环形仪表：首页 4 张 KPI 环（CPU 杏橙 / 内存 鼠尾草绿 / 磁盘 灰紫 / 总流量 雾蓝，104px）、服务器卡片 3 个居中放大环形仪表（84px）+ 细进度条、详情页 4 个大型资源环；彩弧圆头 + 同色柔光，中心数字加大加粗
- 素材：纯 CSS 实现，无外部图片/字体依赖；站点图标使用自有品牌 icon（`favicon.ico`、`assets/pwa-icon.webp`、`apple-touch-icon.png`）

## 功能

- **总览**：浮动圆角顶栏（品牌标题 + 在线状态胶囊 + 主题/语言/登录按钮）；顶部状态条在桌面为单行浮雕胶囊（当前时间 / 当前在线 / 流量概览 / 网络速率，右侧齿轮设置），在移动端折为 2×2 紧凑小块保证四项全部可见；4 张紧凑环形 KPI 卡；内凹搜索框与凸起分段视图切换；圆角服务器卡片网格。
- **节点卡片**：标题下价格/到期合并小字（<=7 天红 / <=15 天橙告警色保留），OS 行弱化（系统图标 + 弱化小字）；3 个居中放大环形仪表（CPU 杏橙 / 内存 鼠尾草绿 / 磁盘 灰紫）+ 对应细进度条；底部总流量 / 配额 / 网络 / 运行时间使用虚线分隔与舒展行距，配额类型标签本地化（如 `取最大(19.53 TB)`）；离线卡片灰化去饱和 + 降影 + 最后上报时间（不对整卡降透明度，保证文字对比度）；长名称原生 `title` 回退。
- **表格视图**：奶油内凹表头、圆角表格卡、行悬浮暖杏色高亮、在线/离线状态与最后上报时间；与卡片视图共用同一套令牌。
- **详情页**：软质页头卡片（标题 + 8 位短 UUID 胶囊，完整 UUID 在 `title`）+ 4 个大型四色环形仪表（总流量无配额时环内显示累计流量，下方显示 ↑/↓ 累计）+ 内凹信息网格 + 圆角服务器列表侧栏（链接行动色）+ 软影图表卡片与胶囊工具控件。
- **图表与文案**：默认图表标题走 i18n key（5 语言：CPU 使用率 / 内存 / 磁盘 / 网络 / 延迟），用户自定义标题原样保留；加载页移除官方随机彩蛋文案，仅保留 `loading` 翻译。
- **404 / 加载页**：同一套暖奶油渐变背景上的居中软质卡片；404 大号陶土杏橙粗体、暖深棕提示文案与暖杏橙胶囊返回按钮；加载卡片 28px 圆角软影。
- **对比度**：按 WCAG AA 校验，首页/表格/详情/404 × 浅色/深色 + 移动首页/详情共 10 次全页文本扫描 0 违规，最差通过项 5.03（404 深色返回按钮；首页最低 5.19）；探针支持 linear-gradient 背景求均值、Radix 分段控件选中指示块与 placeholder 扫描，结果见 `scripts/contrast-probe-soft.js`、`docs/contrast-evidence-v1.3.0-20261218.json`。
- **流量配额**：KPI 只聚合有配额在线节点，并复用 `computeTrafficQuotaUsed` 按各节点 `traffic_limit_type`（sum/max/min/up/down）计算；详情页与卡片口径一致；<10% 保留 1 位小数。
- **动效**：环形弧与细进度条 0.65–0.7s 缓动；`prefers-reduced-motion` 关闭装饰过渡。

## 后台 managed 配置（`komari-theme.json`，共 8 键）

- `brandTitle`：可选顶栏标题，覆盖面板站点名，留空使用站点名
- `appearanceDefault`：`system,light,dark`（默认 `system`）
- `defaultViewMode`：`grid,table`（默认 `grid`）
- `mainContentWidth`：最大宽度（vw，默认 100，内容区上限 1400px）
- `showIpTagsInCard`：卡片显示 IP 标签（默认 `true`）
- `showServerListInDetails`：详情页显示服务器列表（默认 `true`）
- `offlineServerPosition`：`First,Keep,Last`（默认 `Last`）
- `customFooterHtml`：自定义页脚 HTML（默认空）

## 开发与构建

- 设计令牌：`src/soft-ui-tokens.css`（独立文件，**先于** `global.css` 引入，避免 Tailwind v4 吞掉 `:root` 变量）
- 主题覆盖：`src/soft-ui.css`（在 `@radix-ui/themes/styles.css` 之后引入）
- 主题组件：`src/components/SoftUI.tsx`（`RingGauge` / `SoftKpiRings` / `SoftNodeGauges` / `SoftDetailGauges`）、`src/components/SoftThemeBridge.tsx`（默认外观）、`src/utils/softMetrics.ts`（KPI 聚合）
- 接线：`src/main.tsx`、`src/pages/_layout.tsx`、`src/components/NavBar.tsx`、`src/pages/Index.tsx`、`src/components/Node.tsx`、`src/components/PriceTags.tsx`、`src/components/NodeTable.tsx`、`src/pages/instance/index.tsx`、`src/pages/404.tsx`
- 构建：`npx tsc -b` + `npm run build`（产物在 `dist/`）；主题包根结构为 `komari-theme.json` + `preview.png` + `dist/`
- 包内 `<title>Komari Monitor</title>` 与 `A simple server monitor tool.` 保留原样，不含 `.map`

## 实测摘要

- v1.1.0：按返修单 6 条完成——暖奶油浮雕层次、环形仪表轨道/彩弧加粗与数字放大、顶部状态条压缩 + KPI 降高、节点卡价格/到期合并与 OS 弱化及数据行虚线分隔、内凹搜索与凸起分段控件（含深色选中块）、pastel 图标芯片与在线绿增强
- v1.2.0：落实晨光奶油配色补充（四色环、渐变描边、iOS 蓝行动色）
- v1.3.0：按样图统一配色重调——亮奶白卡片 + 暖奶油燕麦底、低饱和杏橙/鼠尾草/雾蓝/灰紫四分类色、同色浅 tint 环轨、暖陶土杏橙行动色替换冷蓝、去掉彩虹描边与冷粉灰光晕，阴影回归统一暖棕柔影
- `tsc -b` 0 错、`npm run build` 退出码 0；`npm run test:soft` 7 组通过（流量 max/sum/无配额/无数据聚合、PriceTags price=0 的 V4/V6、compact 价格/到期告警/V4/V6 SSR 渲染）
- 桌面 1600×900 / 1440×900 / 移动 390×844：`scrollWidth == clientWidth`，无横向溢出；KPI 卡片高约 173px（1600×900），顶部胶囊条高 38px（桌面），移动 2×2 紧凑块高约 101px 且四项全部在视口内
- 全页对比扫描：首页/表格/详情/404 浅深色 + 移动首页/详情共 10 次 sweep，全部 0 违规，最差通过项 5.03；合成离线卡片浅/深与离线表格行额外扫描 0 违规
- 验收对比截图：`screenshots/compare-reference-desktop.png`（2492×789）、`screenshots/compare-reference-mobile.png`（1590×958），与 `reference.webp` 同屏对照（截图随 Release 截图 zip 分发，`screenshots/` 不入源码树）
- 后台默认值接线（v1.0.0 已验证并恢复 `''` / `system` / `grid`；v1.3.0 未改 managed 键集合与 schema）
- 离线真实样本当前未出现（6/6 在线）；离线灰化去饱和 + 降影 + 最后上报时间已接线并用合成离线态扫描，未取得真实离线节点截图

## License

MIT
