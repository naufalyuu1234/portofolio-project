import { useEffect, useRef } from "react";
import { FiPrinter, FiX } from "react-icons/fi";
import { COMPETITIONS, WORK_EXPERIENCE } from "../../constant/journey";
import { PROFILE } from "../../constant/profile";
import { TECHNOLOGIES } from "../../constant/technologies";
import { trapFocus } from "../../utils/trapFocus";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
          <div>
            <p className="text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
              CURRICULUM VITAE · RINGKASAN
            </p>
            <h3
              id="cv-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-ink"
            >
              {PROFILE.fullName}
            </h3>
            <p className="mt-1 font-body text-xs font-semibold text-neutral-600">
              {PROFILE.role} · {PROFILE.email}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan CV"
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:border-ink hover:text-ink"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="space-y-6 font-body text-sm text-neutral-700">
          <section>
            <h4 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
              Profil Singkat
            </h4>
            <p className="leading-relaxed">{PROFILE.about.lead}</p>
            <p className="mt-2 text-xs text-neutral-500">{PROFILE.about.sub}</p>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 bg-canvas p-4">
              <p className="text-[10px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
                Pendidikan
              </p>
              <p className="mt-1.5 font-bold text-ink">
                {PROFILE.education.major}
              </p>
              <p className="text-xs text-neutral-600">
                {PROFILE.education.institution}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-canvas p-4">
              <p className="text-[10px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
                Fokus
              </p>
              <p className="mt-1.5 font-bold text-ink">
                {PROFILE.focus.primary}
              </p>
              <p className="text-xs text-neutral-600">
                {PROFILE.focus.secondary}
              </p>
            </div>
          </section>

          <section>
            <h4 className="mb-2.5 text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
              Pengalaman Kerja &amp; Asistensi
            </h4>
            <ul className="space-y-3">
              {WORK_EXPERIENCE.map((exp) => (
                <li
                  key={exp.id}
                  className="flex flex-col justify-between gap-1 border-l-2 border-accent/60 pl-3 sm:flex-row"
                >
                  <div>
                    <p className="font-bold text-ink">{exp.role}</p>
                    <p className="text-xs text-neutral-500">
                      {exp.organization} — {exp.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-neutral-500">
                    {exp.period}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
              Kompetisi
            </h4>
            <ul className="space-y-1.5 text-xs">
              {COMPETITIONS.map((comp) => (
                <li key={comp.id} className="text-ink">
                  <span className="font-semibold">{comp.title}</span>
                  {comp.description ? ` — ${comp.description}` : ""}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
              Teknologi Utama
            </h4>
            <div className="flex flex-wrap gap-2">
              {TECHNOLOGIES.map(({ name }) => (
                <span
                  key={name}
                  className="rounded-md border border-neutral-200 bg-canvas px-2.5 py-1 text-xs font-semibold text-ink"
                >
                  {name}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5">
          <p className="text-xs text-neutral-500">
            Hubungi:{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-semibold text-ink underline decoration-accent/60 underline-offset-4 hover:text-accent"
            >
              {PROFILE.email}
            </a>
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-ink px-4 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
          >
            <FiPrinter size={14} /> Cetak / Simpan PDF
          </button>
        </div>
      </div>
    </div>
  );
}
