import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/constants";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const FILTERS = [
  ["all", "All", () => true],
  ["systems", "Systems", (p) => p.category === "systems"],
  ["apps", "Apps", (p) => p.category !== "systems"],
];

function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter(FILTERS.find((f) => f[0] === filter)[2]);

  const pills = (
    <div className="filters" role="group" aria-label="Filter projects">
      {FILTERS.map(([value, label]) => (
        <button
          type="button"
          key={value}
          className="pill mono"
          aria-pressed={filter === value}
          onClick={() => setFilter(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <section id="projects" className="section" aria-labelledby="projects-h">
      <div className="wrap">
        <SectionHead id="projects-h" index="04" label="Projects" title="Selected projects" aside={pills}>
          Systems-level C++ and open-source work first, followed by full-stack side projects. Open any card for the case study.
        </SectionHead>
        <ul className="pgrid">
          {shown.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={(i % 2) * 90}
              className={`pwrap${filter === "all" && i === 0 ? " feat" : ""}`}
            >
              <article className="pcard" onPointerMove={spotlight}>
                <div className="pcard-media">
                  <img src={p.image} alt="" loading="lazy" width="1200" height="760" />
                  <span className="badge mono">{p.category}</span>
                </div>
                <div className="pcard-body">
                  <p className="pcard-date mono">{p.date}</p>
                  <h3 className="pcard-title display">
                    <button type="button" className="pcard-btn" onClick={() => onOpen(p.id)} aria-haspopup="dialog">
                      {p.title}
                    </button>
                  </h3>
                  <p className="pcard-desc">{p.description}</p>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <span className="more mono" aria-hidden="true">
                    Read case study <FiArrowUpRight />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
