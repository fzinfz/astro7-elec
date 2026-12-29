# 交互式电子维修学习中文网站

## 开发

```bash
npm install   # prepare 会自动生成 .cloudflare/types（已 gitignore）
npm run dev
```

`npm run generate-types` 可随时重新生成 Worker 运行时类型；`tsconfig.json` 依赖该输出。

## 网站架构与可扩展设计
- **统一专题注册中心**：[topics.ts](src/data/topics.ts) 按四大分类管理所有专题，条目支持 `externalUrl` 外部专题外链；后续新增页面只需在此注册条目并在 `src/pages/topics/` 新建对应 `.astro` 页面，即可自动同步到主页目录、搜索过滤、侧边栏导航和上下篇翻页。
- **共享布局与样式**：[BaseLayout.astro](src/layouts/BaseLayout.astro)、[TopicLayout.astro](src/layouts/TopicLayout.astro) 与 [global.css](src/styles/global.css)。
- **头部工具栏**（右上角）：主页图标导航、全站搜索（Ctrl+K）与 GitHub 仓库图标
- **浮动宽度控件**（右下角悬浮，视口固定定位）：提供「流式 / 手动」双模式——页面载入默认**流式**（`max-width: 1320px` 流式布局）；手动模式按屏幕宽度百分比调整正文与页头宽度（50%–100%、步进 5%、默认 80%，手动值 localStorage 记忆）。拖动时控件自身不会随布局缩放移动。
- **可扩展主页**：[index.astro](src/pages/index.astro) 支持关键词即时检索与分类筛选，外部专题卡片自动以新标签页打开。

## 电路仿真文件

CircuitJS1 电路以 XML（`<cir>` 格式）存放于 [public/circuits/](public/circuits/)，按专题分子目录；标签与属性说明见 [public/circuits/README.md](public/circuits/README.md)。页面通过 `startCircuitLink` 加载，并可下载供离线版 CircuitJS1 打开。
