import { skills } from "../data/constants";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionHead id="skills-h" index="01" label="Skills" title="Toolbox">
          Languages, systems programming, Bluetooth and AOSP knowledge, and the tooling around it.
        </SectionHead>
        <div className="panels">
          {skills.map((group, i) => (
            <Reveal className="panel" delay={i * 100} key={group.title}>
              <div className="panel-in">
                <p className="panel-idx mono">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="panel-title display">{group.title}</h3>
                <ul className="chips">
                  {group.skills.map((s) => (
                    <li className="chip" key={s.name}>
                      {s.image && <img src={s.image} alt="" width="20" height="20" loading="lazy" data-mono={s.mono ? "true" : undefined} />}
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
