import { useEffect, useState, useCallback } from "react";
import { NAV_ITEMS } from "./data.js";
import useEasterEggs from "./hooks/useEasterEggs";
import EasterEggTerminal from "./components/EasterEggTerminal";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Writing from "./sections/Writing.jsx";
import Experience from "./sections/Experience.jsx";
import Life from "./sections/Life.jsx";
import Contact from "./sections/Contact.jsx";
import ZhiyinAI from "./components/ZhiyinAI.jsx";
import ViewCounter from "./components/ViewCounter.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";

/* ============================================================
   Navbar
   ============================================================ */

function ActivityBar() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => n.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="activity-bar">
      <a href="#" className="activity-bar-logo" title="Lyra" aria-label="回到顶部">
        &gt;_
      </a>
      <div className="activity-bar-divider" />
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.href.replace("#", "");
        return (
          <a
            key={item.href}
            href={item.href}
            className={`activity-bar-item${isActive ? " active" : ""}`}
            title={item.aria}
            aria-label={item.aria}
            aria-current={isActive ? "true" : undefined}
          >
            <Icon size={20} />
          </a>
        );
      })}
    </aside>
  );
}

/* ============================================================
   Footer
   ============================================================ */

function Footer() {
  return (
    <footer className="footer">
      <p>
        /* © 2026{" "}
        <a href="https://github.com/FlowingHeartEggTart">Lyra 李影</a> · Made
        with ☕ and late nights · <ViewCounter /> */
      </p>
    </footer>
  );
}

/* ============================================================
   App
   ============================================================ */

export default function App() {
  const [showTerminal, setShowTerminal] = useState(false);

  // Easter eggs
  useEasterEggs();

  // Ctrl+K to toggle terminal
  const handleGlobalKey = useCallback((e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      setShowTerminal((prev) => !prev);
    }
    if (e.key === 'Escape' && showTerminal) {
      setShowTerminal(false);
    }
  }, [showTerminal]);

  useEffect(() => {
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [handleGlobalKey]);

  return (
    <>
      <ActivityBar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Writing />
        <Experience />
        <Life />
        <Contact />
      </main>
      <Footer />

      {/* 知音 AI — 岗位匹配 */}
      <ZhiyinAI />

      {/* 我的歌 */}
      <MusicPlayer />

      {/* Easter egg terminal */}
      {showTerminal && (
        <EasterEggTerminal onClose={() => setShowTerminal(false)} />
      )}
    </>
  );
}
