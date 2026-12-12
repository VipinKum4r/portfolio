import { FiAward } from "react-icons/fi";
import { achievements, education } from "../data/constants";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-h">
      <div className="wrap">
        <SectionHead id="education-h" index="05" label="Education" title="Foundations">
          The academic background behind the engineering.
        </SectionHead>
        <ul className="edu">
          {education.map((e, i) => (
            <Reveal as="li" className="edu-row" delay={i * 80} key={e.id}>
              <img src={e.img} alt="" width="56" height="56" loading="lazy" />
              <div className="edu-main">
                <h3 className="edu-degree">{e.degree}</h3>
                <p className="edu-school">{e.school}</p>
                <p className="edu-desc">{e.desc}</p>
              </div>
              <div className="edu-meta mono">
                <span>{e.date}</span>
                <span className="edu-grade">{e.grade}</span>
              </div>
            </Reveal>
          ))}
          {achievements.map((a) => (
            <Reveal as="li" className="edu-row achv" delay={120} key={a.title}>
              <span className="achv-icon" aria-hidden="true"><FiAward /></span>
              <div className="edu-main">
                <h3 className="edu-degree">{a.title}</h3>
                <p className="edu-school">{a.detail}</p>
              </div>
              <div className="edu-meta mono"><span>Achievement</span></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
