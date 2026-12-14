import { useEffect, useState } from "react";
import { FiSearch, FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { Bio } from "../data/constants";

export const LINKS = [
  ["about", "About"],
  ["skills", "Skills"],
  ["stack", "Stack"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Navbar({ theme, onToggleTheme, onOpenPalette, active, shortcut }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    // Rotating or resizing into the desktop layout hides the menu button, so close the menu with it.
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => wide.matches && setOpen(false);
    root.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const isDark = theme === "dark";
  return (
    <>
    <header className={`nav${scrolled || open ? " scrolled" : ""}`}>
      <div className="wrap nav-in">
        <a className="brand" href="#about" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">VK</span>
          <span className="brand-name">{Bio.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-tools">
          <button type="button" className="kbd-btn" onClick={onOpenPalette} aria-keyshortcuts="Control+K Meta+K">
            <FiSearch aria-hidden="true" />
            <span className="kbd-label">Search</span>
            <kbd>{shortcut}</kbd>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <a className="btn btn-sm nav-resume" href={Bio.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

    {/* Rendered outside <header>: the header's backdrop-filter would otherwise become the
        containing block for this position:fixed menu and collapse it to the header's height. */}
    <nav id="mobile-nav" className="mnav" aria-label="Mobile" hidden={!open}>
      {LINKS.map(([id, label], i) => (
        <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
          <span className="mono">{String(i + 1).padStart(2, "0")}</span>
          {label}
        </a>
      ))}
      <a href={Bio.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
        <span className="mono">PDF</span>Resume
      </a>
    </nav>
    </>
  );
}
