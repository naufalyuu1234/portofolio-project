import { useEffect, useRef } from "react";
import { FiArrowUpRight, FiCheck, FiX } from "react-icons/fi";
import type { ProjectItem } from "../../constant/project/types";
import { trapFocus } from "../../utils/trapFocus";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      trapFocus(event, panelRef.current);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">
              {project.type} · {project.category} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:border-ink hover:text-ink"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="mb-5 aspect-2/1 overflow-hidden rounded-xl border border-neutral-200/80">
          <ProjectThumbnail
            artwork={project.artwork}
            imageUrl={project.imageUrl}
            alt={project.title}
          />
        </div>

        <div className="mb-5 space-y-2">
          <p className="text-xs font-semibold text-neutral-500">
            Peran: <span className="text-ink">{project.role}</span>
          </p>
          <p className="font-body text-sm leading-7 text-neutral-600">
            {project.overview}
          </p>
        </div>

        <div className="mb-5">
          <h4 className="mb-2.5 text-xs font-bold tracking-wider text-ink uppercase">
            Poin Utama
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-body text-sm text-neutral-700"
              >
                <FiCheck
                  size={15}
                  className="mt-1 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="mb-2.5 text-xs font-bold tracking-wider text-ink uppercase">
            Teknologi
          </h4>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map(({ name, Icon, color }) => (
              <li
                key={name}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-canvas px-3 py-1.5 text-xs font-semibold text-ink"
              >
                <Icon size={14} color={color} aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
          <div className="flex flex-wrap gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
            >
              Github Repository <FiArrowUpRight size={14} />
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 px-4 text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-neutral-50"
              >
                Live Demo <FiArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
