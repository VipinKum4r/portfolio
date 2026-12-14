import { useEffect, useMemo, useRef, useState } from "react";
import { FiCompass, FiFolder, FiLink, FiSearch, FiTerminal, FiZap } from "react-icons/fi";
import { useDialog } from "../hooks";
import { filterCommands } from "../utils/helpers";

const ICONS = { Navigate: FiCompass, Projects: FiFolder, Links: FiLink, Actions: FiZap, Terminal: FiTerminal };

export default function CommandPalette({ open, onClose, commands }) {
  const ref = useDialog(open);
  const listRef = useRef(null);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const results = useMemo(() => filterCommands(commands, q), [commands, q]);

  useEffect(() => {
    if (open) {
      setQ("");
      setI(0);
    }
  }, [open]);
  useEffect(() => setI(0), [q]);
  useEffect(() => {
    const el = listRef.current && listRef.current.children[i];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }, [i]);

  const run = (c) => {
    if (!c) return;
    ref.current.close(); // close first so focus is restored before the action runs
    c.run();
  };

  const onKeyDown = (e) => {
    const n = results.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setI((v) => (n ? (v + 1) % n : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setI((v) => (n ? (v - 1 + n) % n : 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setI(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setI(Math.max(0, n - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[i]);
    }
  };

  const active = results[i];
  return (
    <dialog
      ref={ref}
      className="pal"
      aria-label="Command palette"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="pal-box">
        <div className="pal-input">
          <FiSearch aria-hidden="true" />
          <input
            role="combobox"
            aria-expanded="true"
            aria-controls="pal-list"
            aria-autocomplete="list"
            aria-activedescendant={active ? `pal-${active.id}` : undefined}
            aria-label="Search commands"
            placeholder="Type a command or search…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            spellCheck="false"
          />
          <kbd>esc</kbd>
        </div>
        <ul id="pal-list" role="listbox" aria-label="Commands" ref={listRef} className="pal-list">
          {results.map((c, idx) => {
            const Icon = ICONS[c.group] || FiZap;
            return (
              <li
                key={c.id}
                id={`pal-${c.id}`}
                role="option"
                aria-selected={idx === i}
                className={idx === i ? "on" : undefined}
                onMouseMove={() => idx !== i && setI(idx)}
                onClick={() => run(c)}
              >
                <Icon aria-hidden="true" />
                <span className="pal-label">{c.label}</span>
                <span className="pal-group mono">{c.group}</span>
              </li>
            );
          })}
        </ul>
        {results.length === 0 && (
          <p className="pal-empty" role="status">
            No matches for “{q}”
          </p>
        )}
        <p className="pal-foot mono" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </p>
      </div>
    </dialog>
  );
}
