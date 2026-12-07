import Section from "../components/Section.jsx";
import { WRITING } from "../data.js";
import cpuEggTartImg from "/cpu-egg-tart.jpg";

export default function Writing() {
  return (
    <Section id="writing" label="// blog/" title="技术写作" alt>
      <div className="writing-layout">
        <div className="writing-side">
          <img
            src={cpuEggTartImg}
            alt="CPU 烤蛋挞"
            className="writing-side-img"
            loading="lazy"
            decoding="async"
          />
          <div className="writing-side-name">{WRITING.name}</div>
          <div className="writing-side-slogan">&ldquo;{WRITING.slogan}&rdquo;</div>
        </div>

        <div>
          <div className="writing-articles-head">$ ls articles/</div>
          {WRITING.articles.map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="writing-article-card"
            >
              <span className="writing-article-tag">[{a.tag}]</span>
              <div className="writing-article-title">{a.title}</div>
            </a>
          ))}
          <p className="writing-desc">{WRITING.desc}</p>
        </div>
      </div>
    </Section>
  );
}
