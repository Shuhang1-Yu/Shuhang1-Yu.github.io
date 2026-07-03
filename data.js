// 个人学术主页内容配置文件
// 本文件已根据博士学位论文《基于 Q 学习的非线性系统自适应优化控制方法研究》整理。
// 日常维护时，主要修改本文件即可；上传到 GitHub 后网页会自动更新。

const SITE_DATA = {
  pageTitle: "Shuhang Yu | Academic CV",
  name: "于书航 / Shuhang Yu",
  title: "博士后助理研究员 · 控制科学与工程",
  affiliation: "清华大学 · 电机工程与应用电子技术系",
  photo: "assets/profile.jpg",

bio: "主要从事自适应动态规划、Q-learning、最优控制、深度学习、微分博弈以及未知非线性系统智能控制等方面的研究。围绕未知连续时间非线性系统的自适应优化控制问题，构建了基于 Q-learning 的模型自由自适应动态规划控制框架，相关成果在未知仿射/非仿射非线性系统、马尔可夫跳变系统主从博弈、有限时域混合 H2/H∞ 控制、模糊控制与事件触发控制等方向形成系统性研究。参与国家自然科学基金联合重点基金、国家重点研发计划“变革性技术关键科学问题”重点专项、国家自然科学基金创新研究群体项目等科研项目。在国内外学术期刊和会议发表 SCI/EI 检索论文 20 余篇；担任 IEEE Transactions on Cybernetics 和 IEEE Transactions on Automation Science and Engineering 等国际期刊及 CCDC和CAC 等学术会议审稿人。",

  links: [
    { label: "邮箱", value: "yushuhang_zdh@sina.com", url: "mailto:yushuhang_zdh@sina.com" }
  ],

researchInterests: [
  "Adaptive Dynamic Programming",
  "Q-learning",
  "Optimal Control",
  "Intelligent Control"
],

  publicationSummary: "研究成果主要聚焦于自适应动态规划、未知非线性系统最优控制及智能控制方法设计，涵盖微分博弈、混合 H2/H∞ 控制与事件触发控制等方向。",

  publications: [
{
      title: "Adaptive Optimal Control via Continuous-Time Q-Learning for Stackelberg–Nash Games of Uncertain Nonlinear Systems",
      authors: "Shuhang Yu, Huaguang Zhang, Zhongyang Ming, Jiayue Sun",
      venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems, 2024, 54(7): 4461–4470",
note: "中科院1区",
      url: "#"
    },
{
      title: "Predictor-Based Fuzzy Optimal Tracking Control With Enhanced Transient Estimation and Learning Performance for Nonlinear Systems",
      authors: "Shuhang Yu, Huaguang Zhang, Jiayue Sun, Xiaohui Yue",
      venue: "IEEE Transactions on Fuzzy Systems, 2025, 33(2): 1231–1240",
      note: "中科院1区",
      url: "#"
    },
    {
      title: "Optimal Control for Continuous-Time Unknown Nonlinear Affine Systems: A Q-Learning Approach",
      authors: "Shuhang Yu, Huaguang Zhang, Zhongyang Ming, Jiayue Sun",
      venue: "IEEE Transactions on Automation Science and Engineering, 2023, 21(4): 6519–6527",
note: "中科院2区",
      url: "#"
    },
    {
      title: "Optimal Time-Varying Q-Learning Algorithm for Affine Nonlinear Systems With Coupled Players",
      authors: "Huaguang Zhang, Shuhang Yu, Jiayue Sun, Mei Li",
      venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems, 2025, 55(10): 7037–7047",
note: "中科院1区",
         url: "#"
    },
    {
      title: "Reinforcement Learning-Based Fault-Tolerant Control for Output-Constrained Nonlinear Systems With Preassigned-Time Performance",
      authors: "Shuhang Yu, Huaguang Zhang, Jiayue Sun, Juan Zhang",
      venue: "IEEE Transactions on Circuits and Systems I: Regular Papers, 2025, 72(10): 6097–6107",
note: "中科院2区",
     note: "中科院2区",
      url: "#"
    },
    {
      title: "Stability Analysis of Delayed Recurrent Neural Networks Based on a Flexible Terminal Inequality",
      authors: "Shuhang Yu, Huaguang Zhang, Yuqing Yan, Yufeng Tian",
      venue: "IEEE Transactions on Circuits and Systems II: Express Briefs, 2024, 71(1): 316–320",
     note: "中科院2区",
      url: "#"
    },
    {
      title: "NN Based Adaptive FTC for Fractional-Order Time-Varying Delays System with Actuator Faults",
      authors: "Shuhang Yu, Huaguang Zhang, Jiayue Sun, Juan Zhang",
      venue: "Neurocomputing, 2025, 646(14): 130466",
      note: "中科院2区",
      url: "#"
    },
    {
      title: "Adaptive Fuzzy Control for T-S Fuzzy Fractional Order Nonautonomous Systems Based on Q-learning",
      authors: "Jiayue Sun, Yuqing Yan, Shuhang Yu",
      venue: "IEEE Transactions on Fuzzy Systems, 2024, 32(2): 388–397",
     note: "中科院1区",
      url: "#"
    },
    {
      title: "Self-Triggered Optimal Control for Unknown Nonlinear Random Power Systems With Markovian Switching",
      authors: "Zhongyang Ming, Huaguang Zhang, Shuhang Yu, Jiawei Ma",
      venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems, 2025, 55(3): 1647–1656",
      note: "中科院1区",
      url: "#"
    },
    {
      title: "Optimal Control for Fractional Order Nonlinear Systems Based on Adaptive Dynamic Programming",
      authors: "Yuqing Yan, Huaguang Zhang, Jiayue Sun, Shuhang Yu",
      venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems, 2025, 55(5): 3086–3097",
      note: "中科院1区",
      url: "#"
    },
  ],

  projects: [
    {
      title: "面向新能源消纳的数据-模型-知识混合驱动大电网智能调度理论与方法",
      role: "国家自然科学基金联合重点基金 · U23B20118 · 参与",
      description: "围绕新能源消纳背景下的大电网智能调度问题，探索数据驱动、模型机理与知识融合的智能优化方法。"
    },
    {
      title: "分布式信息能源系统的智能进化机理和设计",
      role: "国家重点研发计划“变革性技术关键科学问题”重点专项 · 2018YFA0702200 · 参与",
      description: "面向分布式信息能源系统，研究智能进化机理、协同设计与优化控制相关理论和方法。"
    },
    {
      title: "故障诊断与容错控制",
      role: "国家自然科学基金委员会国家创新研究群体科学基金重点项目 · 61621004 · 参与",
      description: "围绕复杂系统故障诊断、容错控制与智能控制理论开展相关研究。"
    }
  ],

  education: [
    {
      period: "2020.09 – 2025.10",
      title: "东北大学 · 控制科学与工程 · 工学博士",
      description: "师从张化光教授，研究方向为非线性系统的智能最优控制及其应用。"
    },
    {
      period: "2016.09 – 2020.06",
      title: "辽宁科技大学 · 自动化 · 工学学士",
      description: "本科阶段学习自动化专业基础理论与工程方法。"
    }
  ],

  honors: [
    "2021 年 12 月，东北大学优秀研究生干部",
    "2022 年 11 月，东北大学优秀研究生",
    "2023 年 6 月，东北大学优秀研究生干部",
    "2024 年 7 月，东北大学信息学院优秀学生共产党员"
  ]
};
