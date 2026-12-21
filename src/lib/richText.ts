/**
 * Tiny link syntax for story text:  [[Label|project:navibloom]]  or  [[Label|section:services]].
 * A link whose target is not available becomes plain text, so unpublished projects never
 * produce a dead link.
 */

export interface LinkTargets {
  projects: ReadonlySet<string>;
  sections: ReadonlySet<string>;
}

export type Segment =
  | { type: "text"; text: string }
  | { type: "link"; text: string; href: string };

const PATTERN = /\[\[([^|\]]+)\|(project|section):([\w-]+)\]\]/g;

/** Anchor id of a project on the page. Must match the id set in the project component. */
export const projectAnchorId = (projectId: string) => `project-${projectId}`;

export function parseRichText(text: string, targets: LinkTargets): Segment[] {
  const segments: Segment[] = [];
  let last = 0;

  const push = (value: string) => {
    if (!value) return;
    const previous = segments[segments.length - 1];
    if (previous?.type === "text") previous.text += value;
    else segments.push({ type: "text", text: value });
  };

  for (const match of text.matchAll(PATTERN)) {
    const [whole, label, kind, id] = match;
    push(text.slice(last, match.index));
    const available = kind === "project" ? targets.projects.has(id) : targets.sections.has(id);
    if (available) {
      segments.push({
        type: "link",
        text: label,
        href: `#${kind === "project" ? projectAnchorId(id) : id}`,
      });
    } else {
      push(label);
    }
    last = (match.index ?? 0) + whole.length;
  }
  push(text.slice(last));
  return segments;
}

/** The text with link syntax removed, for tests and plain-text uses. */
export const stripRichText = (text: string) => text.replace(PATTERN, "$1");
