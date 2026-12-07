import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "../components/Section.jsx";
import tourismImg from "/project-tourism.jpg";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <Section id="about" label="// about.md" title="一个简单的介绍">
      <motion.div
        ref={ref}
        className="about-grid"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div>
          <div className="about-text">
            <p>
              <strong>AI 产品 / 开发双栖选手</strong>，base 北京。
              技术栈覆盖网页开发、大模型应用开发、Agent 开发、AR 交互 + 计算机视觉、后端与数据工程。
              深度实践 LangChain + FAISS + RAG 构建知识检索系统，参与基于 MCP 协议的智能体系统设计与落地。
            </p>
            <br />
            <p>
              IEEE 论文录用，具备工程落地与学术研究综合能力。
              超爱 <strong>vibe coding</strong>，就喜欢用技术搞定实际场景。
              运营技术公众号「CPU 烤蛋挞」，维护开源项目，在{" "}
              <a
                href="https://linux.do/u/shadowking/summary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Linux.do
              </a>{" "}
              社区活跃交流。还有很多要进步的！
            </p>
          </div>
        </div>
        <div>
          <img
            src={tourismImg}
            alt="AI 文旅设计作品"
            className="about-image"
            loading="lazy"
            decoding="async"
          />
          <div className="about-image-caption">
            &lt;figure&gt; AI 文旅设计作品 &lt;/figure&gt;
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
