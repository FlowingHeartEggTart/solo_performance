import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiGithub, FiMessageCircle, FiLinkedin } from "react-icons/fi";
import Section from "../components/Section.jsx";
import { stagger, fadeUpChild } from "../animations.js";
import { HONORS } from "../data.js";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <Section id="contact" label="// contact.json" title="找到我">
      <motion.div
        ref={ref}
        className="contact-grid"
        variants={stagger(0.1)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Contact links */}
        <motion.div className="contact-info" variants={fadeUpChild}>
          <a href="mailto:15003334203@163.com" className="contact-item">
            <FiMail className="contact-item-icon" />
            15003334203@163.com
          </a>
          <a
            href="https://github.com/FlowingHeartEggTart"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <FiGithub className="contact-item-icon" />
            github.com/FlowingHeartEggTart
          </a>
          <a
            href="https://linux.do/u/shadowking/summary"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <FiMessageCircle className="contact-item-icon" />
            linux.do/u/shadowking
          </a>
          <a
            href="https://www.linkedin.com/in/影-李-b326153b3"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <FiLinkedin className="contact-item-icon" />
            linkedin.com/in/影-李
          </a>
        </motion.div>

        {/* Honors */}
        <motion.div variants={fadeUpChild}>
          <div className="honors-heading">// honors</div>
          <div className="honors-grid">
            {HONORS.map((h) => (
              <span
                key={h.text}
                className={`honor-tag${h.highlight ? " highlight" : ""}`}
              >
                {h.text}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
