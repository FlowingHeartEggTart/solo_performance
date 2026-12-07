# 知音 AI — 岗位匹配功能

> 作品集站里给 HR 用的一个入口：贴岗位 JD → 知音 AI 用 Lyra 的真实经历回答「这个岗位，Lyra 是不是优秀候选人？」，给出匹配分 + 第一人称自我介绍。

## 定位与语气

- 对外名字：**知音 AI**
- 语气：第一人称「我」、面向 HR、**谦虚但有底气**，只基于真实简历、绝不编造
- 品牌署名：`知音 AI 基于智谱 GLM-4-Flash 大模型进行功能设计`

## 交互流程

右下角浮动按钮（`✦ 知音 AI`）→ 终端风格弹窗 → 贴 JD → 加载动效 → 结果卡片。

弹窗三态：
1. **form** — 标题 + 引导语 + 三个选填字段（公司/岗位/称呼）+ JD 粘贴框（带行号 gutter）+ 提交按钮
2. **loading** — 模拟「AI 读 JD」的逐行动效（最少展示 1.6s）
3. **result** — 结论句 + 总分（数字滚动）+ 四条维度条（错落填充）+ 话术卡片

## 匹配计算（双层）

- **主力：模型**（智谱 GLM-4-Flash），做语义理解 + 打分 + 写话，输出 JSON
- **兜底：本地规则**（`src/zhiyin/engine.js`），关键词打分 + 模板话，永远可用
- 前端 `analyze()` 先调服务端 `/api/jd-match`，失败/超时/非 JSON → 自动本地兜底

四个维度：技术栈(0.4) / 项目经验(0.3) / 教育背景(0.15) / 软实力(0.15)。

## 后端接口（待做）

- FastAPI 服务，容器 `jd-match`，`POST /api/jd-match`，入参 `{ jd, meta }`，出参 `{ overall, verdict, dimensions[], message }`
- API key 只存服务器环境变量，前端拿不到
- nginx 加 `location /api/jd-match { proxy_pass ... }`
- 限流：每 IP 每分钟 ≤10 次；JD 长度上限 8000 字

## 数据与隐私

- JD 不落库、不存储，无状态
- 弹窗内注明「JD 仅用于本次实时计算，不存储、不落库」

## 文件

- `src/components/ZhiyinAI.jsx` — 入口按钮 + 弹窗（三态）
- `src/zhiyin/engine.js` — 本地匹配 + analyze 兜底
- `src/index.css` — `.zhiyin-*` 样式（终端窗口、动效、响应式、reduced-motion）
- `src/App.jsx` — 挂载 `<ZhiyinAI />`

## 待办

- [ ] 后端 FastAPI + DeepSeek/智谱 调用（`/api/jd-match`）
- [ ] 服务器部署：jd-match 容器 + nginx location + 环境变量
- [ ] 智谱 API key 重新生成并放入服务器 `.env`（旧 key 已泄露，作废）
