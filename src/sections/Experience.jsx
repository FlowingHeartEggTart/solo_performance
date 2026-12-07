import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "../components/Section.jsx";
import { stagger, fadeUpChild } from "../animations.js";
import { EDUCATION, WORK } from "../data.js";

export default function Experience() {
  const eduRef = useRef(null);
  const eduInView = useInView(eduRef, { once: true, amount: 0.1 });
  const workRef = useRef(null);
  const workInView = useInView(workRef, { once: true, amount: 0.1 });

  return (
    <Section id="experience" label="// timeline.log" title="一路走来" alt>
      {/* Education */}
      <div className="timeline-section">
        <div className="timeline-heading">## 教育</div>
        <motion.div
          ref={eduRef}
          className="timeline-items"
          variants={stagger(0.12)}
          initial="hidden"
          animate={eduInView ? "visible" : "hidden"}
        >
          {EDUCATION.map((e) => (
            <motion.div
              key={e.title}
              className="timeline-item"
              variants={fadeUpChild}
            >
              <div className="timeline-item-header">
                <span className="timeline-item-title">{e.title}</span>
                <span className="timeline-item-period">{e.period}</span>
              </div>
              <div className="timeline-item-sub">{e.sub}</div>
              <div className="timeline-item-desc">
                <ul>
                  {e.desc.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Work */}
      <div className="timeline-section">
        <div className="timeline-heading">## 实习</div>
        <motion.div
          ref={workRef}
          className="timeline-items"
          variants={stagger(0.12)}
          initial="hidden"
          animate={workInView ? "visible" : "hidden"}
        >
          {WORK.map((w) => (
            <motion.div
              key={w.title}
              className="timeline-item"
              variants={fadeUpChild}
            >
              <div className="timeline-item-header">
                <span className="timeline-item-title">{w.title}</span>
                <span className="timeline-item-period">{w.period}</span>
              </div>
              <div className="timeline-item-sub">{w.sub}</div>
              <div className="timeline-item-desc">
                <ul>
                  {w.desc.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
              {w.tech && (
                <div className="timeline-item-tech">
                  $ stack: {w.tech}
                </div>
              )}
              {w.link && (
                <div className="timeline-item-link">
                  <a
                    href={w.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {w.linkLabel || w.link.replace("https://", "")} ↗
                  </a>
                </div>
              )}
              {w.photo && (
                <div className="timeline-photo">
                  <img src={w.photo} alt="实习工作照" loading="lazy" decoding="async" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
