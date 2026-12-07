# 知音 AI 后端

作品集「岗位匹配」功能的后端：`POST /api/jd-match`，用智谱 GLM-4-Flash 评估 Lyra 与岗位 JD 的匹配度，返回匹配分 + 分维度 + 第一人称自我推荐。

## 结构

| 文件 | 职责 |
|---|---|
| `main.py` | FastAPI 应用、`/api/jd-match` 端点、内存限流、健康检查 |
| `llm.py` | 简历画像、Prompt 构造、智谱调用、结果解析与归一化 |
| `schemas.py` | 请求/响应 Pydantic 模型 |
| `config.py` | 环境变量配置（带默认值） |

## 接口契约

`POST /api/jd-match`

- 入参：`{ "jd": "岗位 JD 文本", "meta": { "company": "", "role": "", "name": "" } }`
- 出参：`{ "overall": 82, "verdict": "是，值得聊聊。", "dimensions": [{ "key": "skills", "label": "技术栈", "score": 90 }, ...], "message": "..." }`
- 错误：`429` 限流；`502` 模型不可用（前端自动回退本地规则兜底）

`GET /health` → `{"status": "ok"}`

## 本地运行

```bash
cd server
pip install -r requirements.txt
export ZHIPU_API_KEY=你的key      # Windows PowerShell: $env:ZHIPU_API_KEY="你的key"
uvicorn main:app --reload
```

## 部署（mv-server）

1. 把 `server/` 目录放到服务器 `/opt/jd-match/`。
2. 在 `/opt/nginx-proxy/.env` 写入 `ZHIPU_API_KEY=...`。
3. 在 `/opt/nginx-proxy/docker-compose.yml` 加 `jd-match` 服务（参考仓库根目录 `_deploy_compose.yml`）。
4. 把 `_deploy_nginx_lyra.conf` 里的 `/api/jd-match` 段同步进服务器挂载的 `nginx.conf`。
5. 构建并重启：`docker compose up -d --build jd-match`，然后 `nginx -t && nginx -s reload`。

## 环境变量

| 变量 | 默认 | 说明 |
|---|---|---|
| `ZHIPU_API_KEY` | 空（必填） | 智谱 API Key |
| `ZHIPU_MODEL` | `glm-4-flash` | 免费模型；新版可换 `glm-4-flash-250414` |
| `ZHIPU_BASE_URL` | `https://open.bigmodel.cn/api/paas/v4` | 智谱 OpenAI 兼容端点 |
| `JD_MAX_LENGTH` | `8000` | JD 长度上限 |
| `RATE_LIMIT` | `10` | 每 IP 每窗口最多请求次数 |
| `RATE_WINDOW_SECONDS` | `60` | 限流窗口（秒） |
| `LLM_TIMEOUT_SECONDS` | `30` | 模型调用超时（秒） |
