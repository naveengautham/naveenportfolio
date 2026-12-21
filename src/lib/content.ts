import type {
  Achievement,
  ExperienceEntry,
  PortfolioData,
  Publishable,
} from "../types/portfolio.ts";
import { completedYears, monthsBetween, yearMonthSortValue } from "./dates.ts";

/** Entries are published unless they explicitly say `published: false`. */
export function isPublished<T extends Publishable>(item: T): boolean {
  return item.published !== false;
}

/** Published entries only, with later duplicates of the same `id` dropped. */
export function publishedUnique<T extends Publishable & { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (!isPublished(item) || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

/** Experience entries, newest first. */
export function sortExperience(entries: ExperienceEntry[]): ExperienceEntry[] {
  return publishedUnique(entries)
    .slice()
    .sort((a, b) => yearMonthSortValue(b.start) - yearMonthSortValue(a.start));
}

/** Number of distinct organisations (a company that appears twice counts once). */
export function countOrganisations(entries: ExperienceEntry[]): number {
  return new Set(publishedUnique(entries).map((entry) => entry.company.trim().toLowerCase())).size;
}

export interface Tokens {
  experienceYears: number;
  organisationCount: number;
}

export function getTokens(data: PortfolioData, now: Date): Tokens {
  return {
    experienceYears: completedYears(data.personalInformation.careerStart, now),
    organisationCount: countOrganisations(data.experience),
  };
}

/** Replaces {{experienceYears}} and {{organisationCount}}. Unknown tokens are left untouched. */
export function interpolate(text: string, tokens: Tokens): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    key in tokens ? String(tokens[key as keyof Tokens]) : match,
  );
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}

/** About-section statistics. Calculated from data; a stat of 0 is hidden. */
export function getStats(data: PortfolioData, now: Date): Stat[] {
  const tokens = getTokens(data, now);
  const credentials = publishedUnique(data.certifications.items).length;
  const assessments = publishedUnique<Achievement>(data.achievements.items).filter(
    (item) => item.kind === "assessment",
  ).length;

  const stats: Stat[] = [
    { id: "years", value: `${tokens.experienceYears}+`, label: "Years of Experience" },
    { id: "organisations", value: String(tokens.organisationCount), label: "IT Organisations" },
    {
      id: "credentials",
      value: String(credentials),
      label: "Unique Credentials and Learning Records",
    },
    {
      id: "assessments",
      value: String(assessments),
      label: "LinkedIn Skill Assessments Passed",
    },
  ];
  return stats.filter((stat) => Number.parseInt(stat.value, 10) > 0);
}

/** Duration of an experience entry, in months. The end defaults to the current month. */
export function experienceMonths(entry: ExperienceEntry, now: Date): number {
  return monthsBetween(entry.start, entry.end ?? now);
}

/** "linkedin.com/in/name" from a full URL, for display. */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

/** Initials for the header mark: first letters of the first and last name. */
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function hasItems<T>(items: T[] | undefined): items is T[] {
  return Array.isArray(items) && items.length > 0;
}
