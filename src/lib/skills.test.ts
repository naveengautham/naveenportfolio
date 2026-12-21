import { describe, expect, it } from "vitest";
import { portfolioData } from "../data/portfolioData";
import { availableLevels, filterSkillGroups } from "./skills";

const groups = portfolioData.technicalSkills.groups;

describe("skills", () => {
  it("lists only levels that are used, in display order", () => {
    expect(availableLevels(groups)).toEqual(["professional", "hands-on", "learning"]);
  });

  it("keeps every group when showing all skills", () => {
    expect(filterSkillGroups(groups, "all")).toHaveLength(8);
  });

  it("filters skills by level and drops groups that end up empty", () => {
    const learning = filterSkillGroups(groups, "learning");
    expect(learning.map((g) => g.id)).toEqual(["generative-ai", "learning"]);
    expect(learning.flatMap((g) => g.skills).every((s) => s.level === "learning")).toBe(true);
    expect(filterSkillGroups(groups, "foundational")).toEqual([]);
  });

  it("leaves unclassified skills out of every level filter", () => {
    const names = ["professional", "hands-on", "learning"].flatMap((level) =>
      filterSkillGroups(groups, level as "professional").flatMap((g) => g.skills.map((s) => s.name)),
    );
    for (const unclassified of ["Webpack", "WinSCP", "Scrum", "Claude", "Gemini", "Google AI Studio"]) {
      expect(names).not.toContain(unclassified);
    }
  });
});
