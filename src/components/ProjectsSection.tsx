import { useMemo, useState } from "react";
import type { Project } from "../types/portfolio";
import {
  ALL_PROJECTS,
  availableProjectFilters,
  filterProjects,
  prepareProjects,
  type ProjectFilter,
} from "../lib/projects";
import { resolveProjectScreenshot } from "../lib/assets";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { FilterBar } from "./FilterBar";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

interface ProjectsSectionProps {
  id: string;
  number: string;
  heading: string[];
  description: string;
  items: Project[];
  /** Public file list, for tests. Defaults to the build-time list. */
  assetFiles?: readonly string[];
}

export function ProjectsSection({ id, number, heading, description, items, assetFiles }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>(ALL_PROJECTS);
  const projects = useMemo(() => prepareProjects(items), [items]);
  const filters = useMemo(() => availableProjectFilters(projects), [projects]);
  const visible = filterProjects(projects, filter);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.projects}
        id={`${id}-title`}
        lines={heading}
        description={description}
      />

      <FilterBar
        label="Filter projects by category"
        options={filters.map((value) => ({ value }))}
        selected={filter}
        onChange={setFilter}
      />

      <p className="sr-only" role="status" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id}>
            <Reveal className="h-full">
              <ProjectCard project={project} screenshot={resolveProjectScreenshot(project.id, assetFiles)} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
