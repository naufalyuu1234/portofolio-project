import { useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../../constant/project/projects";
import type {
  ProjectCategory,
  ProjectItem,
} from "../../constant/project/types";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { SectionHeader } from "./SectionHeader";

const MAX_ALL_PROJECTS_PREVIEW = 4;

const PRESENT_CATEGORIES = Array.from(
  new Set(PROJECTS.map((project) => project.category)),
);
const VISIBLE_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  ...PRESENT_CATEGORIES,
];
const SHOW_FILTERS = PRESENT_CATEGORIES.length > 1;

export function Project() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const hasMoreAllProjects =
    activeCategory === "All" && PROJECTS.length > MAX_ALL_PROJECTS_PREVIEW;

  const visibleProjects = hasMoreAllProjects
    ? filteredProjects.slice(0, MAX_ALL_PROJECTS_PREVIEW)
    : filteredProjects;

  return (
    <section id="projects" className="border-b border-neutral-200/70 bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16 xl:px-16">
        <SectionHeader
          eyebrow="01 / Selected Work"
          title="Featured Projects"
          description="Klik kartu proyek untuk melihat ringkasan fitur & peran."
        />

        {SHOW_FILTERS && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-2 sm:gap-3"
          >
            {VISIBLE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-10 cursor-pointer rounded-lg border px-5 text-sm transition-all ${
                    isActive
                      ? "border-2 border-accent bg-white font-bold text-ink shadow-2xs"
                      : "border-transparent bg-transparent font-medium text-neutral-600 hover:border-neutral-200 hover:bg-white/70 hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {hasMoreAllProjects && (
          <div className="mt-10 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-ink shadow-2xs transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-md"
            >
              See more project <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Project;
