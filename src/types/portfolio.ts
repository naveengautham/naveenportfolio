/**
 * Types for the centralised portfolio content in `src/data/portfolioData.ts`.
 *
 * Conventions
 * - Dates are `YYYY-MM` strings (see `YearMonth`). Leave a date out if it is unknown.
 * - Every optional field is hidden by the UI when it is missing or empty.
 * - `published: false` keeps an entry in the file but hides it from the site.
 *   Entries are published unless they say otherwise.
 */

/** `YYYY-MM`, for example `2022-09`. */
export type YearMonth = string;

export type SectionId =
  | "about"
  | "experience"
  | "work"
  | "projects"
  | "skills"
  | "credentials"
  | "learning"
  | "achievements"
  | "services"
  | "contact";

export interface Publishable {
  /** Set to `false` to hide this entry. Defaults to published. */
  published?: boolean;
}

export interface PersonalInformation {
  fullName: string;
  designation: string;
  organisation: string;
  location: string;
  email?: string;
  phone?: string;
  /** Start of professional career. Drives the "years of experience" figures. */
  careerStart: YearMonth;
  /** Start date with the current employer. */
  currentEmployerStart: YearMonth;
  /** File inside `/Assets` (bundled by Vite). */
  photo: { file: string; alt: string };
}

export interface ProfessionalSummary {
  /** Hero headline lines. The last line is rendered in italics. */
  headline: string[];
  /** Hero introduction. Supports `{{experienceYears}}` and `{{organisationCount}}`. */
  intro: string;
  about: {
    /** Heading lines. The last line is rendered in italics. */
    heading: string[];
    paragraphs: string[];
  };
}

export interface Availability {
  /** Short line shown next to the pulsing dot in the hero. */
  indicator: string;
  /** Longer list of what you are open to (shown in the contact section). */
  openTo: string[];
}

export interface NavItem {
  label: string;
  sectionId: SectionId;
}

export interface Navigation {
  /** Always visible in the desktop header. */
  primary: NavItem[];
  /** Grouped under a "More" menu on desktop. All items appear in the mobile menu. */
  more: NavItem[];
}

export interface ExperienceEntry extends Publishable {
  /** Unique, URL-safe. Also the logo file name: `public/company-logos/<id>.svg|png|webp`. */
  id: string;
  company: string;
  designation: string;
  employmentType?: string;
  start: YearMonth;
  /** Omit for the current role. */
  end?: YearMonth;
  location?: string;
  industry?: string;
  description?: string;
  responsibilities?: string[];
  technologies?: string[];
}

export interface EnterpriseWorkItem extends Publishable {
  id: string;
  title: string;
  description: string;
  tags?: string[];
}

export type ProjectCategory =
  | "AI Applications"
  | "Healthcare"
  | "Finance"
  | "Business Applications"
  | "Client Work"
  | "AI Agents"
  | "Experiments";

export type ProjectStatus =
  | "live"
  | "completed"
  | "in-development"
  | "prototype"
  | "learning-project";

export interface Project extends Publishable {
  /** Unique, URL-safe. Screenshot file: `public/projects/<id>.webp|png|jpg`. */
  id: string;
  title: string;
  subtitle?: string;
  categories: ProjectCategory[];
  /** For example "Independent Project" or "Hands-on Learning Project". */
  projectType?: string;
  status?: ProjectStatus;
  description: string;
  problem?: string;
  solution?: string;
  features?: string[];
  stack?: string[];
  /** AI services or models used, if any. */
  aiIntegration?: string[];
  /** Alt text for the screenshot. Describe anonymised demo data only. */
  screenshotAlt?: string;
  liveUrl?: string;
  repoUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
}

export type CertificationCategory =
  | "Generative AI"
  | "Agentic AI"
  | "AI Development Tools"
  | "Front-End Development"
  | "Professional Development";

export type CredentialType =
  | "professional-certification"
  | "skill-badge"
  | "course-completion"
  | "workshop"
  | "professional-learning";

export interface Certification extends Publishable {
  /**
   * Unique, URL-safe. Asset files are matched by this id:
   * `public/certificates/<id>.pdf|png|jpg|jpeg|webp` and optional
   * thumbnail `public/certificates/<id>-thumb.webp|png|jpg`.
   */
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  type: CredentialType;
  issued?: YearMonth;
  expires?: YearMonth;
  credentialId?: string;
  /** Public page that proves the credential. Do not use for programme pages. */
  verifyUrl?: string;
  /** Link to the programme itself. Shown as "View programme", never as verification. */
  programmeUrl?: string;
  featured?: boolean;
}

export type SkillLevel = "professional" | "hands-on" | "learning" | "foundational";

export interface Skill {
  name: string;
  /** Leave out when there is not enough evidence to classify the skill. */
  level?: SkillLevel;
}

export interface SkillGroup extends Publishable {
  id: string;
  title: string;
  skills: Skill[];
}

export type LearningStatus = "completed" | "hands-on-practice" | "currently-learning" | "exploring";

export interface LearningItem {
  title: string;
  description?: string;
  /** Only use "completed" when a credential or similar evidence exists. */
  status?: LearningStatus;
}

export interface LearningJourney {
  heading: string[];
  description: string;
  focusAreas: LearningItem[];
  activities: LearningItem[];
}

export type AchievementKind = "assessment" | "credential" | "career" | "internal";

export interface Achievement extends Publishable {
  id: string;
  /** Supports `{{experienceYears}}` and `{{organisationCount}}`. */
  text: string;
  /** "assessment" items are counted in the About statistics. */
  kind?: AchievementKind;
}

export interface Education {
  institution: string;
  degree: string;
  specialisation?: string;
  startYear?: number;
  endYear?: number;
}

export type SocialKind = "linkedin" | "github" | "other";

export interface SocialLink {
  label: string;
  url: string;
  kind: SocialKind;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface Services {
  heading: string[];
  items: ServiceItem[];
  ctaLabel: string;
}

export interface ContactConfig {
  heading: string[];
  intro: string;
  enquiryTypes: string[];
}

export interface ResumeConfig {
  /** File name inside `public/resume/`. The buttons stay hidden until it exists. */
  file: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  /** Production URL without a trailing slash. Used for canonical, Open Graph and sitemap. */
  siteUrl: string;
  locale: string;
}

export interface PortfolioData {
  personalInformation: PersonalInformation;
  professionalSummary: ProfessionalSummary;
  availability: Availability;
  navigation: Navigation;
  experience: ExperienceEntry[];
  experienceSection: {
    heading: string[];
    /** Supports `{{organisationCount}}`. */
    description?: string;
  };
  enterpriseWork: {
    heading: string[];
    description: string;
    items: EnterpriseWorkItem[];
  };
  projects: {
    heading: string[];
    description: string;
    items: Project[];
  };
  certifications: {
    heading: string[];
    description: string;
    items: Certification[];
  };
  technicalSkills: {
    heading: string[];
    description: string;
    groups: SkillGroup[];
  };
  learningJourney: LearningJourney;
  achievements: {
    heading: string[];
    description: string;
    items: Achievement[];
  };
  education: Education[];
  socialLinks: SocialLink[];
  services: Services;
  contact: ContactConfig;
  resume: ResumeConfig;
  seoMetadata: SeoMetadata;
}
