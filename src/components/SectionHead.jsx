import Reveal from "./Reveal";

export default function SectionHead({ id, index, label, title, children, aside }) {
  return (
    <Reveal as="header" className="sec-head">
      <p className="sec-idx mono">
        <span>{index}</span>
        <span>{label}</span>
      </p>
      <div className="sec-row">
        <h2 id={id} className="sec-title display">{title}</h2>
        {aside}
      </div>
      {children && <p className="sec-lead">{children}</p>}
    </Reveal>
  );
}
