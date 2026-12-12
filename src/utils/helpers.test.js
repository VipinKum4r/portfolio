import { filterCommands, sentences, yearsSince } from "./helpers";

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
