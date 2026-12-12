/** Case-insensitive AND-match of every query word against label, group and keywords. */
export function filterCommands(commands, query) {
  const q = query.trim().toLowerCase();
  if (!q) return commands;
  const tokens = q.split(/\s+/);
  return commands
    .map((c) => {
      const label = c.label.toLowerCase();
      const hay = `${label} ${c.group} ${(c.keywords || []).join(" ")}`.toLowerCase();
      if (!tokens.every((t) => hay.includes(t))) return null;
      const rank = label.startsWith(tokens[0]) ? 0 : label.includes(tokens[0]) ? 1 : 2;
      return { c, rank };
    })
    .filter(Boolean)
    .sort((a, b) => a.rank - b.rank)
    .map((x) => x.c);
}

/** Whole years elapsed since a given month (1-12) of a year. */
export function yearsSince(year, month, now = new Date()) {
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  return Math.max(0, Math.floor(months / 12));
}

/** Split a paragraph into sentences (used to render long descriptions as bullets). */
export function sentences(text) {
  return text
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
