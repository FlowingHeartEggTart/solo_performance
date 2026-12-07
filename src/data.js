import { FiUser, FiCode, FiFolder, FiClock, FiActivity, FiMail } from "react-icons/fi";
import internshipImg from "/internship.jpg";
import bytedanceImg from "/bytedance-internship.jpg";
import hyroxImg from "/sport/hyrox.jpg";
import skiing1Img from "/sport/skiing-1.jpg";
import skiing2Img from "/sport/skiing-2.jpg";
import yogaImg from "/sport/yoga.jpg";
import runningImg from "/sport/running.jpg";
import hackathonImg from "/life/hackathon.jpg";
import graduation2Img from "/life/graduation-2.jpg";
import graduationImg from "/life/graduation.jpg";
import studyingImg from "/life/studying.jpg";
import agentMeetupImg from "/life/agent-meetup.jpg";
import pairCodingImg from "/life/pair-coding.jpg";
import codingImg from "/life/coding.jpg";
import tsinghuaAiTaImg from "/life/tsinghua-ai-ta.jpg";
import hackathonAward1Img from "/life/hackathon-award-1.jpg";
import hackathonWorkImg from "/life/hackathon-work.jpg";
import hackathonCodingImg from "/life/hackathon-coding.jpg";
import hackathonDesignImg from "/life/hackathon-design.jpg";
import hackathonAward2Img from "/life/hackathon-award-2.jpg";

export const NAV_ITEMS = [
  { label: "about", href: "#about", icon: FiUser, aria: "关于我" },
  { label: "skills", href: "#skills", icon: FiCode, aria: "技能" },
  { label: "projects", href: "#projects", icon: FiFolder, aria: "项目" },
  { label: "xp", href: "#experience", icon: FiClock, aria: "经历" },
  { label: "life", href: "#life", icon: FiActivity, aria: "生活" },
  { label: "contact", href: "#contact", icon: FiMail, aria: "联系" },
];

export const SKILL_CATEGORIES = [
  {
    file: "languages.py",
    title: "语言与框架",
    tags: [
      "Python",
      "JavaScript",
      "Flask",
      "FastAPI",
      "LangChain",
      "React",
      "Node.js",
    ],
  },
  {
    file: "data.ts",
    title: "数据处理",
    tags: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Regex",
      "数据清洗",
      "特征提取",
      "可视化分析",
    ],
  },
  {
    file: "ai.h",
    title: "AI 与 NLP",
    tags: [
      "RAG",
      "LLM",
      "OpenAI API",
      "ChatGLM",
      "GPT-4",
      "文本向量化",
      "Prompt 优化",
    ],
  },
  {
    file: "security.rs",
    title: "智能体与安全",
    tags: [
      "MCP 协议",
      "Skills 机制",
      "LangChain",
      "Dify",
      "Prompt Injection",
      "Agent 越权",
      "OWASP LLM Top 10",
    ],
  },
  {
    file: "db.sql",
    title: "数据库",
    tags: ["MySQL", "SQLite", "MongoDB", "PostgreSQL", "数据建模", "索引优化"],
  },
  {
    file: "deploy.yaml",
    title: "部署与工具",
    tags: [
      "Linux",
      "Docker",
      "Git",
      "AutoGen",
      "Claude Code",
      "CentOS",
      "Ubuntu",
    ],
  },
];

// Radar chart dimensions: AI, Security, Engineering, Data, Systems
export const RADAR_DIMS = [
  { key: "AI", level: 85, color: "#00e676" },
  { key: "安全", level: 70, color: "#64b5f6" },
  { key: "工程", level: 80, color: "#ff79c6" },
  { key: "数据", level: 75, color: "#ffb86c" },
  { key: "系统", level: 65, color: "#bd93f9" },
];

