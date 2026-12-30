export interface Category {
  id: string;
  name: string;
  enName: string;
  description: string;
  accent: string; // CSS color token
}

export interface Topic {
  slug: string;
  title: string;
  shortTitle: string;
  categoryId: string;
  summary: string;
  tags: string[];
  interactiveType: string; // e.g., "计算器", "对比仿真", "图鉴", "波形模拟"
  difficulty: '基础' | '进阶' | '实战';
  order: number;
  externalUrl?: string; // 外部专题链接（存在时卡片/侧栏跳转站外）
}

export const CATEGORIES: Category[] = [
  {
    id: 'basics',
    name: '基础',
    enName: 'BASICS & PACKAGES',
    description: '线规载流、LED光电特性、封装识别、贴片阻容读数与电池电量-电压曲线',
    accent: '#38bdf8', // cyan
  },
  {
    id: 'devices',
    name: '元件',
    enName: 'POWER & OPTO',
    description: 'MOSFET/IGBT选型对比、光耦隔离反馈与代换检测、TL431基准稳压与555定时器互动计算',
    accent: '#34d399', // emerald
  },
  {
    id: 'magnetics',
    name: '电源',
    enName: 'TOPOLOGY & MAGNETICS',
    description: '变压器漏感励磁、RCD吸收尖峰、AC整流母线、UC3842 控制器与开关电源拓扑',
    accent: '#fbbf24', // amber
  },
  {
    id: 'esp32',
    name: 'ESP32',
    enName: 'ESP32 & MCU GPIO',
    description: 'ESP8266/ESP32 选型对比与 GPIO 开漏/推挽输出模式详解',
    accent: '#fb7185', // rose
  },
];

