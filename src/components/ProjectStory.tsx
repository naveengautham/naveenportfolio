import { useId } from "react";
import type { Project } from "../types/portfolio";
import { PROJECT_STATUS_LABELS } from "../lib/projects";
import { projectAnchorId } from "../lib/richText";
import { CaseStudy, hasCaseStudy } from "./CaseStudy";
import { ExternalLink } from "./ExternalLink";
import { ChevronDownIcon } from "./Icons";

interface ProjectStoryProps {
  project: Project;
  /** Position in the list, for the numeral. */
  index: number;
  screenshot?: string;
  open: boolean;
  onToggle: () => void;
}

/**
 * One project, told as a problem first. The row shows the problem in one sentence; the
 * case study expands underneath with a smooth height transition. Collapsed content is
 * hidden from keyboard and screen readers.
 */
export function ProjectStory({ project, index, screenshot, open, onToggle }: ProjectStoryProps) {
  const panelId = useId();
  const expandable = hasCaseStudy(project);
  const teaserLabel = project.learningObjective ? "Learning objective" : "The problem";
  const teaser = project.learningObjective ?? project.problemSummary ?? project.problem ?? project.description;

  return (
    <article
      id={projectAnchorId(project.id)}
      className="card-hover border-t border-rule px-0 py-8 md:px-5 md:py-10"
    >
      <div className="grid gap-5 md:grid-cols-12 md:gap-8">
        <p className="font-mono text-xs text-accent md:col-span-1 md:pt-3">{String(index + 1).padStart(2, "0")}</p>

        <div className="md:col-span-4">
          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            {project.status && (
              <p className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${project.status === "live" ? "bg-accent" : "border border-accent"}`}
                />
                {PROJECT_STATUS_LABELS[project.status]}
              </p>
            )}
            {project.projectType && <p className="font-mono text-xs text-ink-muted">{project.projectType}</p>}
          </div>
          <h3 className="font-display text-3xl font-light leading-tight md:text-4xl">{project.title}</h3>
          {project.subtitle && <p className="mt-2 text-sm italic text-ink-soft">{project.subtitle}</p>}
        </div>

        <div className="md:col-span-7">
          <p className="eyebrow mb-3">{teaserLabel}</p>
          <p className="font-display text-xl font-light leading-snug text-ink md:text-2xl">{teaser}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">{project.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {expandable && (
              <button
                type="button"
                className="text-link text-accent"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={onToggle}
              >
                {open ? "Close case study" : "Read the case study"}
                <span className="sr-only">: {project.title}</span>
                <ChevronDownIcon className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              </button>
            )}
            <ExternalLink href={project.liveUrl} className="text-link">
              Live application
              <span className="sr-only">: {project.title}</span>
            </ExternalLink>
            <ExternalLink href={project.repoUrl} className="text-link">
              View GitHub
              <span className="sr-only">: {project.title}</span>
            </ExternalLink>
            <ExternalLink href={project.caseStudyUrl} className="text-link">
              Full write-up
              <span className="sr-only">: {project.title}</span>
            </ExternalLink>
          </div>
        </div>
      </div>

      {expandable && (
        <div id={panelId} className={`collapse ${open ? "is-open" : ""}`} inert={!open}>
          <div>
            <div className="md:pl-[calc(8.333%+2rem)]">
              <CaseStudy project={project} screenshot={screenshot} />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
