import { Bio } from "../data/constants";

export default function Footer({ shortcut }) {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p className="mono">© {new Date().getFullYear()} {Bio.name}</p>
        <nav aria-label="Footer" className="footer-links">
          <a className="mono" href={Bio.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="mono" href={Bio.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="mono" href={`mailto:${Bio.email}`}>Email</a>
          <a className="mono" href="#about">Back to top ↑</a>
        </nav>
        <p className="mono footer-hint">Tip: press <kbd>{shortcut}</kbd></p>
      </div>
    </footer>
  );
}
