import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { LIFE_PHOTOS } from "../data.js";

const PER_PAGE = 3;
const RATIOS = ["4/5", "1/1", "3/4"];

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function LifeCard({ photo, index }) {
  const ratio = RATIOS[index % RATIOS.length];
  return (
    <figure className="life-card">
      <div className="life-card-frame" style={{ aspectRatio: ratio }}>
        <img
          src={photo.src}
          alt={photo.caption}
          className="life-card-img"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="life-card-caption">
        <span className="life-card-name">{photo.caption}</span>
        <span className="life-card-note">{photo.note}</span>
      </figcaption>
    </figure>
  );
}

function FlipPage({ photos, index, pageProgress }) {
  // 翻面（rotateY）+ 横移（x），由滚动进度驱动
  const rotateY = useTransform(pageProgress, (p) => {
    const cur = Math.floor(p);
    const t = p - cur;
    if (index < cur) return -180;
    if (index === cur) return -180 * t;
    if (index === cur + 1) return 180 * (1 - t);
    return 180;
  });
  const x = useTransform(pageProgress, (p) => {
    const cur = Math.floor(p);
    const t = p - cur;
    if (index < cur) return -70;
    if (index === cur) return -70 * t;
    if (index === cur + 1) return 70 * (1 - t);
    return 70;
  });

  return (
    <motion.div className="life-page" style={{ rotateY, x }}>
      {photos.map((photo, i) => (
        <LifeCard key={photo.src} photo={photo} index={index * PER_PAGE + i} />
      ))}
    </motion.div>
  );
}

export default function Life() {
  const pages = chunk(LIFE_PHOTOS, PER_PAGE);
  const sectionRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const pageProgress = useTransform(smooth, [0, 1], [0, pages.length - 1]);

  useMotionValueEvent(pageProgress, "change", (v) => {
    const c = Math.max(0, Math.min(pages.length - 1, Math.round(v)));
    setCurrent((prev) => (prev === c ? prev : c));
  });

  return (
    <section
      id="life"
      ref={sectionRef}
      className="life-section"
      style={{ height: reduce ? "100vh" : `calc(100vh + ${pages.length * 60}vh)` }}
    >
      <div className="life-sticky" style={reduce ? { overflowX: "auto" } : undefined}>
        <header className="life-head">
          <div>
            <div className="section-label">// life/</div>
            <h2 className="section-title">运动与生活</h2>
          </div>
          <div className="life-hint">
            <span>scroll</span>
            <span className="life-hint-arrow">→</span>
          </div>
        </header>

        {reduce ? (
          <div className="life-static">
            {LIFE_PHOTOS.map((p, i) => (
              <LifeCard key={p.src} photo={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="life-stage">
            {pages.map((page, i) => (
              <FlipPage key={i} photos={page} index={i} pageProgress={pageProgress} />
            ))}
          </div>
        )}

        {!reduce && (
          <div className="life-pager">
            {pages.map((_, i) => (
              <span key={i} className={`life-pager-dot${i === current ? " active" : ""}`} />
            ))}
          </div>
        )}

        <div className="life-progress">
          <motion.div className="life-progress-fill" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
}
