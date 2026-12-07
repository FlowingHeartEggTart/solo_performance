"""知音 AI 核心逻辑：简历画像、Prompt 构造、智谱调用与结果解析。"""
import json
import re

import httpx

from config import ZHIPU_API_KEY, ZHIPU_BASE_URL, ZHIPU_MODEL, LLM_TIMEOUT_SECONDS
from schemas import Dimension, MatchMeta, MatchResponse

# 四个评分维度（key 与前端保持一致）
DIMENSIONS = [
    {"key": "skills", "label": "技术栈", "weight": 0.40},
    {"key": "experience", "label": "项目经验", "weight": 0.30},
    {"key": "education", "label": "教育背景", "weight": 0.15},
    {"key": "soft", "label": "软实力", "weight": 0.15},
]
WEIGHTS = {d["key"]: d["weight"] for d in DIMENSIONS}

# Lyra 的真实简历画像（模型只能基于此作答，禁止编造）
RESUME = """\
姓名：Lyra / 李影，base 北京。

【学历】
北京邮电大学 软件工程（全日制本科），GPA 4.4/5、专业第 2 名。
荣誉：国家励志奖学金（Top 2%）、连续三年校一等奖学金、优秀毕业设计（学院第一）、
全国大学生数学建模竞赛北京赛区二等奖、IEEE ICIPCA 2025 论文录用。

【工作经历】
- 绿盟科技集团（实习研究员 · 天元实验室，2026.02 至今）：AISS 社区平台前端开发（React）；
  撰写 AI 安全技术文章；基于 Python（Requests/BeautifulSoup/Playwright）做 AI 安全案例自动化采集；
  梳理 LLM 智能体安全风险（Prompt Injection、MCP 攻击面），研读 OWASP LLM Top 10；参与大模型众测。
- 北京字节跳动（活动运营实习生 · 抖音校园，2026.04–05）：策划落地「抖音 AI 创变者计划 2026」
  黑客松联赛，招募 80 人 25 队，对接高校/导师/评委资源。

【项目】
- 暖核洞察：LangChain + FAISS 向量检索 + LLM 问答，Pandas 语料清洗。
- 智析舞码视界：MediaPipe 姿态识别 + DTW/KNN 动作评分，Flask 数据管线，论文投 SCI。
- 书法知识问答 Bot：LLM 驱动的知识问答，IEEE ICIPCA 2025 录用。
- 喂喂 monster（全栈独立开发）、知识客栈（AI 知识管理产品）。

【技术栈】
Python、JavaScript、React、Node.js、Flask、FastAPI、LangChain、Pandas、NumPy、
RAG、LLM、Prompt 优化、MCP、Dify、MySQL、PostgreSQL、MongoDB、SQLite、
Linux、Docker、Git、AutoGen、Claude Code。

【软实力】
技术写作（公众号「CPU 烤蛋挞」）、AI 开发经验分享与演讲、活动运营与团队协作、独立全栈开发。
"""

SYSTEM_PROMPT = """\
你是「知音 AI」，帮候选人 Lyra（李影）评估与岗位 JD 的匹配度。

任务：读 HR 提供的 JD，结合下面提供的 Lyra 真实简历，给出匹配评估，
并以 Lyra 的第一人称写一段面向 HR 的自我推荐。

硬性规则：
1. 只依据提供的简历作答，绝不编造经历、技能、数据或成就。
2. 语气「谦虚但有底气」：不吹嘘，但对真实匹配点要自信肯定。
3. 对不匹配的地方坦诚，并给出正向、合理的解释，不硬凹。
4. 打分诚实：明显不匹配的维度给低分，不虚高。
5. 只返回一个 JSON 对象，不要输出任何多余文字、解释或 Markdown 代码块。

返回的 JSON 结构（严格遵守）：
{
  "dimensions": [
    {"key": "skills", "label": "技术栈", "score": 0到100的整数},
    {"key": "experience", "label": "项目经验", "score": 0到100的整数},
    {"key": "education", "label": "教育背景", "score": 0到100的整数},
    {"key": "soft", "label": "软实力", "score": 0到100的整数}
  ],
  "verdict": "一句话结论（是，值得聊聊。/ 契合度不错，值得聊聊。/ 有交集，可以聊聊看。/ 交集有限，但可以再聊。）",
  "message": "120~200字，Lyra 第一人称，面向 HR，谦虚但有底气，可引用 JD 具体关键词和简历具体经历"
}
"""


def build_prompt(jd: str, meta: MatchMeta) -> str:
    lines = ["【Lyra 的真实简历】", RESUME, "", "【HR 提供的岗位 JD】", jd]

    hr = []
    if meta.company:
        hr.append(f"公司：{meta.company}")
    if meta.role:
        hr.append(f"岗位：{meta.role}")
    if meta.name:
        hr.append(f"称呼：{meta.name}")
    if hr:
        lines += ["", "【HR 信息】"] + hr

    lines += ["", "请按系统要求评估，并返回 JSON。"]
    return "\n".join(lines)


def _extract_json(content: str) -> dict:
    text = re.sub(
        r"^```(?:json)?\s*|\s*```$", "", content.strip(), flags=re.MULTILINE
    ).strip()
    start, end = text.find("{"), text.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise ValueError("模型返回中未找到 JSON")
    return json.loads(text[start : end + 1])


def _to_int(value) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return 0


def _clamp(value: int, lo: int, hi: int) -> int:
    return max(lo, min(hi, value))


def _verdict_for(overall: int) -> str:
    if overall >= 80:
        return "是，值得聊聊。"
    if overall >= 60:
        return "契合度不错，值得聊聊。"
    if overall >= 40:
        return "有交集，可以聊聊看。"
    return "交集有限，但可以再聊。"


def normalize(data: dict) -> MatchResponse:
    """把模型输出归一化成稳定的响应结构，并保证四个维度齐全。"""
    raw_dims = {
        d.get("key"): d for d in data.get("dimensions", []) if isinstance(d, dict)
    }

    dims = []
    for spec in DIMENSIONS:
        raw = raw_dims.get(spec["key"], {})
        score = _clamp(_to_int(raw.get("score")), 0, 100)
        dims.append(Dimension(key=spec["key"], label=spec["label"], score=score))

    # 总分由四个维度加权得出，保证大数字与分维度条一致
    overall = round(sum(d.score * WEIGHTS[d.key] for d in dims))
    verdict = (data.get("verdict") or "").strip() or _verdict_for(overall)
    message = (data.get("message") or "").strip()
    if not message:
        raise ValueError("模型未返回 message")

    return MatchResponse(overall=overall, verdict=verdict, dimensions=dims, message=message)


async def call_zhipu(jd: str, meta: MatchMeta) -> dict:
    if not ZHIPU_API_KEY:
        raise RuntimeError("未配置 ZHIPU_API_KEY")

    payload = {
        "model": ZHIPU_MODEL,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": build_prompt(jd, meta)},
        ],
        "temperature": 0.6,
        "response_format": {"type": "json_object"},
    }
    headers = {
        "Authorization": f"Bearer {ZHIPU_API_KEY}",
        "Content-Type": "application/json",
    }
    url = f"{ZHIPU_BASE_URL}/chat/completions"

    async with httpx.AsyncClient(timeout=LLM_TIMEOUT_SECONDS) as client:
        resp = await client.post(url, json=payload, headers=headers)
        resp.raise_for_status()
        data = resp.json()

    content = data["choices"][0]["message"]["content"]
    return _extract_json(content)


async def analyze(jd: str, meta: MatchMeta) -> MatchResponse:
    return normalize(await call_zhipu(jd, meta))
