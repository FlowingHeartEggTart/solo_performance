"""文件持久化的浏览量计数器（单进程足够）。"""
import os
import threading

from config import VIEWS_FILE

_lock = threading.Lock()


def _read() -> int:
    try:
        with open(VIEWS_FILE, encoding="utf-8") as f:
            return int(f.read().strip() or 0)
    except (FileNotFoundError, ValueError):
        return 0


def increment() -> int:
    """自增并返回最新浏览量（原子）。"""
    with _lock:
        count = _read() + 1
        directory = os.path.dirname(VIEWS_FILE)
        if directory:
            os.makedirs(directory, exist_ok=True)
        with open(VIEWS_FILE, "w", encoding="utf-8") as f:
            f.write(str(count))
        return count
