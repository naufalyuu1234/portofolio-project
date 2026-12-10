import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectCard } from "../components/UI/ProjectCard";
import { ProjectModal } from "../components/UI/ProjectModal";
import { PROJECTS } from "../constant/project/projects";
import type { ProjectCategory, ProjectItem } from "../constant/project/types";

const PRESENT_CATEGORIES = Array.from(
  new Set(PROJECTS.map((project) => project.category)),
);
const VISIBLE_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  ...PRESENT_CATEGORIES,
];
const SHOW_FILTERS = PRESENT_CATEGORIES.length > 1;

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section className="bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-12 lg:py-14 xl:px-16">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
          >
            <span aria-hidden="true">←</span> Kembali ke Beranda
          </Link>
        </div>

        <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
          ALL PROJECTS · {PROJECTS.length} KARYA
        </p>

        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
            Semua Project Saya
          </h1>
          <p className="font-body text-xs text-neutral-500">
            Klik kartu proyek untuk melihat ringkasan fitur &amp; peran.
          </p>
        </div>

        {SHOW_FILTERS && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-2 sm:gap-3"
          >
            {VISIBLE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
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
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
