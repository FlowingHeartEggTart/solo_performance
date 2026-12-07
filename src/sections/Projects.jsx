import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "../components/Section.jsx";
import { stagger, fadeUpChild } from "../animations.js";
import { PROJECTS } from "../data.js";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <Section id="projects" label="// projects/" title="做过的东西">
      <motion.div
        ref={ref}
        className="projects-grid"
        variants={stagger(0.1)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {PROJECTS.map((p) => (
          <motion.div
            key={p.title}
            className="project-card"
            variants={fadeUpChild}
          >
            {p.image && (
              <div className="project-image-wrap">
                <img src={p.image} alt={p.title} className="project-image" />
              </div>
            )}
            <div className="project-card-period">{p.period}</div>
            <div className="project-card-title">{p.title}</div>
            <div className="project-card-role">{p.role}</div>
            <div className="project-card-desc">
              <ul>
                {p.desc.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
            {p.link && (
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--accent)",
                    textDecoration: "none",
                    borderBottom: "1px solid var(--accent-dim)",
                    paddingBottom: 2,
                  }}
                >
                  {p.link.replace("https://", "")} ↗
                </a>
              </div>
            )}
            {p.tech && (
              <div className="project-card-tech">
                $ deps: {p.tech}
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
