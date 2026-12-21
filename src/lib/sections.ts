import type { NavItem, PortfolioData, SectionId } from "../types/portfolio";
import { publishedUnique } from "./content";

/** Page order. Sections without content are skipped automatically. */
export const SECTION_ORDER: SectionId[] = [
  "about",
  "experience",
  "work",
  "projects",
  "skills",
  "credentials",
  "learning",
  "achievements",
  "services",
  "contact",
];

/** Short label used in the section divider ("01 ... ABOUT"). */
export const SECTION_TITLES: Record<SectionId, string> = {
  about: "About",
  experience: "Experience",
  work: "Enterprise Work",
  projects: "Projects",
  skills: "Expertise",
  credentials: "Credentials",
  learning: "Learning",
  achievements: "Achievements",
  services: "Services",
  contact: "Contact",
};

export interface SectionMeta {
  id: SectionId;
  title: string;
  /** Two-digit label, for example "03". Numbers close up when a section is hidden. */
  number: string;
}

export function sectionHasContent(id: SectionId, data: PortfolioData): boolean {
  switch (id) {
    case "about":
    case "contact":
      return true;
    case "experience":
      return publishedUnique(data.experience).length > 0;
    case "work":
      return publishedUnique(data.enterpriseWork.items).length > 0;
    case "projects":
      return publishedUnique(data.projects.items).length > 0;
    case "skills":
      return publishedUnique(data.technicalSkills.groups).length > 0;
    case "credentials":
      return publishedUnique(data.certifications.items).length > 0;
    case "learning":
      return (
        data.learningJourney.focusAreas.length > 0 || data.learningJourney.activities.length > 0
      );
    case "achievements":
      return publishedUnique(data.achievements.items).length > 0;
    case "services":
      return data.services.items.length > 0;
  }
}

export function buildSections(data: PortfolioData): SectionMeta[] {
  return SECTION_ORDER.filter((id) => sectionHasContent(id, data)).map((id, index) => ({
    id,
    title: SECTION_TITLES[id],
    number: String(index + 1).padStart(2, "0"),
  }));
}

/** Navigation limited to sections that exist. */
export function buildNavigation(data: PortfolioData, sections: SectionMeta[]) {
  const visible = new Set(sections.map((section) => section.id));
  const keep = (items: NavItem[]) => items.filter((item) => visible.has(item.sectionId));
  return { primary: keep(data.navigation.primary), more: keep(data.navigation.more) };
}
