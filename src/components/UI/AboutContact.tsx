import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { PROFILE } from "../../constant/profile";

interface AboutContactProps {
  onOpenCv: () => void;
}

const DARK_ACTION_BUTTON =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3.5 text-xs font-semibold text-white transition-all hover:border-white/50 hover:bg-white/15";

export default function AboutContact({ onOpenCv }: AboutContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section id="about" className="bg-canvas">
        <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16 xl:px-16">
          <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
            04 / THE PERSON BEHIND THE WORK
          </p>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-12">
            <h2 className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
              About Me
            </h2>

            <div>
              <p className="font-body text-base leading-relaxed text-ink sm:text-lg">
                {PROFILE.about.lead}
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-neutral-500">
                {PROFILE.about.sub}
              </p>

              <div className="my-7 border-t border-neutral-200" />

              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-bold tracking-[0.18em] text-neutral-400 uppercase">
                    PENDIDIKAN
                  </dt>
                  <dd className="mt-2 text-sm font-bold text-ink">
                    {PROFILE.education.major}
                  </dd>
                  <dd className="mt-0.5 text-sm font-semibold text-ink/85">
                    {PROFILE.education.institution}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-bold tracking-[0.18em] text-neutral-400 uppercase">
                    FOKUS
                  </dt>
                  <dd className="mt-2 text-sm font-bold text-ink">
                    {PROFILE.focus.primary}
                  </dd>
                  <dd className="mt-0.5 text-sm font-semibold text-ink/85">
                    {PROFILE.focus.secondary}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-canvas">
        {/* Container sama dengan section lain agar tepi kartu sejajar dengan konten di atasnya */}
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 sm:px-10 lg:px-12 lg:pb-16 xl:px-16">
          <div className="grid grid-cols-1 gap-8 rounded-2xl bg-ink px-6 py-10 text-white sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:px-12">
            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-[#d47c57] uppercase">
                05 / LET&apos;S CONNECT
              </p>
              <h2 className="text-3xl leading-[1.12] font-bold tracking-tight sm:text-4xl">
                Let&apos;s build something
                <br />
                meaningful.
              </h2>
              <p className="mt-4 font-body text-sm leading-7 text-white/70">
                Terbuka untuk kesempatan magang dan kolaborasi.
              </p>
            </div>

            <div className="flex flex-col items-start">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-emerald-400"
                />
                {PROFILE.status}
              </p>

              <div className="mb-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-xl font-bold tracking-tight text-white underline-offset-4 transition-colors hover:text-[#e7a080] hover:underline sm:break-normal sm:text-2xl"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <FiCheck size={12} className="text-emerald-400" />
                      <span className="text-emerald-300">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={12} />
                      <span>Salin</span>
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Alamat email disalin ke clipboard" : ""}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={DARK_ACTION_BUTTON}
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={DARK_ACTION_BUTTON}
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                {PROFILE.cvPdfUrl ? (
                  <a
                    href={PROFILE.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={DARK_ACTION_BUTTON}
                  >
                    Lihat CV <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenCv}
                    className={`${DARK_ACTION_BUTTON} cursor-pointer`}
                  >
                    Lihat CV <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
