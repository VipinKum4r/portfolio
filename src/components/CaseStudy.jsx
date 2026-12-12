import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { projects } from "../data/constants";
import { useDialog } from "../hooks";

export default function CaseStudy({ projectId, onClose, onNavigate }) {
  const open = projectId !== null;
  const ref = useDialog(open);
  const index = projects.findIndex((p) => p.id === projectId);
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <dialog
      ref={ref}
      className="cs"
      aria-labelledby="cs-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {p && (
        <div className="cs-inner">
          <button type="button" className="icon-btn cs-close" onClick={() => ref.current.close()} aria-label="Close case study">
            <FiX aria-hidden="true" />
          </button>
          <div className="cs-media">
            <img src={p.image} alt="" width="1200" height="760" />
          </div>
          <div className="cs-body">
            <p className="mono cs-meta">
              {p.date} · {p.category}
            </p>
            <h2 id="cs-title" className="display cs-title">{p.title}</h2>
            <p className="cs-lead">{p.caseStudy.summary}</p>

            <h3 className="cs-label mono">What I did</h3>
            <ul className="bullets">
              {p.caseStudy.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            {p.caseStudy.outcome && (
              <>
                <h3 className="cs-label mono">Outcome</h3>
                <p>{p.caseStudy.outcome}</p>
              </>
            )}

            <h3 className="cs-label mono">Stack</h3>
            <ul className="tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            {!p.github && !p.webapp && <p className="cs-note mono">Internal tool: source is not public.</p>}
            <div className="cs-actions">
              {p.github && (
                <a className="btn btn-primary" href={p.github} target="_blank" rel="noopener noreferrer">
                  View code <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
              {p.webapp && (
                <a className="btn" href={p.webapp} target="_blank" rel="noopener noreferrer">
                  Watch demo <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <div className="cs-nav">
            <button type="button" onClick={() => onNavigate(prev.id)}>
              <FiArrowLeft aria-hidden="true" />
              <span><small className="mono">Previous</small>{prev.title}</span>
            </button>
            <button type="button" onClick={() => onNavigate(next.id)}>
              <span><small className="mono">Next</small>{next.title}</span>
              <FiArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
