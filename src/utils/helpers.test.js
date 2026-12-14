import { GUIDE_MAX_ANGLE, GUIDE_ZONES, describeAngle, filterCommands, guideShapes, projectGuide, sentences, yearsSince } from "./helpers";

const cmds = [
  { id: "a", label: "Go to Projects", group: "Navigate", keywords: ["work"] },
  { id: "b", label: "EventLoop — GTest Coverage", group: "Projects", keywords: ["C++17", "cmake"] },
  { id: "c", label: "Open GitHub profile", group: "Links", keywords: ["code"] },
];

describe("filterCommands", () => {
  test("empty query returns everything", () => {
    expect(filterCommands(cmds, "  ")).toHaveLength(3);
  });
  test("matches labels, groups and keywords, case-insensitively", () => {
    expect(filterCommands(cmds, "GITHUB").map((c) => c.id)).toEqual(["c"]);
    expect(filterCommands(cmds, "cmake").map((c) => c.id)).toEqual(["b"]);
    expect(filterCommands(cmds, "links").map((c) => c.id)).toEqual(["c"]);
  });
  test("every word must match", () => {
    expect(filterCommands(cmds, "go projects").map((c) => c.id)).toEqual(["a"]);
    expect(filterCommands(cmds, "github cmake")).toEqual([]);
  });
  test("label-prefix matches rank before other matches", () => {
    const list = [
      { id: "x", label: "Alpha beta", group: "G", keywords: [] },
      { id: "y", label: "Beta alpha", group: "G", keywords: [] },
    ];
    expect(filterCommands(list, "beta").map((c) => c.id)).toEqual(["y", "x"]);
  });
});

describe("yearsSince", () => {
  test("counts whole years", () => {
    expect(yearsSince(2023, 12, new Date(2026, 11, 10))).toBe(3);
    expect(yearsSince(2023, 12, new Date(2026, 10, 30))).toBe(2);
  });
  test("never negative", () => {
    expect(yearsSince(2030, 1, new Date(2026, 0, 1))).toBe(0);
  });
});

describe("sentences", () => {
  test("splits on sentence boundaries but keeps versions like C++14/17 intact", () => {
    const out = sentences("Built C++14/17 modules. Fixed ~20 defects (HFP/PBAP). Wrote tests.");
    expect(out).toEqual(["Built C++14/17 modules.", "Fixed ~20 defects (HFP/PBAP).", "Wrote tests."]);
  });
});

describe("reverse-camera guideline model", () => {
  test("straight guidelines mirror each other around the centre line", () => {
    [0.25, 1, 2.5, 4.5].forEach((z) => {
      const l = projectGuide(0, z, -1);
      const r = projectGuide(0, z, 1);
      expect(l.x + r.x).toBeCloseTo(400, 5);
      expect(l.y).toBeCloseTo(r.y, 5);
    });
  });

  test("lines converge and rise towards the horizon with distance", () => {
    const near = projectGuide(0, 0.25, 1);
    const far = projectGuide(0, 4.5, 1);
    expect(far.y).toBeLessThan(near.y);
    expect(far.x).toBeLessThan(near.x);
  });

  test("steering right bends the far end of both lines to the right", () => {
    [-1, 1].forEach((side) => {
      expect(projectGuide(20, 4.5, side).x).toBeGreaterThan(projectGuide(0, 4.5, side).x);
      expect(projectGuide(-20, 4.5, side).x).toBeLessThan(projectGuide(0, 4.5, side).x);
    });
  });

  test("the bumper end of the lines does not move much with steering", () => {
    const shift = Math.abs(projectGuide(GUIDE_MAX_ANGLE, 0.25, 1).x - projectGuide(0, 0.25, 1).x);
    expect(shift).toBeLessThan(6);
  });

  test("produces a path per zone and side, and a bar per zone, with finite numbers", () => {
    [-GUIDE_MAX_ANGLE, 0, GUIDE_MAX_ANGLE].forEach((a) => {
      const { lines, bars } = guideShapes(a);
      expect(lines).toHaveLength(GUIDE_ZONES.length * 2);
      expect(bars).toHaveLength(GUIDE_ZONES.length);
      [...lines, ...bars].forEach((shape) => expect(shape.d).not.toMatch(/NaN|Infinity/));
    });
  });

  test("each guideline is a smooth sweep at every steering angle (no hook at the far end)", () => {
    [-GUIDE_MAX_ANGLE, -14, 0, 14, GUIDE_MAX_ANGLE].forEach((a) => {
      [-1, 1].forEach((side) => {
        const xs = [];
        for (let z = 0.25; z <= 4.5; z += 0.25) xs.push(projectGuide(a, z, side).x);
        const diffs = xs.slice(1).map((x, i) => x - xs[i]);
        const monotone = diffs.every((d) => d <= 1e-9) || diffs.every((d) => d >= -1e-9);
        expect(monotone).toBe(true);
      });
    });
  });

  test("describeAngle", () => {
    expect(describeAngle(0)).toBe("straight");
    expect(describeAngle(12)).toBe("12° right");
    expect(describeAngle(-7)).toBe("7° left");
  });
});
