import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { analyze } from "../zhiyin/engine.js";

const COPY = {
  comment: "// zhiyin-ai",
  title: "这个岗位，Lyra 是不是优秀候选人？",
  guide: "把岗位 JD 贴进来，知音 AI 替你细读一遍，用 Lyra 的真实经历回答这个问题。",
  company: "你的公司（选填）",
  role: "招聘岗位（选填）",
  name: "怎么称呼你（选填）",
  jdLabel: "岗位 JD",
  jdPlaceholder: "粘贴岗位描述 / 任职要求 / 加分项，越详细越准",
  submit: "问问知音 AI",
  retry: "再测一个",
  privacy: "JD 仅用于本次实时计算，不存储、不落库",
  signature: "知音 AI 基于智谱 GLM-4-Flash 大模型进行功能设计，为你回答岗位匹配问题。",
  msgLabel: "来自 Lyra 的一段话",
};

const LOADING_LINES = [
  "$ zhiyin read jd.md",
  "> 正在解析岗位关键词…",
  "> 正在对齐技能标签…",
  "> 正在生成匹配报告…",
];

function useCountUp(target, reduce) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (reduce) {
      setValue(target);
      return;
    }
    let raf;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduce]);
  return value;
}

export default function ZhiyinAI() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState("form"); // form | loading | result
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [jd, setJd] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const reduce = useReducedMotion();
  const score = useCountUp(result?.overall ?? 0, reduce);

  const close = useCallback(() => setOpen(false), []);

  // Escape 关闭
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // 锁定背景滚动
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const openModal = () => {
    setPhase("form");
    setError("");
    setResult(null);
    setOpen(true);
  };

  const submit = async () => {
    const jdText = jd.trim();
    if (jdText.length < 20) {
      setError("JD 太短啦，多贴一点（岗位描述 / 任职要求 / 加分项）～");
      return;
    }
    setError("");
    setPhase("loading");
    const meta = {
      company: company.trim(),
      role: role.trim(),
      name: name.trim(),
    };
    // 让「正在读」的动效至少展示 1.6s，模拟 AI 工作的过程
    const [res] = await Promise.all([
      analyze(jdText, meta),
      new Promise((r) => setTimeout(r, 1600)),
    ]);
    setResult(res);
    setPhase("result");
  };

  const stopClick = useCallback((e) => e.stopPropagation(), []);

  const lineCount = Math.max(3, jd ? jd.split("\n").length : 0);

  return (
    <>
      {/* 右下角浮动入口 */}
      <button className="zhiyin-fab" onClick={openModal} aria-label="给 HR · 岗位匹配">
        <span className="zhiyin-fab-pre">给 HR</span>
        <span>岗位匹配</span>
        <span className="zhiyin-fab-caret" aria-hidden="true">›</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="zhiyin-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={close}
          >
            <motion.div
              className="zhiyin-modal"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: reduce ? 0 : 0.24, ease: "easeOut" }}
              onClick={stopClick}
              role="dialog"
              aria-modal="true"
              aria-label="知音 AI 岗位匹配"
            >
              {/* 终端标题栏 */}
              <div className="zhiyin-titlebar">
                <span className="zhiyin-dot" />
                <span className="zhiyin-dot" />
                <span className="zhiyin-dot" />
                <span className="zhiyin-title">zhiyin-ai — JD match</span>
                <button className="zhiyin-close" onClick={close} aria-label="关闭">
                  <FiX />
                </button>
              </div>

              <div className="zhiyin-body">
                {phase === "form" && (
                  <>
                    <div className="zhiyin-comment">{COPY.comment}</div>
                    <h3 className="zhiyin-question">{COPY.title}</h3>
                    <p className="zhiyin-guide">{COPY.guide}</p>

                    <div className="zhiyin-meta">
                      <label className="zhiyin-field">
                        <span className="zhiyin-field-label">{COPY.company}</span>
                        <input
                          className="zhiyin-input"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="如：字节跳动"
                        />
                      </label>
                      <label className="zhiyin-field">
                        <span className="zhiyin-field-label">{COPY.role}</span>
                        <input
                          className="zhiyin-input"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="如：AI 应用工程师"
                        />
                      </label>
                      <label className="zhiyin-field">
                        <span className="zhiyin-field-label">{COPY.name}</span>
                        <input
                          className="zhiyin-input"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="如：面试官"
                        />
                      </label>
                    </div>

                    <div className="zhiyin-jd-wrap">
                      <span className="zhiyin-field-label">{COPY.jdLabel}</span>
                      <div className="zhiyin-editor">
                        <div className="zhiyin-gutter" aria-hidden="true">
                          {Array.from({ length: lineCount }, (_, i) => (
                            <div key={i}>{i + 1}</div>
                          ))}
                        </div>
                        <textarea
                          className="zhiyin-textarea"
                          value={jd}
                          onChange={(e) => setJd(e.target.value)}
                          placeholder={COPY.jdPlaceholder}
                          spellCheck={false}
                        />
                      </div>
                    </div>

                    {error && <div className="zhiyin-error">{error}</div>}

                    <button className="zhiyin-submit" onClick={submit}>
                      {COPY.submit}
                    </button>

                    <div className="zhiyin-footnote">
                      <div>{COPY.privacy}</div>
                      <div className="zhiyin-signature">{COPY.signature}</div>
                    </div>
                  </>
                )}

                {phase === "loading" && (
                  <div className="zhiyin-loading">
                    {LOADING_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        className={`zhiyin-loading-line${i === 0 ? " cmd" : ""}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          delay: reduce ? 0 : 0.15 * i,
                          duration: reduce ? 0 : 0.3,
                        }}
                      >
                        {line}
                        {i === LOADING_LINES.length - 1 && <span className="zhiyin-caret" />}
                      </motion.div>
                    ))}
                  </div>
                )}

                {phase === "result" && result && (
                  <div className="zhiyin-result">
                    <div className="zhiyin-comment">$ zhiyin report</div>
                    <div className="zhiyin-verdict">{result.verdict}</div>
                    <div className="zhiyin-score-row">
                      <span className="zhiyin-score-num">{score}</span>
                      <span className="zhiyin-score-unit">/ 100 匹配度</span>
                    </div>

                    <div className="zhiyin-dims">
                      {result.dimensions.map((d, i) => (
                        <div className="zhiyin-dim" key={d.key}>
                          <div className="zhiyin-dim-head">
                            <span>{d.label}</span>
                            <span>{d.score}</span>
                          </div>
                          <div className="zhiyin-dim-track">
                            <motion.div
                              className="zhiyin-dim-fill"
                              initial={{ width: 0 }}
                              animate={{ width: `${d.score}%` }}
                              transition={{
                                duration: reduce ? 0 : 0.7,
                                delay: reduce ? 0 : 0.2 + i * 0.12,
                                ease: "easeOut",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="zhiyin-message">
                      <div className="zhiyin-msg-label">{COPY.msgLabel}</div>
                      {result.message}
                    </div>

                    <button
                      className="zhiyin-submit zhiyin-submit-secondary"
                      onClick={openModal}
                    >
                      {COPY.retry}
                    </button>
                    <div className="zhiyin-footnote">
                      <div className="zhiyin-signature">{COPY.signature}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
