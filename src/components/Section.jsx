import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "../animations.js";

export function ScrollReveal({ children, className, once = true, amount = 0.15 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Section({ id, label, title, children, alt = false }) {
  return (
    <section id={id} className={`section${alt ? " section-alt" : ""}`}>
      <div className="section-inner">
        <ScrollReveal>
          {label && <div className="section-label">{label}</div>}
          {title && <h2 className="section-title">{title}</h2>}
        </ScrollReveal>
        {children}
      </div>
    </section>
  );
}