export const PROJECTS = [
  {
    period: "2024.12 — 2025.03",
    title: "暖核洞察",
    role: "AI 数据与模型开发负责人",
    desc: [
      "多源行业语料采集与清洗，Pandas/Regex 文本切分去噪，召回准确率提升约 30%",
      "基于 LangChain + FAISS 构建知识向量数据库，实现高效语义检索与问答召回",
      "LLM 语料构建与 Prompt 模板设计，优化问答结果一致性",
    ],
    tech: "LangChain · FAISS · Pandas · Regex · LLM",
  },
  {
    period: "2024.03 — 2025.01",
    title: "智析舞码视界",
    role: "AI 算法与数据负责人",
    desc: [
      "主导动作评分核心算法研发，构建从姿态采集到模型评估的端到端 AI 评分管线",
      "基于 MediaPipe 捕捉 33 关键点姿态，改进 DTW + Hausdorff + KNN 优化时序相似度",
      "设计「物理—一致性—美学」三层十维度评分体系，LLM 生成自动化动作评语",
      "Flask + SQL 数据管线，评分与教练一致性达 87%，论文成果已投 SCI",
    ],
    tech: "MediaPipe · DTW · KNN · Flask · LLM",
    link: "https://danceai.insight-inn.top/",
  },
  {
    period: "2024 — 2025",
    title: "书法知识问答 Bot",
    role: "Web 服务与数据接口",
    desc: [
      "论文《A Large Language Model-Powered Bot for Calligraphy Knowledge Q&A and Appreciation》",
      "已被 IEEE ICIPCA 2025 录用",
      "负责 Web 服务搭建与数据接口设计",
    ],
    tech: "IEEE ICIPCA 2025",
    link: "https://ieeexplore.ieee.org/document/11138117",
  },
  {
    period: "2025",
    title: "喂喂monster",
    role: "独立开发",
    desc: ["个人全栈项目，在线部署运行中"],
    link: "https://six-flame.vercel.app",
    tech: "Vercel · Full Stack",
  },
  {
    period: "2025",
    title: "知识客栈",
    role: "产品设计与开发",
    desc: ["AI 驱动的知识管理产品"],
    link: "https://www.insight-inn.top/",
    tech: "AI · Product Design",
  },
];

export const EDUCATION = [
  {
    title: "北京邮电大学",
    sub: "软件工程（全日制本科）",
    period: "2024.09 — 2026.06",
    desc: [
      "主修：人工智能原理、机器学习、数据挖掘、移动应用开发、软件工程理论、计算机视觉、算法与数据结构、操作系统、计算机网络",
    ],
  },
  {
    title: "北京邮电大学世纪学院",
    sub: "软件工程（全日制本科） · GPA 4.4/5 · 专业第 2 名",
    period: "2022.09 — 2026.06",
    desc: [
      "国家励志奖学金（Top 2%）· 连续三年校一等奖学金 · 优秀毕业设计论文（学院排名第一）",
    ],
  },
];

export const WORK = [
  {
    title: "绿盟科技集团股份有限公司",
    sub: "实习研究员 · 能力中心 / 天元实验室 · 北京海淀",
    period: "2026.02 — 至今",
    desc: [
      "AISS 社区平台前端开发（React），负责案例管理员端组件设计与接口联调",
      "面向 AISS 社区撰写 AI 安全技术文章，涵盖攻击案例分析、前沿漏洞解读",
      "设计并实现基于 Python（Requests / BeautifulSoup / Playwright）的 AI 安全案例自动化采集脚本，减少人工采集时间 60%",
      "梳理 LLM 生态下智能体安全风险（Prompt Injection、MCP 组件攻击面），研读 OWASP LLM Top 10，参与内部红队技术框架建设",
      "参与 2026 大模型众测，完成模型与智能体基线测试，覆盖安全边界评估与异常行为记录",
    ],
    tech: "Python / JavaScript / React / PostgreSQL / Docker / Git / AutoGen / Claude Code",
    photo: internshipImg,
    link: "https://aiss.nsfocus.com",
    linkLabel: "AISS 安全社区平台",
  },
  {
    title: "北京字节跳动科技有限公司",
    sub: "活动运营实习生 · 抖音校园 · 北京海淀",
    period: "2026.04 — 2026.05",
    desc: [
      "负责「抖音 AI 创变者计划 2026」黑客松联赛北京海淀站策划与落地，遴选 80 人组成 25 支队伍",
      "协调多所北京高校资源与投资者完成选手招募与筛选，对接场地、导师、志愿者及评委资源",
      "现场分享个人 AI 开发实践经验与工具使用心得，助力参赛选手快速上手 AI 编程工具",
    ],
    link: "https://mp.weixin.qq.com/s/eszXGilEEBT10BNmTSxLeQ",
    linkLabel: "实习记录视频文章",
    photo: bytedanceImg,
  },
];

