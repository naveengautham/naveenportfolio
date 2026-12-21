import type { EvolutionMilestone, ExperienceEntry } from "../types/portfolio";
import { publishedUnique } from "./content";

export interface TimelineItem {
  id: string;
  /** Four-digit year, or "Next". */
  year: string;
  text?: string;
  /** Experience card shown under this milestone. */
  entry?: ExperienceEntry;
}

/** "Next" sorts above everything, then years newest first. Unparseable years go last. */
export function yearKey(year: string): number {
  if (year.trim().toLowerCase() === "next") return Number.POSITIVE_INFINITY;
  const value = Number.parseInt(year, 10);
  return Number.isFinite(value) ? value : Number.NEGATIVE_INFINITY;
}

/**
 * Merges career milestones and employment into ONE newest-first timeline.
 * - A milestone with `experienceId` carries that company's card.
 * - An experience entry that no milestone mentions is still shown, at its start year,
 *   so adding a company never needs a matching milestone.
 * - Milestones with the same year keep the order they have in the data file.
 */
export function buildTimeline(
  experience: ExperienceEntry[],
  milestones: EvolutionMilestone[],
): TimelineItem[] {
  const entries = publishedUnique(experience);
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const used = new Set<string>();

  const items: TimelineItem[] = [];
  const seen = new Set<string>();
  for (const milestone of milestones) {
    if (seen.has(milestone.id)) continue; // ignore duplicate milestone ids
    seen.add(milestone.id);
    const entry = milestone.experienceId ? byId.get(milestone.experienceId) : undefined;
    if (entry && used.has(entry.id)) continue; // one card per company
    if (entry) used.add(entry.id);
    items.push({ id: milestone.id, year: milestone.year, text: milestone.text, entry });
  }

  for (const entry of entries) {
    if (!used.has(entry.id)) {
      items.push({ id: `experience-${entry.id}`, year: entry.start.slice(0, 4), entry });
    }
  }

  // Array.prototype.sort is stable, so equal years keep their authored order.
  return items.sort((a, b) => yearKey(b.year) - yearKey(a.year) || 0);
}
