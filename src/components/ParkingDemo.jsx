import { useEffect, useMemo, useRef, useState } from "react";
import { GUIDE_MAX_ANGLE, describeAngle, guideShapes, prefersReducedMotion } from "../utils/helpers";
import Reveal from "./Reveal";

const SWEEP_MS = 3600;

/** Illustrative reverse-camera overlay: the guidelines bend with the steering angle. */
export default function ParkingDemo() {
  const [angle, setAngle] = useState(0);
  const root = useRef(null);
  const sweep = useRef({ raf: 0, done: false });
  const shapes = useMemo(() => guideShapes(angle), [angle]);

  const stopSweep = () => {
    window.cancelAnimationFrame(sweep.current.raf);
    sweep.current.done = true;
  };

  // A short left-right sweep the first time the demo is seen, so it is obvious the view is live.
  useEffect(() => {
    const el = root.current;
    const state = sweep.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || state.done) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          if (state.done) return;
          const t = Math.min(1, (now - start) / SWEEP_MS);
          setAngle(Math.round(Math.sin(t * Math.PI * 2) * 18 * (1 - t * 0.35)));
          if (t < 1) state.raf = requestAnimationFrame(tick);
          else setAngle(0);
        };
        state.raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(state.raf);
    };
  }, []);

  return (
    <Reveal className="cam" delay={80}>
      <div ref={root} className="cam-grid">
        <figure className="cam-view">
          <svg viewBox="0 0 400 240" role="img" aria-label={`Illustrative reverse-camera view with parking guidelines, steering ${describeAngle(angle)}`}>
            <defs>
              <linearGradient id="cam-ground" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1a2029" />
                <stop offset="1" stopColor="#0b0e12" />
              </linearGradient>
            </defs>
            <rect width="400" height="240" fill="url(#cam-ground)" />
            {[1, 2, 3, 4, 5].map((m) => (
              <line key={m} className="cam-grid-line" x1="0" x2="400" y1={-8 + 150 / (m + 0.5)} y2={-8 + 150 / (m + 0.5)} />
            ))}
            <g className="cam-lines" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {shapes.lines.map((l) => (
                <path key={`${l.zone}${l.side}`} className={`zone-${l.zone}`} d={l.d} />
              ))}
              {shapes.bars.map((b) => (
                <path key={b.zone} className={`zone-${b.zone} bar`} d={b.d} />
              ))}
            </g>
            <path className="cam-bumper" d="M0 240 V212 Q200 196 400 212 V240 Z" />
          </svg>
          <figcaption className="mono">Illustrative · not a client asset</figcaption>
        </figure>

        <div className="cam-copy">
          <p className="cam-kicker mono">Application layer · try it</p>
          <h3 className="cam-title display">Reverse-camera guidelines</h3>
          <p className="cam-text">
            The parking overlay I built and shipped on the TCC805x platform draws guidelines that follow the steering angle. This is a small recreation of the idea: drag the slider and the path bends with the wheel.
          </p>
          <label className="cam-slider">
            <span className="mono">
              Steering <b>{describeAngle(angle)}</b>
            </span>
            <input
              type="range"
              min={-GUIDE_MAX_ANGLE}
              max={GUIDE_MAX_ANGLE}
              step="1"
              value={angle}
              aria-valuetext={describeAngle(angle)}
              onPointerDown={stopSweep}
              onKeyDown={stopSweep}
              onChange={(e) => {
                stopSweep();
                setAngle(Number(e.target.value));
              }}
            />
          </label>
          <div className="cam-foot">
            <ul className="cam-key mono" aria-label="Distance zones">
              <li><i className="zone-stop" />0–1 m stop</li>
              <li><i className="zone-caution" />1–2 m caution</li>
              <li><i className="zone-clear" />2–4.5 m clear</li>
            </ul>
            <button type="button" className="textlink mono" onClick={() => { stopSweep(); setAngle(0); }}>
              Centre wheel
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
