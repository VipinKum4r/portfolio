import { Bio, projects, experiences, skills } from "./constants";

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
});
