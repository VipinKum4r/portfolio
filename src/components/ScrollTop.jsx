import { useEffect, useRef, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { prefersReducedMotion } from "../utils/helpers";

const R = 20;
const C = 2 * Math.PI * R;

/** Floating gauge: the ring fills as you scroll, click to jump back to the top. */
export default function ScrollTop() {
  const ring = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - p));
      setShow(h.scrollTop > 600);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <button
      type="button"
      className={`totop${show ? " show" : ""}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle className="totop-track" cx="24" cy="24" r={R} />
        <circle className="totop-ring" cx="24" cy="24" r={R} ref={ring} strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}
