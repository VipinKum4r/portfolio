import { FiArrowUpRight } from "react-icons/fi";
import { careerLadder, experiences } from "../data/constants";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-h">
      <div className="wrap">
        <SectionHead id="experience-h" index="03" label="Experience" title="Production work">
          Nearly three years at KPIT Technologies, from trainee to Engineer, shipping Bluetooth, AOSP and Android platform work for OEM infotainment programs.
        </SectionHead>

        <Reveal className="ladder">
          <ol aria-label="Career progression at KPIT Technologies">
            {careerLadder.map((s) => (
              <li key={s.label}>
                <span className="ladder-dot" aria-hidden="true" />
                <p className="ladder-label display">{s.label}</p>
                <p className="ladder-date mono">{s.date}</p>
                <p className="ladder-note">{s.note}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <ol className="roles">
          {experiences.map((e, i) => {
            const current = /present/i.test(e.date);
            return (
              <Reveal as="li" className="role" delay={i * 70} key={e.id}>
                <div className="role-meta">
                  <img src={e.img} alt="" width="60" height="44" loading="lazy" />
                  <div>
                    <p className="role-company">{e.company}</p>
                    <p className="role-pos">{e.role}</p>
                    <p className="role-date mono">{e.date}</p>
                    {current && <p className="badge mono">Current</p>}
                  </div>
                </div>
                <div className="role-body">
                  <h3 className="role-title display">{e.title}</h3>
                  <ul className="bullets">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <ul className="tags">
                    {e.skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {e.doc && (
                    <a className="textlink mono" href={e.doc} target="_blank" rel="noopener noreferrer">
                      View certificate <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
