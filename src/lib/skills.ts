import type { SkillGroup, SkillLevel } from "../types/portfolio";
import { publishedUnique } from "./content";

export const SKILL_LEVELS: SkillLevel[] = ["professional", "hands-on", "learning", "foundational"];

export const SKILL_LEVEL_LABELS: Record<SkillLevel, string> = {
  professional: "Professional Experience",
  "hands-on": "Hands-on Projects",
  learning: "Currently Learning",
  foundational: "Foundational Knowledge",
};

export type SkillFilter = "all" | SkillLevel;

/** Levels that at least one published skill uses, in display order. */
export function availableLevels(groups: SkillGroup[]): SkillLevel[] {
  const used = new Set(groups.flatMap((group) => group.skills.map((skill) => skill.level)));
  return SKILL_LEVELS.filter((level) => used.has(level));
}

/** Groups limited to the selected level. Empty groups are dropped. */
export function filterSkillGroups(groups: SkillGroup[], filter: SkillFilter): SkillGroup[] {
  const published = publishedUnique(groups);
  if (filter === "all") return published.filter((group) => group.skills.length > 0);
  return published
    .map((group) => ({ ...group, skills: group.skills.filter((skill) => skill.level === filter) }))
    .filter((group) => group.skills.length > 0);
}
