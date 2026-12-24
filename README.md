# 交互式电子维修学习中文网站

## 开发

```bash
npm install   # prepare 会自动生成 .cloudflare/types（已 gitignore）
npm run dev
```

`npm run generate-types` 可随时重新生成 Worker 运行时类型；`tsconfig.json` 依赖该输出。

## 18 大交互式知识点分页 + 外部专题
1. **基础**
   - [awg-wire.astro](src/pages/topics/awg-wire.astro)：AWG 1–30 完整线径、截面积、每米电阻、额定/最大/熔断参考电流速查表，内置导线压降、发热功耗与载流安全实时计算器。
   - [led-specs.astro](src/pages/topics/led-specs.astro)：红外、红、橙、黄、普绿、翠绿、蓝、白、紫光 LED 正向压降与电流对照，支持发光颜色预览与 E24 限流电阻/封装选型计算。
   - [packages.astro](src/pages/topics/packages.astro)：TO-220、TO-263(D²PAK)、TO-252(DPAK)、DIP、SOP-8、SOT-23 交互式封装图鉴、引脚定义、热阻与拆焊代换要点。
   - [battery-soc.astro](src/pages/topics/battery-soc.astro)：锂离子、磷酸铁锂、铅酸、镍氢、碱性五种体系 OCV-SOC 曲线切换，拖动电压实时估算剩余电量，附静置/带载测量与安全红线要点。
   - [smd-code-reader.astro](src/pages/topics/smd-code-reader.astro)：贴片电阻 3 位/4 位/E96 字母码与电容 3 位码、p/n/u 标注的双向解码器，另有直插色环电阻 4/5/6 环识别：输入丝印或色环反查阻值容值，输入数值反查标准代码与色环，附对照表与在路测量要点。
2. **元件**
   - [mos-vs-igbt.astro](src/pages/topics/mos-vs-igbt.astro)：母线电压/电流/开关频率交互工况模拟器，对比导通压降、拖尾电流与万用表离线检测法。
   - [el817-vs-tlp521.astro](src/pages/topics/el817-vs-tlp521.astro)：CTR 分档裕量计算器，详细对比耐压、响应速度、直接代换原则与光耦老化检测。
   - [tl431-calculator.astro](src/pages/topics/tl431-calculator.astro)：`Vout ↔ R1/R2` 双向互动计算器（支持 5V/12V/19V/24V/48V 一键预设、E24 标准阻值匹配、分压电流与 36V 耐压校验）。
   - [555-timer.astro](src/pages/topics/555-timer.astro)：无稳态与单稳态模式交互实验室，实时计算频率、占空比、高低电平时间并动态绘制示波器方波与电容充放电曲线。
3. **电源**
   - [ac-dc-rectify.astro](src/pages/topics/ac-dc-rectify.astro)：220VAC 国标电压范围（GB/T 12325，+7%/−10% → 198~235.4V）与桥式整流 + 电容滤波互动计算器，实时输出峰值、纹波、电容耐压选型与变压器二次侧参考，附波形图解与维修要点。
   - [transformer-magnetics.astro](src/pages/topics/transformer-magnetics.astro)：励磁电感 `Lm` 与漏感 `Lk` 等效模型图解、漏感功耗交互模拟，以及 LCR 电桥开路/短接实测区分法。
   - [rcd-snubber.astro](src/pages/topics/rcd-snubber.astro)：反激 RCD 钳位电阻 `Rs`、电容 `Cs`、吸收功率与 MOS 峰值耐压计算器，附电路原理与常见炸机排查。
   - [topologies.astro](src/pages/topics/topologies.astro)：反激、正激、推挽、LLC 谐振四种拓扑交互切换与原理框图对比，含功率范围、开关管应力与维修重点。
   - **外部专题**：[反激式开关电源 - ICE2A265](https://flyback.relec.tech/)：以子卡片外链形式挂载到「电源」分类，新标签页打开（`topics.ts` 中 `externalUrl` 字段）。
   - [uc3842.astro](src/pages/topics/uc3842.astro)：UC3842/3843/3844/3845 系列 UVLO 与占空比对比、8 脚引脚图解，互动计算振荡频率 `f≈1.72/(RT·CT)`、电流取样电阻、启动电阻与 VCC 电容，附不起振/打嗝/炸机连锁排查。
   - [220v-led.astro](src/pages/topics/220v-led.astro)：220V AC 驱动红色 LED 指示灯的 5 种拓扑（电阻降压、半波整流、阻容降压、桥式滤波、变压器隔离）CircuitJS1 交互仿真浏览器，含参数对照表、`.circuitjs.txt` 下载与非隔离电路安全要点（电路文件在 [public/circuits/220v-led](public/circuits/220v-led/)）。
4. **ESP32**
   - [esp8266-vs-esp32.astro](src/pages/topics/esp8266-vs-esp32.astro)：内核/存储/无线/片内外设/功耗全维度对比表（支持按维度筛选），含迁移、启动配置脚与供电烧录维修要点。
   - [open-drain-vs-push-pull.astro](src/pages/topics/open-drain-vs-push-pull.astro)：推挽/开漏/线与电平转换三套可切换电路图解、核心对比表、I2C 上拉电阻互动计算器与 ESP32 GPIO 模式配置。

## 网站架构与可扩展设计
- **统一专题注册中心**：[topics.ts](src/data/topics.ts) 按四大分类管理所有专题，条目支持 `externalUrl` 外部专题外链；后续新增页面只需在此注册条目并在 `src/pages/topics/` 新建对应 `.astro` 页面，即可自动同步到主页目录、搜索过滤、侧边栏导航和上下篇翻页。
- **共享布局与样式**：[BaseLayout.astro](src/layouts/BaseLayout.astro)、[TopicLayout.astro](src/layouts/TopicLayout.astro) 与 [global.css](src/styles/global.css)。
- **头部工具栏**（右上角）：主页图标导航、全站搜索（Ctrl+K）与 GitHub 仓库图标
- **浮动宽度控件**（右下角悬浮，视口固定定位）：提供「流式 / 手动」双模式——页面载入默认**流式**（`max-width: 1320px` 流式布局）；手动模式按屏幕宽度百分比调整正文与页头宽度（50%–100%、步进 5%、默认 80%，手动值 localStorage 记忆）。拖动时控件自身不会随布局缩放移动。
- **可扩展主页**：[index.astro](src/pages/index.astro) 支持关键词即时检索与分类筛选，外部专题卡片自动以新标签页打开。
