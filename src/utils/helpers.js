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

/* ---------- Reverse-camera guideline model (illustrative, not a real calibration) ---------- */

const GUIDE = {
  halfWidth: 0.9, // m, half the vehicle width
  wheelbase: 2.7, // m
  camHeight: 1.0, // m above the ground
  camBack: 0.5, // m between the camera and the rear bumper
  focal: 150, // px, in the 400x240 view box
  horizon: -8, // px
  centerX: 200, // px
  bend: 0.3, // damps the small-angle path so the far end stays a smooth arc instead of hooking back
};

export const GUIDE_MAX_ANGLE = 28; // degrees of road-wheel angle
export const GUIDE_ZONES = [
  { id: "stop", from: 0.25, to: 1 },
  { id: "caution", from: 1, to: 2 },
  { id: "clear", from: 2, to: 4.5 },
];

/** Projects a point on a guideline (z metres behind the bumper, side -1 | 1) onto the view box. */
export function projectGuide(angleDeg, z, side) {
  const kappa = Math.tan((angleDeg * Math.PI) / 180) / GUIDE.wheelbase;
  const lateral = side * GUIDE.halfWidth + (GUIDE.bend * kappa * z * z) / 2; // small-angle path of the rear axle
  const depth = z + GUIDE.camBack;
  return {
    x: GUIDE.centerX + (GUIDE.focal * lateral) / depth,
    y: GUIDE.horizon + (GUIDE.focal * GUIDE.camHeight) / depth,
  };
}

const STEP = 0.25;
const fmt = (n) => n.toFixed(1);

/** SVG path data for every coloured guideline segment plus the distance bars between the two sides. */
export function guideShapes(angleDeg) {
  const lines = [];
  GUIDE_ZONES.forEach((zone) => {
    [-1, 1].forEach((side) => {
      const pts = [];
      for (let z = zone.from; z < zone.to + 1e-9; z += STEP) {
        const { x, y } = projectGuide(angleDeg, Math.min(z, zone.to), side);
        pts.push(`${fmt(x)} ${fmt(y)}`);
      }
      lines.push({ zone: zone.id, side, d: `M${pts.join(" L")}` });
    });
  });
  const bars = [1, 2, 4.5].map((z, i) => {
    const l = projectGuide(angleDeg, z, -1);
    const r = projectGuide(angleDeg, z, 1);
    return { zone: GUIDE_ZONES[i].id, d: `M${fmt(l.x)} ${fmt(l.y)} L${fmt(r.x)} ${fmt(r.y)}` };
  });
  return { lines, bars };
}

/** Human-readable steering angle, e.g. "12° right", "straight". */
export function describeAngle(angleDeg) {
  const a = Math.round(Math.abs(angleDeg));
  if (a === 0) return "straight";
  return `${a}° ${angleDeg > 0 ? "right" : "left"}`;
}
