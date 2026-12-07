import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import avatarImg from "/avatar.jpg";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [showCmd, setShowCmd] = useState(false);
  const fullName = "Lyra";

  // Typing animation
  useEffect(() => {
    if (typed.length < fullName.length) {
      const timer = setTimeout(() => {
        setTyped(fullName.slice(0, typed.length + 1));
      }, 120);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowCmd(true), 400);
      return () => clearTimeout(timer);
    }
  }, [typed]);

  return (
    <section className="hero">
      <motion.div
        className="hero-terminal"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Terminal title bar */}
        <div className="hero-terminal-bar">
          <span className="hero-terminal-dot" />
          <span className="hero-terminal-dot" />
          <span className="hero-terminal-dot" />
          <span className="hero-terminal-title">lyra@portfolio:~</span>
        </div>

        {/* Terminal body */}
        <div className="hero-terminal-body">
          <motion.img
            src={avatarImg}
            alt="李影"
            className="hero-avatar"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            $ whoami
          </motion.p>

          <div className="hero-name-wrap">
            <motion.span
              className="hero-name"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {typed}
            </motion.span>
            <span className="hero-cursor">|</span>
          </div>

          <motion.p
            className="hero-name-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            李影 · base 北京
          </motion.p>

          <motion.div
            className="hero-titles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="hero-tag">&lt;AI /&gt;</span>
            <span className="hero-tag">&lt;Dev /&gt;</span>
            <span className="hero-tag">&lt;Security /&gt;</span>
          </motion.div>

          <motion.p
            className="hero-slogan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            网页开发 · 大模型应用 · Agent 开发 · AR 交互 · 计算机视觉 · 后端与数据工程
            <br />
            超爱 vibe coding，就喜欢用技术搞定实际场景，代码落地能力在线
          </motion.p>

          {/* Pseudo terminal command output */}
          <motion.div
            className="hero-cmd"
            initial={{ opacity: 0 }}
            animate={{ opacity: showCmd ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="hero-cmd-line">$ cat intro.txt</div>
            <div className="hero-cmd-output">
              CS科班 · AI 产品/开发双栖 · 绿盟科技天元实验室 · IEEE 论文录用 ·{" "}
              数学建模二等奖
            </div>
          </motion.div>

          <div className="hero-cta">
            <a href="#contact" className="hero-cta-primary">联系我</a>
            <a href="#projects" className="hero-cta-secondary">查看项目</a>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
