"""环境配置：从环境变量读取，带安全默认值。"""
import os


def _int(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, str(default)))
    except ValueError:
        return default


def _float(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, str(default)))
    except ValueError:
        return default


ZHIPU_API_KEY = os.getenv("ZHIPU_API_KEY", "").strip()
ZHIPU_BASE_URL = os.getenv(
    "ZHIPU_BASE_URL", "https://open.bigmodel.cn/api/paas/v4"
).rstrip("/")
ZHIPU_MODEL = os.getenv("ZHIPU_MODEL", "glm-4-flash")

JD_MAX_LENGTH = _int("JD_MAX_LENGTH", 8000)
RATE_LIMIT = _int("RATE_LIMIT", 10)
RATE_WINDOW_SECONDS = _int("RATE_WINDOW_SECONDS", 60)
LLM_TIMEOUT_SECONDS = _float("LLM_TIMEOUT_SECONDS", 30.0)

VIEWS_FILE = os.getenv("VIEWS_FILE", "/app/data/views.txt")
