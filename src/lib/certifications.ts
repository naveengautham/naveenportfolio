import type { Certification, CertificationCategory, CredentialType } from "../types/portfolio";
import { isExpired, yearMonthSortValue } from "./dates";
import { publishedUnique } from "./content";

export const ALL_CATEGORIES = "All" as const;
export type CertificationFilter = typeof ALL_CATEGORIES | CertificationCategory;

/** Filter order shown in the UI. Categories with no credentials are hidden. */
export const CERTIFICATION_FILTERS: CertificationFilter[] = [
  ALL_CATEGORIES,
  "Generative AI",
  "Agentic AI",
  "AI Development Tools",
  "Front-End Development",
  "Professional Development",
];

export const CREDENTIAL_TYPE_LABELS: Record<CredentialType, string> = {
  "professional-certification": "Professional Certification",
  "skill-badge": "Skill Badge",
  "course-completion": "Course Completion",
  workshop: "Workshop",
  "professional-learning": "Professional Learning",
};

export type ExpiryStatus = "valid" | "expired";

/** `undefined` when the credential has no expiry date. */
export function getExpiryStatus(cert: Certification, now: Date): ExpiryStatus | undefined {
  if (!cert.expires) return undefined;
  return isExpired(cert.expires, now) ? "expired" : "valid";
}

/** Featured first, then newest issue date, undated last, then title. */
export function sortCertifications(items: Certification[]): Certification[] {
  return items.slice().sort((a, b) => {
    if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
    const aDate = yearMonthSortValue(a.issued); // -Infinity when undated, so undated sorts last
    const bDate = yearMonthSortValue(b.issued);
    if (aDate !== bDate) return bDate > aDate ? 1 : -1;
    return a.title.localeCompare(b.title);
  });
}

/** Published, de-duplicated and sorted credentials. */
export function prepareCertifications(items: Certification[]): Certification[] {
  return sortCertifications(publishedUnique(items));
}

export function filterCertifications(
  items: Certification[],
  filter: CertificationFilter,
): Certification[] {
  return filter === ALL_CATEGORIES ? items : items.filter((item) => item.category === filter);
}

/** Only filters that have at least one credential, in display order. */
export function availableFilters(items: Certification[]): CertificationFilter[] {
  return CERTIFICATION_FILTERS.filter(
    (filter) => filter === ALL_CATEGORIES || items.some((item) => item.category === filter),
  );
}

/**
 * What the grid shows.
 * - "All" collapsed: featured credentials only.
 * - "All" expanded: everything.
 * - A category filter: every credential in that category (no collapsing).
 */
export function getVisibleCertifications(
  items: Certification[],
  filter: CertificationFilter,
  expanded: boolean,
): Certification[] {
  const inFilter = filterCertifications(items, filter);
  if (filter !== ALL_CATEGORIES || expanded) return inFilter;
  const featured = inFilter.filter((item) => item.featured);
  // If nothing is featured, fall back to showing everything rather than an empty grid.
  return featured.length > 0 ? featured : inFilter;
}

/** True when the "View All Credentials" toggle is useful. */
export function canExpand(items: Certification[], filter: CertificationFilter): boolean {
  if (filter !== ALL_CATEGORIES) return false;
  const featured = items.filter((item) => item.featured).length;
  return featured > 0 && featured < items.length;
}
