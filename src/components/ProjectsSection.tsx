import { useEffect, useMemo, useState } from "react";
import type { Project } from "../types/portfolio";
import {
  ALL_PROJECTS,
  availableProjectFilters,
  filterProjects,
  prepareProjects,
  type ProjectFilter,
} from "../lib/projects";
import { projectAnchorId } from "../lib/richText";
import { resolveProjectScreenshot } from "../lib/assets";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { FilterBar } from "./FilterBar";
import { ProjectStory } from "./ProjectStory";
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
  const [openId, setOpenId] = useState<string | null>(null);
  const projects = useMemo(() => prepareProjects(items), [items]);
  const filters = useMemo(() => availableProjectFilters(projects), [projects]);
  const visible = filterProjects(projects, filter);

  // A link such as #project-navibloom (from the story text) opens that case study.
  useEffect(() => {
    const openFromHash = () => {
      const match = projects.find((project) => `#${projectAnchorId(project.id)}` === window.location.hash);
      if (!match) return;
      setFilter(ALL_PROJECTS); // make sure the project is not hidden by a category filter
      setOpenId(match.id);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [projects]);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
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

      <ol className="mt-10 border-b border-rule">
        {visible.map((project, index) => (
          <li key={project.id}>
            <Reveal>
              <ProjectStory
                project={project}
                index={index}
                screenshot={resolveProjectScreenshot(project.id, assetFiles)}
                open={openId === project.id}
                onToggle={() => setOpenId(openId === project.id ? null : project.id)}
              />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
