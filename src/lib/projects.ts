import type { Project, ProjectCategory, ProjectStatus } from "../types/portfolio";
import { publishedUnique } from "./content";

export const ALL_PROJECTS = "All Projects" as const;
export type ProjectFilter = typeof ALL_PROJECTS | ProjectCategory;

export const PROJECT_FILTERS: ProjectFilter[] = [
  ALL_PROJECTS,
  "AI Applications",
  "Healthcare",
  "Finance",
  "Business Applications",
  "Client Work",
  "AI Agents",
  "Experiments",
];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "Live",
  completed: "Completed",
  "in-development": "In Development",
  prototype: "Prototype",
  "learning-project": "Learning Project",
};

/** Published, de-duplicated; featured projects first, otherwise file order. */
export function prepareProjects(items: Project[]): Project[] {
  const list = publishedUnique(items);
  return [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
}

export function filterProjects(items: Project[], filter: ProjectFilter): Project[] {
  return filter === ALL_PROJECTS ? items : items.filter((p) => p.categories.includes(filter));
}

/** Only filters that match at least one project. "All Projects" is always first. */
export function availableProjectFilters(items: Project[]): ProjectFilter[] {
  return PROJECT_FILTERS.filter(
    (filter) => filter === ALL_PROJECTS || items.some((p) => p.categories.includes(filter)),
  );
}
