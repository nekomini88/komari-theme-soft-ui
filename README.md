# Komari Soft UI

暖奶油新拟态（Soft UI / Claymorphism）风格的 Komari Monitor 主题（v1.6.2 面板验证）。基于官方 React 前端 `komari-monitor/komari-web` fork，保留完整数据层、`/admin` 与 `/terminal`。

- 主题名：`Komari Soft UI`，short `SoftUI`，version `1.0.0`
- 风格：暖奶油底 `#F3EFE7`、卡片 `#FAF7F0`、大圆角 24–28px、双向柔影（左上白高光 + 右下暖灰影）、凹陷控件内阴影、pastel 色块圆角芯片、圆润无衬线字体与深棕文字
- 深色态：可选暖深棕新拟态（`html.dark` 覆盖整套令牌，不是简单反色）
- 环形仪表：首页 4 张 KPI 环形卡（CPU / 内存 / 磁盘 / 总流量）、服务器卡片 3 个紧凑环形仪表 + 细进度条、详情页 4 个大型资源环形仪表
- 素材：纯 CSS 实现，无外部图片/字体依赖；站点图标使用自有品牌 icon（`favicon.ico`、`assets/pwa-icon.webp`、`apple-touch-icon.png`）

## 功能

- **总览**：浮动圆角顶栏（品牌标题 + 在线状态胶囊 + 主题/语言/登录）；5 格内嵌 KPI 总览面板；4 张环形 KPI 卡（CPU 平均使用率 / 内存已用-总量 / 磁盘已用-总量 / 总流量-配额）；内凹搜索框与分段视图切换；圆角服务器卡片网格。
- **节点卡片**：3 个紧凑环形仪表（CPU 橙 / 内存 绿 / 磁盘 紫）+ 对应细进度条，细进度条与渐变弧同语义；流量配额仍显示官方细进度条；离线卡片降透明去饱和 + 最后上报时间；长名称原生 `title` 回退。
- **表格视图**：奶油内凹表头、圆角表格卡、行悬浮暖橙高亮、在线/离线状态与最后上报时间；与卡片视图共用同一套令牌。
- **详情页**：软质页头卡片（标题 + 8 位短 UUID 胶囊，完整 UUID 在 `title`）+ 4 个大型环形仪表（总流量无配额时环内显示累计流量，下方显示 ↑/↓ 累计）+ 内凹信息网格 + 圆角服务器列表侧栏 + 软影图表卡片与胶囊工具控件。
- **图表与文案**：默认图表标题走 i18n key（5 语言：CPU 使用率 / 内存 / 磁盘 / 网络 / 延迟），用户自定义标题原样保留；加载页移除官方随机彩蛋文案，仅保留 `loading` 翻译。
- **404 / 加载页**：同一套暖奶油渐变背景上的居中软质卡片；404 大号暖橙粗体、深棕提示文案与胶囊返回按钮；加载卡片 28px 圆角软影。
- **对比度**：按 WCAG AA 校验，首页/详情/表格/404 × 浅色/深色 + 移动首页/详情全部全页文本扫描 0 违规，最差通过项 ≥4.58；探针与逐项结果见 `scripts/contrast-probe-soft.js`、`docs/contrast-evidence-20261218.json`。
- **流量配额**：KPI 只聚合有配额在线节点，并复用 `computeTrafficQuotaUsed` 按各节点 `traffic_limit_type`（sum/max/min/up/down）计算；详情页与卡片口径一致。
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
- 主题组件：`src/components/SoftUI.tsx`（`RingGauge` / `SoftKpiRings` / `SoftNodeGauges` / `SoftDetailGauges`）、`src/components/SoftThemeBridge.tsx`（默认外观）
- 接线：`src/main.tsx`、`src/pages/_layout.tsx`、`src/components/NavBar.tsx`、`src/pages/Index.tsx`、`src/components/Node.tsx`、`src/components/NodeTable.tsx`、`src/pages/instance/index.tsx`、`src/pages/404.tsx`
- 构建：`npx tsc -b` + `npm run build`（产物在 `dist/`）；主题包根结构为 `komari-theme.json` + `preview.png` + `dist/`
- 包内 `<title>Komari Monitor</title>` 与 `A simple server monitor tool.` 保留原样，不含 `.map`

## 实测摘要

- `tsc -b` 0 错、`npm run build` 退出码 0（约 20s）
- `npm run test:soft`：6 组通过（流量 max/sum/无配额/无数据聚合、PriceTags price=0 的 V4/V6 SSR 渲染）
- 桌面 1440×1000 / 移动 390×844：`scrollWidth == clientWidth`，无横向溢出
- 全页对比扫描：首页/详情/表格/404 浅深色 + 移动首页/详情共 10 次 sweep，全部 0 违规
- 后台默认值接线（临时切换部署清单并复原）：`brandTitle`、`appearanceDefault=dark`、`defaultViewMode=table` 均生效；已恢复 `''` / `system` / `grid`
- RPC2 不可用：首页 KPI 显示 `—` 不再显示假 0；加载页 `scrollHeight == innerHeight` 无接缝/无滚动条
- 离线真实样本当前未出现（6/6 在线）；离线降透明 + 最后上报时间已接线，未取得真实离线节点截图

## License

MIT
