import type { ReactNode } from "react";
import type { Project } from "../types/portfolio";
import { TagList } from "./Tag";

/** True when the project has more to tell than the one-line summary on its row. */
export function hasCaseStudy(project: Project): boolean {
  return Boolean(
    project.problem ||
      project.motivation ||
      project.solution ||
      project.contribution ||
      project.features?.length ||
      project.challenges?.length ||
      project.lessons?.length ||
      project.stack?.length ||
      project.aiIntegration?.length,
  );
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-rule pt-5 md:grid-cols-12 md:gap-8">
      <h4 className="eyebrow md:col-span-3 md:pt-1">{label}</h4>
      <div className="text-sm leading-relaxed text-ink-soft md:col-span-9 md:text-base">{children}</div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

interface CaseStudyProps {
  project: Project;
  screenshot?: string;
}

/**
 * Reusable case-study layout. Every block appears only when the project has that
 * information, so a project with a short story never shows empty headings.
 */
export function CaseStudy({ project, screenshot }: CaseStudyProps) {
  return (
    <div className="space-y-5 pt-8">
      {screenshot && (
        <div className="overflow-hidden border border-rule bg-ground-raised" style={{ aspectRatio: "16 / 9" }}>
          <img
            src={screenshot}
            alt={project.screenshotAlt ?? `${project.title} screenshot`}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </div>
      )}
      {project.problem && <Block label="The problem">{project.problem}</Block>}
      {project.motivation && <Block label="My motivation">{project.motivation}</Block>}
      {project.solution && <Block label="The solution">{project.solution}</Block>}
      {project.contribution && <Block label="My contribution">{project.contribution}</Block>}
      {project.features && project.features.length > 0 && (
        <Block label="Key features">
          <BulletList items={project.features} />
        </Block>
      )}
      {project.stack && project.stack.length > 0 && (
        <Block label="Technology">
          <TagList items={project.stack} label={`Technologies used in ${project.title}`} />
        </Block>
      )}
      {project.aiIntegration && project.aiIntegration.length > 0 && (
        <Block label="AI integration">
          <TagList items={project.aiIntegration} label={`AI integration in ${project.title}`} />
        </Block>
      )}
      {project.challenges && project.challenges.length > 0 && (
        <Block label="Technical challenges">
          <BulletList items={project.challenges} />
        </Block>
      )}
      {project.lessons && project.lessons.length > 0 && (
        <Block label="Lessons learned">
          <BulletList items={project.lessons} />
        </Block>
      )}
    </div>
  );
}
