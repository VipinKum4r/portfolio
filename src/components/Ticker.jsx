import { tickerItems } from "../data/constants";

// Each half repeats the list so the strip stays seamless on very wide screens.
const HALF = [...tickerItems, ...tickerItems];

/** Decorative scrolling strip of key technologies (hidden from assistive tech). */
export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <ul key={k}>
            {HALF.map((t, i) => (
              <li key={`${t}-${i}`} className="mono">{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