export const WRITING = {
  name: "CPU 烤蛋挞",
  slogan: "把复杂技术烤成酥软香甜的蛋挞",
  desc: "个人技术公众号。希望通过我的讲解，把复杂技术烤成酥软香甜的蛋挞——让每个人都能轻松消化。关注 AI 安全、LLM 应用、Agent 开发等前沿话题。",
  articles: [
    {
      title: "从给人看到给 Agent 用 | 社区的产品范式转换",
      url: "https://mp.weixin.qq.com/s/p7FpTwr06F3DIiCtmE0BDw",
      tag: "产品范式",
    },
    {
      title: "Trusted Output Assumption | AI Agent 安全的新视角",
      url: "https://mp.weixin.qq.com/s/vh2vME90jTZRXsaZSG6zgg",
      tag: "Agent 安全",
    },
  ],
};

export const HONORS = [
  { text: "全国大学生数学建模竞赛 北京赛区二等奖", highlight: true },
  { text: "国家励志奖学金 (Top 2%)", highlight: true },
  { text: "IEEE ICIPCA 2025 论文录用", highlight: true },
  { text: "优秀毕业设计论文 (学院排名第一)", highlight: true },
  { text: "第七届节能节水低碳减排竞赛 北京赛区二等奖", highlight: false },
  { text: "中国国际大学生创新大赛 北京赛区三等奖", highlight: false },
  { text: "全国大学生 C 语言程序设计大赛 三等奖", highlight: false },
  { text: "华北五省计算机应用大赛 三等奖", highlight: false },
  { text: "Intuition X S1 黑客松一等奖 (最佳创意奖)", highlight: false },
  { text: "She Code Lab 黑客松 扣子特别奖", highlight: false },
  { text: "腾讯云安全零界赛场 优胜奖", highlight: false },
  { text: "连续三年校一等奖学金", highlight: false },
  { text: "CET-4 通过", highlight: false },
  { text: "Datawhale 卓越社区贡献者", highlight: false },
];

export const LIFE_PHOTOS = [
  { src: hyroxImg, caption: "Hyrox", note: "混合体能赛" },
  { src: hackathonImg, caption: "黑客松", note: "现场" },
  { src: graduationImg, caption: "毕业", note: "合照" },
  { src: skiing1Img, caption: "滑雪", note: "Skiing" },
  { src: pairCodingImg, caption: "帮朋友改代码", note: "右1 Lyra" },
  { src: agentMeetupImg, caption: "Agent 交流会", note: "分享" },
  { src: yogaImg, caption: "瑜伽", note: "Yoga" },
  { src: hackathonAward1Img, caption: "黑客松", note: "获奖" },
  { src: tsinghuaAiTaImg, caption: "清华 AI+X", note: "助教" },
  { src: runningImg, caption: "跑步", note: "Running" },
  { src: codingImg, caption: "Coding", note: "写代码" },
  { src: hackathonWorkImg, caption: "黑客松", note: "作品" },
  { src: studyingImg, caption: "学习", note: "自习" },
  { src: skiing2Img, caption: "滑雪", note: "Skiing" },
  { src: hackathonCodingImg, caption: "黑客松", note: "Coding" },
  { src: graduation2Img, caption: "毕业", note: "学士服" },
  { src: hackathonAward2Img, caption: "黑客松", note: "获奖" },
  { src: hackathonDesignImg, caption: "黑客松", note: "设计" },
];
