import type { SectionId, VisitorAction, VisitorCard } from "../types/portfolio";

export interface ResolvedAction {
  key: string;
  label: string;
  kind: VisitorAction["kind"];
  href: string;
  primary: boolean;
  download?: boolean;
  /** For "discuss": the enquiry type to preselect (only set if the form offers it). */
  enquiryType?: string;
}

export interface ResolvedCard {
  id: string;
  heading: string;
  description: string;
  actions: ResolvedAction[];
}

interface Context {
  /** Sections that are currently shown on the page. */
  sections: ReadonlySet<SectionId>;
  /** Resolved resume URL, if the file exists. */
  resumeUrl?: string;
  /** Options offered by the contact form. */
  enquiryTypes: readonly string[];
}

/**
 * Turns the configured visitor cards into what can actually be shown.
 * Actions whose target is missing are dropped, and a card with no actions is dropped.
 */
export function resolveVisitorCards(cards: VisitorCard[], context: Context): ResolvedCard[] {
  const resolved: ResolvedCard[] = [];
  for (const card of cards) {
    const actions: ResolvedAction[] = [];
    card.actions.forEach((action, index) => {
      const key = `${card.id}-${index}`;
      const base = { key, label: action.label, kind: action.kind, primary: Boolean(action.primary) };
      if (action.kind === "section" && action.sectionId && context.sections.has(action.sectionId)) {
        actions.push({ ...base, href: `#${action.sectionId}` });
      } else if (action.kind === "resume" && context.resumeUrl) {
        actions.push({ ...base, href: context.resumeUrl, download: true });
      } else if (action.kind === "discuss" && context.sections.has("contact")) {
        const offered = action.enquiryType && context.enquiryTypes.includes(action.enquiryType);
        actions.push({ ...base, href: "#contact", enquiryType: offered ? action.enquiryType : undefined });
      }
    });
    if (actions.length > 0) {
      // Keep one clear main button: if the configured primary was hidden, promote the first.
      if (!actions.some((a) => a.primary)) actions[0] = { ...actions[0], primary: true };
      resolved.push({ id: card.id, heading: card.heading, description: card.description, actions });
    }
  }
  return resolved;
}
