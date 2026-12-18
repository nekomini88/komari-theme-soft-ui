# Komari Soft UI

暖奶油 Soft UI / Claymorphism 风格的 Komari Monitor 主题（v1.6.2 面板验证）。基于官方 React 前端 `komari-monitor/komari-web` fork，保留完整数据层、`/admin` 与 `/terminal`。

- 主题名：`Komari Soft UI`　short：`SoftUI`　version：`1.4.0`
- 配色：页面底 `#EFE7DA`、卡片 `#F7F1E6`、内凹控件 `#EDE2D2`、环轨 `#E2D5C3`；主文字 `#2E241C`、次级 `#594A3E`、弱化 `#6A5C50`
- 晨光渐变：金黄 `#FFC65C` → 珊瑚橘 `#FF8A5B` → 薰衣草 `#B9B3D9`，用于卡片边缘蜜桃-粉蓝渐变描边与暖色光晕
- 点缀色：琥珀 `#F5B544` / 薄荷 `#BFE3DC` / 粉灰 `#E3CFC2` / 深青灰 `#356E82`
- 环形仪表四色：CPU 金黄（`#FFC65C → #F5B544`）、内存 薄荷绿（`#BFE3DC → #6FBFAE`）、磁盘 薰衣草（`#B9B3D9 → #9E94CC`）、总流量 珊瑚（`#FFB69E → #FF8A5B`）
- 行动色：iOS 蓝 `#0A84FF` 用于按钮、链接与焦点；实心按钮蓝渐变 `#0A64C8 → #0851A6` 配白字，链接文字 `#0A5DB8`
- 在线状态绿：点 `#2F9E57` / 胶囊底 `#C8ECD5` / 文字 `#155A33`
- 风格：24–28px 大圆角、透明硬描边、强化双向浮雕柔影（左上白高光 + 右下暖棕影）、内凹搜索与分段控件
- 深色态：暖深棕令牌（页面 `#1E1612`、卡片 `#2B2019` / `#34271E`、环轨 `#4E3D31`），四色环、渐变描边与行动蓝同步适配
- 素材：纯 CSS 实现，无外部图片/字体依赖；站点图标使用自有品牌 icon（`favicon.ico`、`assets/pwa-icon.webp`、`apple-touch-icon.png`）

## 功能

- **总览**：浮动圆角顶栏（品牌标题 + 在线状态胶囊 + 主题/语言/登录按钮）；顶部状态条桌面为单行浮雕胶囊（当前时间 / 当前在线 / 流量概览 / 网络速率 + 齿轮设置），移动端 2×2 紧凑小块四项全部可见；4 张带环形仪表的 KPI 卡；内凹搜索框与凸起分段视图切换；圆角服务器卡片网格。
- **节点卡片**：标题下价格/到期合并小字（≤7 天红 / ≤15 天橙告警色）、弱化 OS 行；3 个居中环形仪表（CPU 金 / 内存 薄荷 / 磁盘 薰衣草）+ 细进度条；底部总流量 / 配额 / 网络 / 运行时间以虚线分隔，配额类型本地化（如 `取最大(19.53 TB)`）；离线卡片灰化去饱和 + 降影 + 最后上报时间；长名称原生 `title`。
- **表格视图**：奶油内凹表头、圆角表格卡、行悬浮暖金高亮、在线/离线状态与最后上报时间；与卡片视图共用同一套令牌。
- **详情页**：软质页头卡片（标题 + 8 位短 UUID 胶囊，完整 UUID 在 `title`）+ 4 个大型四色环形仪表（总流量无配额时环内显示累计流量，下方显示 ↑/↓ 累计）+ 内凹信息网格 + 圆角服务器列表侧栏 + 软影图表卡片与胶囊工具控件。
- **仪表**：首页 KPI 环 104px、节点小环 84px、详情大环 128px；轨道 `#E2D5C3`，圆头渐变色弧 + 同色柔光，中心数字大号加粗。
- **对比度**：按 WCAG AA 校验，首页/表格/详情/404 浅色与深色 + 移动首页/详情共 10 次全页文本扫描 0 违规，最差通过项 5.03（首页搜索占位文字）。探针与证据见 `scripts/contrast-probe-soft.js`、`docs/contrast-evidence-v1.4.0-20261218.json`。
- **流量配额**：KPI 只聚合有配额在线节点，复用 `computeTrafficQuotaUsed` 按各节点 `traffic_limit_type`（sum/max/min/up/down）计算；详情页与卡片口径一致；<10% 保留 1 位小数。
- **404 / 加载页**：同一套暖奶油背景上的居中软质卡片；404 大号珊瑚粗体、深棕提示文案与 iOS 蓝胶囊返回按钮；加载卡片 28px 圆角软影与珊瑚色转圈。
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

- 设计令牌：`src/soft-ui-tokens.css`（独立文件，先于 `global.css` 引入）
- 主题覆盖：`src/soft-ui.css`（在 `@radix-ui/themes/styles.css` 之后引入）
- 主题组件：`src/components/SoftUI.tsx`（`RingGauge` / `SoftKpiRings` / `SoftNodeGauges` / `SoftDetailGauges`）、`src/components/SoftThemeBridge.tsx`、`src/utils/softMetrics.ts`
- 接线：`src/main.tsx`、`src/pages/_layout.tsx`、`src/components/NavBar.tsx`、`src/pages/Index.tsx`、`src/components/Node.tsx`、`src/components/PriceTags.tsx`、`src/components/NodeTable.tsx`、`src/pages/instance/index.tsx`、`src/pages/404.tsx`
- 构建：`npx tsc -b` + `npm run build`（产物在 `dist/`）；主题包根结构为 `komari-theme.json` + `preview.png` + `dist/`
- 测试：`npm run test:soft` 7 组（KPI 聚合、流量配额口径、PriceTags SSR 渲染）

## License

MIT
