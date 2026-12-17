# 交互式电子维修学习中文网站

## 开发

```bash
npm install   # prepare 会自动生成 .cloudflare/types（已 gitignore）
npm run dev
```

`npm run generate-types` 可随时重新生成 Worker 运行时类型；`tsconfig.json` 依赖该输出。

## 10 大交互式知识点分页
1. **基础参数与封装**
   - [awg-wire.astro](src/pages/topics/awg-wire.astro)：AWG 1–30 完整线径、截面积、每米电阻、额定/最大/熔断参考电流速查表，内置导线压降、发热功耗与载流安全实时计算器。
   - [led-specs.astro](src/pages/topics/led-specs.astro)：红外、红、橙、黄、普绿、翠绿、蓝、白、紫光 LED 正向压降与电流对照，支持发光颜色预览与 E24 限流电阻/封装选型计算。
   - [packages.astro](src/pages/topics/packages.astro)：TO-220、TO-263(D²PAK)、TO-252(DPAK)、DIP、SOP-8、SOT-23 交互式封装图鉴、引脚定义、热阻与拆焊代换要点。
2. **功率器件与光耦**
   - [mos-vs-igbt.astro](src/pages/topics/mos-vs-igbt.astro)：母线电压/电流/开关频率交互工况模拟器，对比导通压降、拖尾电流与万用表离线检测法。
   - [el817-vs-tlp521.astro](src/pages/topics/el817-vs-tlp521.astro)：CTR 分档裕量计算器，详细对比耐压、响应速度、直接代换原则与光耦老化检测。
3. **电源拓扑与磁性元件**
   - [transformer-magnetics.astro](src/pages/topics/transformer-magnetics.astro)：励磁电感 `Lm` 与漏感 `Lk` 等效模型图解、漏感功耗交互模拟，以及 LCR 电桥开路/短接实测区分法。
   - [rcd-snubber.astro](src/pages/topics/rcd-snubber.astro)：反激 RCD 钳位电阻 `Rs`、电容 `Cs`、吸收功率与 MOS 峰值耐压计算器，附电路原理与常见炸机排查。
   - [topologies.astro](src/pages/topics/topologies.astro)：反激、正激、推挽、LLC 谐振四种拓扑交互切换与原理框图对比，含功率范围、开关管应力与维修重点。
4. **经典芯片与反馈计算**
   - [tl431-calculator.astro](src/pages/topics/tl431-calculator.astro)：`Vout ↔ R1/R2` 双向互动计算器（支持 5V/12V/19V/24V/48V 一键预设、E24 标准阻值匹配、分压电流与 36V 耐压校验）。
   - [555-timer.astro](src/pages/topics/555-timer.astro)：无稳态与单稳态模式交互实验室，实时计算频率、占空比、高低电平时间并动态绘制示波器方波与电容充放电曲线。

## 网站架构与可扩展设计
- **统一专题注册中心**：[topics.ts](src/data/topics.ts) 按四大分类管理所有专题，后续新增页面只需在此注册条目并在 `src/pages/topics/` 新建对应 `.astro` 页面，即可自动同步到主页目录、搜索过滤、侧边栏导航和上下篇翻页。
- **共享布局与样式**：[BaseLayout.astro](src/layouts/BaseLayout.astro)、[TopicLayout.astro](src/layouts/TopicLayout.astro) 与 [global.css](src/styles/global.css)。
- **可扩展主页**：[index.astro](src/pages/index.astro) 支持关键词即时检索与分类筛选，并在各分类网格及底部预留了扩展页面槽位。