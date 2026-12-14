import { Bio, projects, experiences, skills, hfpFaults, hfpTrace, tenure } from "./constants";

describe("portfolio data", () => {
  test("bio has the required links", () => {
    expect(Bio.name).toBeTruthy();
    expect(Bio.email).toMatch(/@/);
    expect(Bio.github).toMatch(/^https:\/\/github\.com\//);
    expect(Bio.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
  });

  test("project ids are unique and every project has a title and tags", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    projects.forEach((p) => {
      expect(p.title).toBeTruthy();
      expect(p.tags.length).toBeGreaterThan(0);
    });
  });

  test("every project has a case study", () => {
    projects.forEach((p) => {
      expect(p.caseStudy.summary).toBeTruthy();
      expect(p.caseStudy.highlights.length).toBeGreaterThan(0);
    });
  });

  test("experience and skills are non-empty", () => {
    expect(experiences.length).toBeGreaterThan(0);
    expect(skills.every((g) => g.skills.length > 0)).toBe(true);
  });

  test("tenure is derived from the career start and used in the bio", () => {
    expect(tenure).toMatch(/^\d+\+ years$/);
    expect(Bio.description).toContain(tenure);
    expect(Bio.description).not.toMatch(/nearly/i);
  });

  test("every injectable fault points at a real step and is fully described", () => {
    const ids = hfpFaults.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    hfpFaults.forEach((f) => {
      expect(Number.isInteger(f.at)).toBe(true);
      expect(f.at).toBeGreaterThan(0);
      expect(f.at).toBeLessThan(hfpTrace.length);
      ["label", "symptom", "look", "cause", "fix"].forEach((k) => expect(f[k]).toBeTruthy());
      expect(f.row.msg).toBeTruthy();
      expect(f.row.note).toBeTruthy();
    });
  });
});
