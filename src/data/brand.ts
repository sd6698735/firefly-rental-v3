export const BRAND_INFO = {
  nameCn: '荧野',
  nameEn: 'FIREFLY',
  fullTitle: '荧野 FIREFLY 影视器材租赁与视觉制片',
  location: '江苏省南京市江宁区',
  phone: '13879966220',
  wechatNote: '手机号同客服微信，支持微信内直接长按二维码或复制单号对接签约',
  assistantDailyRate: 800,
  serviceHours: '09:00 — 22:00（剧组早班/夜戏提前预约全天候出库）',
};

export interface PortfolioWork {
  id: string;
  tag: string;
  title: string;
  client: string;
  location: string;
  year: string;
  image: string;
  summary: string;
  gearUsed: string[];
  role: string;
}

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'work-cctv-shanghai',
    tag: '大型商业演播 · 设备整包供应',
    title: '央视好物 · 上海站全案设备供应',
    client: '央视好物上海站制片组',
    location: '上海',
    year: '2025',
    image: './images/work-cctv.jpg',
    summary:
      '承担上海站大型直播与演播现场的批量摄制与重光器材整包调配。面对高强度连续直播节奏，全套多机位电影机、千瓦级主光矩阵与备用供电存储零故障稳定运行。',
    gearUsed: ['SONY FX6 多机位', 'FE PZ 28-135G', '神牛 M1200bi / M1000R', '图瑞斯承托系统'],
    role: '全案器材供应 / 现场设备助理护航',
  },
  {
    id: 'work-concert',
    tag: '大型巡回演唱会 · 远摄视觉',
    title: '万人体育场巡演超远射影像支持',
    client: '多家一线巡演粉丝应援站 & 视觉团队',
    location: '南京 / 上海 / 长三角',
    year: '2026',
    image: './images/work-concert.jpg',
    summary:
      '面向大型演唱会粉丝团与现场纪录团队提供批量大炮长焦与高感电影机。每套设备出库前均完成传感器清洁、固件校核与满电整备，保障每一场珍贵舞台瞬间锐利定格。',
    gearUsed: ['SONY FX3', 'FE 200-600G', 'FE 100-400GM', 'FE 70-200GM II', '印迹独脚架'],
    role: '批量大炮直租 / 档期极速调配',
  },
  {
    id: 'work-commercial',
    tag: '团队原创拍摄 · 先锋商业影像',
    title: '荧野自制 · 商业 TVC 与光影视觉实验',
    client: '荧野影像团队自制作品',
    location: '南京 · 荧野无影棚',
    year: '2026',
    image: './images/work-commercial.jpg',
    summary:
      '我们不只是器材仓库，更是一线实战创作者。从光学聚光塑形、动态布光编程到电影级色彩工作流，所有出库设备都经过我们自身商业项目的反复验证。',
    gearUsed: ['SONY FX6', 'FE C 16-35 T3.1G', '神牛 BP85 光学聚光', 'PavoTube II 15C'],
    role: '导演 / 摄影指导 / 灯光设计',
  },
];

export const TRUST_PILLARS = [
  {
    index: '01',
    title: '大项目实战背书',
    subtitle: 'CCTV & CREW VERIFIED',
    desc: '曾服务「央视好物·上海站」等高规格大型演播项目，熟悉剧组通告节奏与批量出库全流程管控。',
  },
  {
    index: '02',
    title: '800元/天 助理随行免押',
    subtitle: 'TECH ASSISTANT · ZERO DEPOSIT',
    desc: '选配荧野专业设备助理随行跟组，全程负责器材装卸、布光协助与参数指导，直接免除全额押金。',
  },
  {
    index: '03',
    title: '批量选型 · 持续扩库',
    subtitle: 'BULK READY · EXPANDING VAULT',
    desc: '当前在线价目表收录 103 项常备主力型号，库房仍在持续扩容中；未列出的定制机型可直连客服调配。',
  },
  {
    index: '04',
    title: '透明合作 · 清晰直签',
    subtitle: 'FAIR & CLEAR AGREEMENT',
    desc: '报价清晰、流程坦诚。我们把客户视为并肩创作的伙伴，所有约定平等透明，让精力纯粹回归画面本身。',
  },
];
