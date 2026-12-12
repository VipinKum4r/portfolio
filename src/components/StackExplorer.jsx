import { useCallback, useEffect, useRef, useState } from "react";
import { FiRotateCcw } from "react-icons/fi";
import { hfpTrace, stackLayers } from "../data/constants";
import { prefersReducedMotion } from "../utils/helpers";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const STATUS = { work: "What I've done here", skills: "In my toolkit", context: "Context" };

export default function StackExplorer() {
  const [sel, setSel] = useState("profiles");
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? hfpTrace.length : 0));
  const [playing, setPlaying] = useState(false);
  const timer = useRef(0);
  const section = useRef(null);
  const tabs = useRef({});

  const play = useCallback(() => {
    window.clearInterval(timer.current);
    setShown(0);
    setPlaying(true);
    let n = 0;
    timer.current = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= hfpTrace.length) {
        window.clearInterval(timer.current);
        setPlaying(false);
      }
    }, 430);
  }, []);

  // Play the trace once, when the section first scrolls into view.
  useEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setShown(hfpTrace.length);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer.current);
    };
  }, [play]);

  const onKeyDown = (e) => {
    const i = stackLayers.findIndex((l) => l.id === sel);
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % stackLayers.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + stackLayers.length) % stackLayers.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = stackLayers.length - 1;
    if (next === null) return;
    e.preventDefault();
    const id = stackLayers[next].id;
    setSel(id);
    if (tabs.current[id]) tabs.current[id].focus();
  };

  const layer = stackLayers.find((l) => l.id === sel);
  const current = playing && shown > 0 ? hfpTrace[shown - 1].layer : null;

  return (
    <section id="stack" className="section" aria-labelledby="stack-h" ref={section}>
      <div className="wrap">
        <SectionHead id="stack-h" index="02" label="Stack" title="Inside the stack">
          A Bluetooth-enabled infotainment head unit, layer by layer. Pick a layer to see what I've worked on there, and watch a simplified HFP connection travel through it.
        </SectionHead>

        <div className="stackx">
          <Reveal className="sx-layers">
            <p className="sx-legend mono" aria-hidden="true">
              <span><i className="lg work" />My work</span>
              <span><i className="lg skills" />Toolkit</span>
              <span><i className="lg context" />Context</span>
            </p>
            <div role="tablist" aria-orientation="vertical" aria-label="Infotainment Bluetooth stack layers" onKeyDown={onKeyDown}>
              {stackLayers.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  id={`sx-tab-${l.id}`}
                  aria-selected={sel === l.id}
                  aria-controls="sx-panel"
                  tabIndex={sel === l.id ? 0 : -1}
                  ref={(el) => { tabs.current[l.id] = el; }}
                  className={`sx-layer ${l.status}${l.cross ? " cross" : ""}${current === l.id ? " pulse" : ""}`}
                  onClick={() => setSel(l.id)}
                >
                  <span className="sx-dot" aria-hidden="true" />
                  <span className="sx-name">{l.name}</span>
                  <span className="sx-short mono">{l.short}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="sx-right">
            <Reveal className="sx-panel" id="sx-panel" role="tabpanel" aria-labelledby={`sx-tab-${sel}`} tabIndex={0}>
              <p className={`sx-status mono ${layer.status}`}>{STATUS[layer.status]}</p>
              <h3 className="sx-title display">{layer.name}</h3>
              <p className="sx-blurb">{layer.blurb}</p>
              {layer.work.length > 0 && (
                <ul className="bullets">
                  {layer.work.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              )}
              {layer.tags.length > 0 && (
                <ul className="tags">
                  {layer.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </Reveal>

            <Reveal className="sx-trace" delay={100}>
              <div className="sx-trace-head">
                <p className="mono">Simplified HFP connection · illustrative</p>
                <button type="button" className="textlink mono" onClick={play}>
                  <FiRotateCcw aria-hidden="true" /> Replay
                </button>
              </div>
              <ol className="sx-log" aria-label="Simplified HFP connection trace, illustrative">
                {hfpTrace.map((r, i) => (
                  <li key={r.t} className={`${i < shown ? "on" : ""}${r.layer === sel ? " hl" : ""}`}>
                    <span className="t">{r.t}</span>
                    <span className={`proto p-${r.layer}`}>{r.proto}</span>
                    <span className="msg">{r.msg}</span>
                    <em>{r.note}</em>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
