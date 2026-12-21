import { useId, useState } from "react";
import type { Project } from "../types/portfolio";
import { PROJECT_STATUS_LABELS } from "../lib/projects";
import { ExternalLink } from "./ExternalLink";
import { TagList } from "./Tag";
import { ChevronDownIcon } from "./Icons";

interface ProjectCardProps {
  project: Project;
  /** Screenshot URL. No image block is rendered when this is missing. */
  screenshot?: string;
}

export function ProjectCard({ project, screenshot }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const hasDetails = Boolean(
    project.problem ||
      project.solution ||
      (project.features && project.features.length > 0) ||
      (project.aiIntegration && project.aiIntegration.length > 0),
  );
  const hasActions = Boolean(project.liveUrl || project.repoUrl || project.caseStudyUrl);

  return (
    <article className="group flex h-full flex-col border border-rule transition-colors duration-300 hover:bg-ground-raised focus-within:bg-ground-raised">
      {screenshot && (
        <div className="overflow-hidden border-b border-rule bg-ground-raised" style={{ aspectRatio: "16 / 9" }}>
          <img
            src={screenshot}
            alt={project.screenshotAlt ?? `${project.title} screenshot`}
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            className="size-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          {project.status && (
            <p className="inline-flex items-center gap-2 font-mono text-xs text-accent">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${project.status === "live" ? "bg-accent" : "border border-accent"}`}
              />
              {PROJECT_STATUS_LABELS[project.status]}
            </p>
          )}
          {project.featured && <p className="font-mono text-xs text-ink-muted">Featured</p>}
          {project.projectType && <p className="font-mono text-xs text-ink-muted">{project.projectType}</p>}
        </div>

        <h3 className="font-display text-2xl font-light md:text-3xl">{project.title}</h3>
        {project.subtitle && <p className="mt-1 text-sm italic text-ink-soft">{project.subtitle}</p>}

        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{project.description}</p>

        {project.stack && project.stack.length > 0 && (
          <div className="mt-5">
            <TagList items={project.stack} label={`Technologies used in ${project.title}`} />
          </div>
        )}

        {hasDetails && (
          <div className="mt-5">
            <button
              type="button"
              className="text-link"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Hide details" : "Problem, solution and features"}
              <ChevronDownIcon className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <div id={detailsId} hidden={!open} className="mt-4 space-y-5 text-sm leading-relaxed">
              {project.problem && (
                <div>
                  <h4 className="eyebrow mb-1.5">Problem</h4>
                  <p className="text-ink-soft">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h4 className="eyebrow mb-1.5">Solution</h4>
                  <p className="text-ink-soft">{project.solution}</p>
                </div>
              )}
              {project.features && project.features.length > 0 && (
                <div>
                  <h4 className="eyebrow mb-2">Key features</h4>
                  <ul className="space-y-1.5">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-ink-soft">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.aiIntegration && project.aiIntegration.length > 0 && (
                <div>
                  <h4 className="eyebrow mb-2">AI integration</h4>
                  <TagList items={project.aiIntegration} label={`AI integration in ${project.title}`} />
                </div>
              )}
            </div>
          </div>
        )}

        {hasActions && (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
            <ExternalLink href={project.liveUrl} className="text-link text-accent">
              Live demo
            </ExternalLink>
            <ExternalLink href={project.repoUrl} className="text-link">
              View GitHub
            </ExternalLink>
            <ExternalLink href={project.caseStudyUrl} className="text-link">
              Case study
            </ExternalLink>
          </div>
        )}
      </div>
    </article>
  );
}
