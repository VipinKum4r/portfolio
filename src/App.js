import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bio, projects } from "./data/constants";
import { useActiveSection } from "./hooks";
import { prefersReducedMotion } from "./utils/helpers";
import Navbar, { LINKS } from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Skills from "./components/Skills";
import StackExplorer from "./components/StackExplorer";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CaseStudy from "./components/CaseStudy";
import CommandPalette from "./components/CommandPalette";
import ScrollProgress from "./components/ScrollProgress";
import ScrollTop from "./components/ScrollTop";

const SECTION_IDS = LINKS.map(([id]) => id);
const isMac = () =>
  /Mac|iPhone|iPad/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "");

export default function App() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark"
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [projectId, setProjectId] = useState(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(0);
  const active = useActiveSection(SECTION_IDS);
  const shortcut = useMemo(() => (isMac() ? "⌘K" : "Ctrl K"), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0A0C0F" : "#F3F0E8");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    window.setTimeout(() => root.classList.remove("theme-anim"), 450);
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* storage unavailable: theme still applies for this visit */
      }
      return next;
    });
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3600);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    try {
      window.history.replaceState(null, "", `#${id}`);
    } catch (e) {
      /* ignore */
    }
  }, []);

  const commands = useMemo(() => {
    const ext = (url) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      ...LINKS.map(([id, label]) => ({
        id: `go-${id}`, label: `Go to ${label}`, group: "Navigate", keywords: [id], run: () => goTo(id),
      })),
      ...projects.map((p) => ({
        id: `project-${p.id}`, label: p.title, group: "Projects", keywords: [...p.tags, "case study", "project"], run: () => setProjectId(p.id),
      })),
      { id: "github", label: "Open GitHub profile", group: "Links", keywords: ["code", "repos"], run: ext(Bio.github) },
      { id: "linkedin", label: "Open LinkedIn", group: "Links", keywords: ["profile", "connect"], run: ext(Bio.linkedin) },
      { id: "resume", label: "Open resume (PDF)", group: "Links", keywords: ["cv", "download"], run: ext(Bio.resume) },
      { id: "email", label: "Send an email", group: "Links", keywords: ["contact", "mail"], run: () => { window.location.href = `mailto:${Bio.email}`; } },
      {
        id: "theme", label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`, group: "Actions", keywords: ["dark", "light", "mode", "appearance"], run: toggleTheme,
      },
      {
        id: "whoami", label: "whoami", group: "Terminal", keywords: ["shell", "who", "about"],
        run: () => showToast("vipin: embedded C++ · Bluetooth · AOSP · KPIT Technologies"),
      },
      {
        id: "adb-devices", label: "adb devices", group: "Terminal", keywords: ["shell", "android", "debug"],
        run: () => showToast("List of devices attached: tcc805x-ivi  device"),
      },
      {
        id: "copy-email", label: "Copy email address", group: "Actions", keywords: ["clipboard"],
        run: () => {
          const done = () => showToast("Email address copied");
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(Bio.email).then(done, () => showToast(Bio.email));
          else showToast(Bio.email);
        },
      },
    ];
  }, [theme, goTo, toggleTheme, showToast]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        active={active}
        shortcut={shortcut}
      />
      <main id="main" tabIndex={-1}>
        <Hero onOpenPalette={() => setPaletteOpen(true)} shortcut={shortcut} />
        <Ticker />
        <Skills />
        <StackExplorer />
        <Experience />
        <Projects onOpen={setProjectId} />
        <Education />
        <Contact onToast={showToast} />
      </main>
      <Footer shortcut={shortcut} />
      <CaseStudy projectId={projectId} onClose={() => setProjectId(null)} onNavigate={setProjectId} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} />
      <ScrollTop />
      <div className="toast" role="status" aria-live="polite">
        {toast && <span>{toast}</span>}
      </div>
    </>
  );
}
