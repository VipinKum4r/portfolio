import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils/helpers";

const fmt = (v, d) => v.toFixed(d);

/** Counts from 0 to `to` the first time it is visible (static if reduced motion). */
export default function CountUp({ to, prefix = "", suffix = "", decimals = 0, duration = 1400 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) {
      if (el) el.textContent = `${prefix}${fmt(to, decimals)}${suffix}`;
      return undefined;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${prefix}${fmt(to * eased, decimals)}${suffix}`;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, prefix, suffix, decimals, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {fmt(prefersReducedMotion() ? to : 0, decimals)}
      {suffix}
    </span>
  );
}
