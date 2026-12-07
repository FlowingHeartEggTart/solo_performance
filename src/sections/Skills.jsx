import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "../components/Section.jsx";
import { stagger, fadeUpChild } from "../animations.js";
import { SKILL_CATEGORIES, RADAR_DIMS } from "../data.js";

function SkillRadar() {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 70;
  const levels = 5;
  const angleSlice = (2 * Math.PI) / RADAR_DIMS.length;

  const getPoint = (i, level) => {
    const r = (radius / levels) * level;
    const angle = angleSlice * i - Math.PI / 2;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  // Background grid
  const gridPolygons = [];
  for (let l = 1; l <= levels; l++) {
    const pts = RADAR_DIMS.map((_, i) => {
      const p = getPoint(i, l);
      return `${p.x},${p.y}`;
    }).join(" ");
    gridPolygons.push(
      <polygon
        key={`grid-${l}`}
        points={pts}
        fill="none"
        stroke="var(--border)"
        strokeWidth="1"
      />
    );
  }

  // Axes
  const axes = RADAR_DIMS.map((_, i) => {
    const p = getPoint(i, levels);
    return (
      <line
        key={`axis-${i}`}
        x1={cx}
        y1={cy}
        x2={p.x}
        y2={p.y}
        stroke="var(--border)"
        strokeWidth="1"
      />
    );
  });

  // Data polygon
  const dataPts = RADAR_DIMS.map((d, i) => {
    const p = getPoint(i, (d.level / 100) * levels);
    return `${p.x},${p.y}`;
  }).join(" ");

  // Data dots
  const dots = RADAR_DIMS.map((d, i) => {
    const p = getPoint(i, (d.level / 100) * levels);
    return (
      <circle
        key={`dot-${i}`}
        cx={p.x}
        cy={p.y}
        r="4"
        fill={d.color}
      />
    );
  });

  // Labels
  const labels = RADAR_DIMS.map((d, i) => {
    const p = getPoint(i, levels + 1);
    return (
      <text
        key={`label-${i}`}
        x={p.x}
        y={p.y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={d.color}
        style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500 }}
      >
        {d.key}
      </text>
    );
  });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {gridPolygons}
      {axes}
      <polygon
        points={dataPts}
        fill="rgba(0, 230, 118, 0.08)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      {dots}
      {labels}
    </svg>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <Section id="skills" label="// skills/" title="技术栈" alt>
      {/* Radar chart */}
      <div className="skills-radar-wrap">
        <div>
          <div className="skills-radar-title">&lt;SkillRadar /&gt;</div>
          <SkillRadar />
        </div>
      </div>

      <motion.div
        ref={ref}
        className="skills-grid"
        variants={stagger(0.06)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {SKILL_CATEGORIES.map((cat) => (
          <motion.div
            key={cat.title}
            className="skill-card"
            variants={fadeUpChild}
          >
            <div className="skill-card-head">
              <span className="skill-card-file">{cat.file}</span>
            </div>
            <div className="skill-card-tags">
              {cat.tags.map((t) => (
                <span key={t} className="skill-tag">
                  &lt;{t}&gt;
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