export const TOPICS: Topic[] = [
  {
    slug: 'awg-wire',
    title: 'AWG 1–30 线规速查与压降计算',
    shortTitle: 'AWG 1-30 线规表',
    categoryId: 'basics',
    summary: '覆盖 AWG 1 至 30 线径、截面积、每米电阻、底盘/束线额定电流与最大熔断电流，内置导线压降与发热计算器。',
    tags: ['线径', '截面积', '载流量', '压降计算'],
    interactiveType: '检索表 + 计算器',
    difficulty: '基础',
    order: 11,
  },
  {
    slug: 'led-specs',
    title: '不同颜色 LED 电压电流特性',
    shortTitle: 'LED 颜色与压降',
    categoryId: 'basics',
    summary: '红、黄、绿、蓝、白、紫及红外/贴片 LED 的正向压降 Vf、典型电流与限流电阻实时计算与发光预览。',
    tags: ['Vf压降', '限流电阻', '波长', '串联计算'],
    interactiveType: '颜色预览 + 计算器',
    difficulty: '基础',
    order: 12,
  },
  {
    slug: 'packages',
    title: '常见功率与 IC 封装图鉴',
    shortTitle: 'TO-220 / DPAK / DIP',
    categoryId: 'basics',
    summary: 'TO-220、TO-263(D²PAK)、TO-252(DPAK)、DIP、SOP 等封装引脚定义、散热焊盘、热阻与维修拆焊/代换要点。',
    tags: ['TO-220', 'D²PAK', 'DPAK', 'DIP', '散热'],
    interactiveType: '封装视图切换',
    difficulty: '基础',
    order: 13,
  },
  {
    slug: 'battery-soc',
    title: '常见电池电量 vs 电压曲线图鉴',
    shortTitle: '电池电量-电压曲线',
    categoryId: 'basics',
    summary: '锂离子、磷酸铁锂、钛酸锂、铅酸、镍氢、碱性电池的开路电压-电量（OCV-SOC）曲线，交互估算剩余电量，并附过充过放影响、铅酸串数电压互动计算、类型对比与车用尺寸速查。',
    tags: ['OCV-SOC', '钛酸锂', '浮充电压', '铅酸', '电量估算'],
    interactiveType: '曲线图鉴 + SOC估算',
    difficulty: '基础',
    order: 14,
  },
  {
    slug: 'smd-code-reader',
    title: '贴片电容 / 电阻读数器与代码速查',
    shortTitle: '贴片阻容读数器',
    categoryId: 'basics',
    summary: '贴片电阻 3 位/4 位/E96 字母码与电容 3 位码、p/n/u 标注的双向解码器，另有直插色环电阻 4/5/6 环识别：输入丝印或色环反查阻值容值，输入数值反查标准代码与色环，附对照表与在路测量要点。',
    tags: ['3位数代码', 'E96代码', '容值解码', '丝印反查', '色环识别'],
    interactiveType: '读数解码 + 反查',
    difficulty: '基础',
    order: 15,
  },
  {
    slug: 'mos-vs-igbt',
    title: 'MOSFET vs IGBT 核心对比与选型',
    shortTitle: 'MOS vs IGBT',
    categoryId: 'devices',
    summary: '从内部结构、导通压降、开关损耗与拖尾电流出发，交互对比不同电压/频率工况下的效率与万用表检测方法。',
    tags: ['Rds(on)', 'Vce(sat)', '拖尾电流', '选型','CircuitJS1'],
    interactiveType: '工况对比仿真',
    difficulty: '进阶',
    order: 21,
  },
  {
    slug: 'el817-vs-tlp521',
    title: 'EL817 vs TLP521 光耦详解与代换',
    shortTitle: 'EL817 vs TLP521',
    categoryId: 'devices',
    summary: '对比 CTR 电流传输比、耐压、响应速度与引脚兼容性，明确直接代换条件与电源反馈环路光耦故障排查。',
    tags: ['CTR分档', '光耦隔离', '代换原则', '检测'],
    interactiveType: '参数对比 + CTR计算',
    difficulty: '实战',
    order: 22,
  },
  {
    slug: 'tl431-calculator',
    title: 'TL431 精密稳压与互动计算器',
    shortTitle: 'TL431 互动计算器',
    categoryId: 'devices',
    summary: '内部 2.495V 基准原理、双向实时计算分压电阻 R1/R2 与输出电压 Vout，自动校验分压电流与阴极最小工作电流。',
    tags: ['2.495V基准', '分压计算', 'E24匹配', '检测'],
    interactiveType: '双向互动计算器',
    difficulty: '实战',
    order: 23,
  },
  {
    slug: '555-timer',
    title: '555 Timer IC 原理与交互实验',
    shortTitle: '555 定时器 IC',
    categoryId: 'devices',
    summary: '内部三个 5kΩ 分压器、比较器与 RS 触发器图解，无稳态/单稳态模式实时调节 R1/R2/C 观察频率、占空比与动态波形。',
    tags: ['无稳态', '单稳态', '占空比', '动态波形'],
    interactiveType: '实时波形实验室',
    difficulty: '基础',
    order: 24,
  },
    {
    slug: '220v-led',
    title: '220V AC + 红色 LED 指示灯电路仿真合集',
    shortTitle: '220V LED 指示灯仿真',
    categoryId: 'magnetics',
    summary: '市电 220V 驱动单颗红色 LED 指示灯的 5 种典型拓扑（电阻降压、半波整流、阻容降压、桥式滤波、变压器隔离）CircuitJS1 交互仿真 + 阻容降压互动计算器',
    tags: ['阻容降压', '电阻降压', '半波整流', 'X2安规电容', '隔离变压器', 'CircuitJS1'],
    interactiveType: 'CircuitJS1 仿真合集',
    difficulty: '实战',
    order: 30,
  },
  {
    slug: 'ac-dc-rectify',
    title: '220VAC 国标电压范围与整流 DC 互动计算器',
    shortTitle: '220VAC 整流 DC 计算器',
    categoryId: 'magnetics',
    summary: '国标 GB/T 12325 供电电压偏差范围（220V +7%/-10%），互动计算桥式整流加电容滤波后的直流母线电压、纹波与电容耐压选型。',
    tags: ['GB/T 12325', '桥式整流', '滤波电容', '纹波电压'],
    interactiveType: '互动电压计算器',
    difficulty: '实战',
    order: 31,
  },
  {
    slug: 'transformer-magnetics',
    title: '变压器漏感与励磁电感解析',
    shortTitle: '变压器漏感 / 励磁',
    categoryId: 'magnetics',
    summary: '理解励磁电感 Lm 与漏感 Lk 的物理模型、尖峰电压成因，以及电桥开路/短路实测区分与绕制工艺要点。',
    tags: ['Lm励磁', 'Lk漏感', '电桥测试', '尖峰'],
    interactiveType: '波形与能量模拟',
    difficulty: '进阶',
    order: 32,
  },
  {
    slug: 'rcd-snubber',
    title: 'RCD 尖峰吸收电路原理与计算',
    shortTitle: 'RCD 吸收电路',
    categoryId: 'magnetics',
    summary: '深入解析反激开关管关断尖峰抑制原理，交互计算钳位电阻 R、电容 C、功率损耗与维修常见烧毁故障。',
    tags: ['钳位电压', '漏感吸收', '功率损耗', '维修'],
    interactiveType: '参数计算 + 波形图',
    difficulty: '实战',
    order: 33,
  },
  {
    slug: 'topologies',
    title: '反激 vs 正激 vs 推挽 vs LLC 拓扑对比',
    shortTitle: '四大电源拓扑对比',
    categoryId: 'magnetics',
    summary: '横向对比四种主流开关电源拓扑的功率区间、磁芯复位、开关管应力、效率特点与常见维修故障定位。',
    tags: ['反激', '正激', '推挽', 'LLC谐振'],
    interactiveType: '拓扑切换图解',
    difficulty: '进阶',
    order: 34,
  },
  {
    slug: 'flyback-ice2a265',
    title: '反激式开关电源 - ICE2A265',
    shortTitle: 'ICE2A265 反激电源',
    categoryId: 'magnetics',
    summary: '基于 ICE2A265 的反激式开关电源完整拆解与参数互动演示。',
    tags: ['ICE2A265', '反激式', '外部专题', '互动演示'],
    interactiveType: '外部互动专题',
    difficulty: '实战',
    order: 35,
    externalUrl: 'https://flyback.relec.tech/',
  },
  {
    slug: 'uc3842',
    title: 'UC3842 电流型 PWM 控制器详解与计算',
    shortTitle: 'UC3842 PWM 控制器',
    categoryId: 'magnetics',
    summary: 'UC3842/3843/3844/3845 系列对比与 8 脚引脚图解，互动计算振荡频率 f=1.72/(RT·CT)、电流取样电阻、启动电阻与 VCC 电容，附典型炸机/打嗝故障排查。',
    tags: ['UVLO 16V/10V', 'RT/CT振荡', '电流取样', '启动电阻'],
    interactiveType: '引脚图鉴 + 参数计算',
    difficulty: '实战',
    order: 36,
  },
  {
    slug: 'mp2307',
    title: 'MP2307 3A 同步整流降压芯片详解与仿真',
    shortTitle: 'MP2307 降压仿真',
    categoryId: 'magnetics',
    summary: '基于 MP2307 Rev.1.9 数据手册，详解 4.75–23V 输入、3A/340kHz 同步整流 Buck 架构、8 脚定义与选型公式，附 PDF 第 1 页典型应用电路（3.3V/3A）CircuitJS1 交互仿真与反馈/电感计算器。',
    tags: ['同步降压', 'Buck', '340kHz', '0.925V基准', 'CircuitJS1'],
    interactiveType: 'CircuitJS1 仿真 + 计算器',
    difficulty: '实战',
    order: 37,
  },
  {
    slug: 'esp8266-vs-esp32',
    title: 'ESP8266 vs ESP32 选型对比',
    shortTitle: 'ESP8266 vs ESP32',
    categoryId: 'esp32',
    summary: '从内核、内存、无线连接、片内外设、功耗与开发生态横向对比 ESP8266 与 ESP32，给出不同应用场景下的选型与替代建议。',
    tags: ['ESP8266', 'ESP32', '选型对比', 'WiFi', '蓝牙'],
    interactiveType: '参数对比表',
    difficulty: '基础',
    order: 41,
  },
  {
    slug: 'open-drain-vs-push-pull',
    title: '输出 Pin：开漏 vs 推挽输出模式详解',
    shortTitle: '开漏 vs 推挽输出',
    categoryId: 'esp32',
    summary: '开漏（Open-Drain）与推挽（Push-Pull）输出级电路结构对比、电平转换与线与用法，结合 ESP32 GPIO 模式配置与上拉电阻选择。',
    tags: ['开漏输出', '推挽输出', '上拉电阻', '电平转换', 'GPIO'],
    interactiveType: '电路图解 + 对比',
    difficulty: '进阶',
    order: 42,
  },
];

export function getTopicsByCategory(categoryId: string): Topic[] {
  return TOPICS.filter((t) => t.categoryId === categoryId).sort((a, b) => a.order - b.order);
}

export function getTopicNeighbors(slug: string): { prev: Topic | null; next: Topic | null } {
  const sorted = [...TOPICS].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((t) => t.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? sorted[idx - 1] : null,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}
