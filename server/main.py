"""知音 AI 后端服务：POST /api/jd-match"""
import logging
import time
from collections import defaultdict, deque

from fastapi import FastAPI, HTTPException, Request

from config import RATE_LIMIT, RATE_WINDOW_SECONDS
from llm import analyze
from schemas import MatchRequest, MatchResponse, ViewsResponse
from views import increment

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("zhiyin")

app = FastAPI(title="zhiyin-ai", version="1.0.0")

# 内存滑动窗口限流（单进程部署即可）
_hits: dict[str, deque] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def _allow(ip: str) -> bool:
    now = time.monotonic()
    window = _hits[ip]
    while window and window[0] <= now - RATE_WINDOW_SECONDS:
        window.popleft()
    if len(window) >= RATE_LIMIT:
        return False
    window.append(now)
    return True


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.post("/api/views", response_model=ViewsResponse)
async def views() -> ViewsResponse:
    return ViewsResponse(views=increment())


@app.post("/api/jd-match", response_model=MatchResponse)
async def jd_match(req: MatchRequest, request: Request) -> MatchResponse:
    if not _allow(_client_ip(request)):
        raise HTTPException(status_code=429, detail="请求太频繁，请稍后再试")

    try:
        return await analyze(req.jd, req.meta)
    except Exception:
        # 模型不可用时返回 502，前端会自动回退到本地规则兜底
        logger.exception("LLM 调用失败")
        raise HTTPException(status_code=502, detail="模型服务暂不可用") from None
