import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { Bio, stats, careerStart } from "../data/constants";
import { yearsSince } from "../utils/helpers";
import heroImg from "../images/HeroImage.webp";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import "../styles/hero.css";

const TICKS = Array.from({ length: 120 }, (_, i) => i);

function Gauge() {
  return (
    <div className="gauge">
      <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        <g className="g-ticks">
          {TICKS.map((i) => (
            <line
              key={i}
              x1="200"
              y1="14"
              x2="200"
              y2={i % 10 === 0 ? 30 : 21}
              className={i % 10 === 0 ? "major" : "minor"}
              transform={`rotate(${i * 3} 200 200)`}
            />
          ))}
        </g>
        <circle className="g-ring" cx="200" cy="200" r="150" />
        <circle className="g-arc" cx="200" cy="200" r="160" transform="rotate(135 200 200)" />
      </svg>
      <img
        src={heroImg}
        alt="Portrait of Vipin Kumar"
        width="800"
        height="800"
        fetchpriority="high"
        decoding="async"
      />
      <span className="float f1 mono" aria-hidden="true">C++17</span>
      <span className="float f2 mono" aria-hidden="true">BT</span>
      <span className="float f3 mono" aria-hidden="true">AOSP</span>
    </div>
  );
}

function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
}
function resetPointer(e) {
  e.currentTarget.style.setProperty("--px", "-400px");
  e.currentTarget.style.setProperty("--py", "-400px");
}

export default function Hero({ onOpenPalette, shortcut }) {
  const years = yearsSince(careerStart.year, careerStart.month);
  return (
    <section id="about" className="hero" aria-labelledby="hero-title" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
      <div className="hero-spot" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow mono">
            <span className="dot" aria-hidden="true" />
            Embedded Systems Software Engineer
          </p>
          <h1 id="hero-title" className="hero-title display">
            <span className="line"><span>Vipin</span></span>
            <span className="line"><span>Kumar</span></span>
          </h1>
          <p className="hero-role mono">C++ · AOSP · Automotive Infotainment</p>
          <p className="hero-desc">{Bio.description}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              View projects <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="btn" href={Bio.resume} target="_blank" rel="noopener noreferrer">
              Resume <FiDownload aria-hidden="true" />
            </a>
          </div>
          <button type="button" className="hint mono" onClick={onOpenPalette}>
            Press <kbd>{shortcut}</kbd> to jump anywhere
          </button>
        </div>
        <Gauge />
      </div>

      <div className="wrap">
        <ul className="stats">
          {stats.map((s, i) => (
            <Reveal as="li" className="stat" delay={i * 90} key={s.label}>
              <span className="stat-num display">
                {s.text ? (
                  s.text
                ) : (
                  <CountUp to={s.years ? years : s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals || 0} />
                )}
              </span>
              <span className="stat-label mono">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
