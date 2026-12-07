/* ============================================================
   知音 AI — 匹配引擎
   - 本地规则匹配（永远可用的兜底）
   - analyze()：优先调用服务端 /api/jd-match，失败则本地兜底
   ============================================================ */

const DIMENSIONS = [
  {
    key: "skills",
    label: "技术栈",
    weight: 0.4,
    keywords: [
      "Python", "JavaScript", "TypeScript", "Flask", "FastAPI", "Django",
      "React", "Vue", "Node.js", "LangChain", "Pandas", "NumPy", "Matplotlib",
      "Scrapy", "Selenium", "Playwright", "RAG", "LLM", "NLP", "机器学习",
      "深度学习", "Transformer", "OpenAI", "ChatGLM", "GPT", "Prompt",
      "向量数据库", "Embedding", "MCP", "Dify", "Agent", "智能体",
      "Prompt Injection", "OWASP", "MySQL", "SQLite", "MongoDB", "PostgreSQL",
      "Redis", "Docker", "Kubernetes", "Linux", "Shell", "AutoGen",
      "Claude Code", "MediaPipe", "KNN", "FAISS", "爬虫", "数据清洗",
      "特征工程", "可视化", "大模型", "微调", "推理", "全栈", "后端", "前端",
    ],
  },
  {
    key: "experience",
    label: "项目经验",
    weight: 0.3,
    keywords: [
      "绿盟", "天元实验室", "AI 安全", "红队", "众测", "攻防", "漏洞",
      "大模型安全", "AISS", "字节", "抖音", "校园", "活动运营", "黑客松",
      "知识问答", "向量检索", "语料", "姿态识别", "动作评分", "DTW",
      "MediaPipe", "论文", "IEEE", "知识管理", "产品设计", "安全研究",
    ],
  },
  {
    key: "education",
    label: "教育背景",
    weight: 0.15,
    keywords: [
      "北京邮电大学", "北邮", "软件工程", "本科", "学士", "GPA", "奖学金",
      "国家励志", "数学建模", "优秀毕业设计", "专业排名", "科班",
    ],
  },
  {
    key: "soft",
    label: "软实力",
    weight: 0.15,
    keywords: [
      "产品", "运营", "团队协作", "沟通", "写作", "分享", "演讲",
      "活动策划", "项目管理", "独立开发", "创新", "自驱", "学习能力", "协调",
    ],
  },
];

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matches(jdLower, kw) {
  const kwLower = kw.toLowerCase();
  // 含中文的关键词：去空格后做子串匹配（兼容 "AI 安全" vs "AI安全"）
  if (/[一-鿿]/.test(kw)) {
    const a = jdLower.replace(/\s+/g, "");
    const b = kwLower.replace(/\s+/g, "");
    return a.includes(b);
  }
  // 纯 ASCII 关键词：按词边界匹配，避免 "git" 命中 "digital" 之类误报
  return new RegExp("\\b" + escapeRe(kwLower) + "\\b").test(jdLower);
}

function countHits(jdLower, keywords) {
  return keywords.filter((kw) => matches(jdLower, kw));
}

function verdictFor(overall) {
  if (overall >= 80) return "是，值得聊聊。";
  if (overall >= 60) return "契合度不错，值得聊聊。";
  if (overall >= 40) return "有交集，可以聊聊看。";
  return "交集有限，但可以再聊。";
}

function buildLocalMessage(overall, dims, meta) {
  const skills = dims.find((d) => d.key === "skills");
  const exp = dims.find((d) => d.key === "experience");
  const edu = dims.find((d) => d.key === "education");

  const greet = meta.name ? `Hi ${meta.name}，` : "您好，";
  let rolePart = "";
  if (meta.role && meta.company) rolePart = `看到您在为「${meta.company}」招「${meta.role}」，`;
  else if (meta.role) rolePart = `看到您在招「${meta.role}」，`;
  else if (meta.company) rolePart = `看到「${meta.company}」的岗位，`;

  let body = "";
  if (skills.hits.length > 0) {
    body = `这份 JD 里提到的 ${skills.hits.slice(0, 3).join("、")}，正是我日常在用的方向。`;
  }
  if (exp.hits.length > 0) {
    body += `我此前在绿盟科技天元实验室做 AI 安全、在字节做校园运营，${exp.hits[0]} 相关的经历也能对上。`;
  }
  if (edu.hits.length > 0) {
    body += " 我是北邮软件工程科班出身，基本功比较扎实。";
  }
  if (!body) {
    body = "虽然 JD 里的关键词和我现有方向重叠不多，但工程、数据、AI 这些底层能力是相通的。";
  }

  const close =
    overall >= 60
      ? "不敢说十全十美，但如果你愿意，我很乐意就具体的点再展开聊聊。"
      : "如果你愿意给我一个机会，我可以具体说说我能为这个岗位带来什么。";

  return `${greet}${rolePart}${body}${close}`;
}

export function localMatch(jd, meta) {
  const jdLower = jd.toLowerCase();
  const dimensions = DIMENSIONS.map((d) => {
    const hits = countHits(jdLower, d.keywords);
    const score = Math.min(100, 20 + hits.length * 14);
    return { key: d.key, label: d.label, score, hits };
  });
  const overall = Math.round(
    dimensions.reduce((sum, d, i) => sum + d.score * DIMENSIONS[i].weight, 0)
  );
  return {
    overall,
    verdict: verdictFor(overall),
    dimensions: dimensions.map(({ key, label, score }) => ({ key, label, score })),
    message: buildLocalMessage(overall, dimensions, meta),
    engine: "local",
  };
}

export async function analyze(jd, meta) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const res = await fetch("/api/jd-match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jd, meta }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        const data = await res.json();
        if (
          data &&
          typeof data.overall === "number" &&
          Array.isArray(data.dimensions) &&
          typeof data.message === "string"
        ) {
          return { ...data, verdict: data.verdict || verdictFor(data.overall), engine: "llm" };
        }
      }
    }
  } catch {
    // 服务端不可用，落入本地兜底
  }
  return localMatch(jd, meta);
}
