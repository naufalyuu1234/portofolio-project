import type { ProjectItem } from "../../constant/project/types";
import { ProjectThumbnail } from "./ProjectThumbnail";

const PROJECT_BUTTON =
  "inline-flex h-9 items-center justify-center gap-1 rounded-md px-3.5 text-[11px] font-semibold transition-colors";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-neutral-200/90 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/5 sm:p-5">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => onSelect(project)}
        className="mb-4 block aspect-[2.15/1] w-full cursor-pointer overflow-hidden rounded-xl border border-neutral-100"
      >
        <ProjectThumbnail
          artwork={project.artwork}
          imageUrl={project.imageUrl}
          alt=""
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="mb-1.5 flex w-full items-center justify-between gap-2 text-[11px] font-semibold tracking-wide text-neutral-500">
        <span>
          {project.type} · {project.year}
        </span>
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onSelect(project)}
          className="cursor-pointer text-accent opacity-80 transition-opacity group-hover:opacity-100"
        >
          Detail ↗
        </button>
      </div>

      <h3 className="mb-2 text-lg leading-snug font-bold text-ink">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="cursor-pointer rounded text-left transition-colors hover:text-accent group-hover:text-accent"
        >
          {project.title}
        </button>
      </h3>

      <p className="max-w-2xl font-body text-xs leading-relaxed text-neutral-600 sm:text-sm">
        {project.description}
      </p>

      <div className="mt-auto pt-5">
        <ul
          aria-label="Technologies used"
          className="mb-4 flex flex-wrap items-center gap-2"
        >
          {project.technologies.map(({ name, Icon, color }) => (
            <li
              key={name}
              title={name}
              className="flex size-6 items-center justify-center rounded-md bg-neutral-100/80"
            >
              <Icon
                size={14}
                color={color}
                aria-label={name}
                role="img"
              />
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${PROJECT_BUTTON} bg-ink text-white hover:bg-neutral-800`}
          >
            Github Repository
          </a>

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PROJECT_BUTTON} border border-neutral-200 bg-white text-ink hover:border-ink`}
            >
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className={`${PROJECT_BUTTON} cursor-pointer border border-neutral-200 bg-white text-ink hover:border-ink hover:bg-neutral-50`}
            >
              Lihat Detail <span aria-hidden="true">↗</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
