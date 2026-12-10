import { PROFILE } from "../../constant/profile";
import Stack from "../layouts/card stack/Stack";
import { HeroQuote } from "./HeroQuote";

interface HeroProps {
  onOpenCv: () => void;
}

const BUTTON_BASE =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-5 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const BUTTON_SOLID =
  "bg-ink text-white hover:bg-neutral-800 shadow-xs hover:shadow-md hover:shadow-neutral-900/10";
const BUTTON_OUTLINE =
  "border border-ink/80 bg-white/60 text-ink hover:border-ink hover:bg-ink/5";

export function Hero({ onOpenCv }: HeroProps) {
  return (
    <section id="top" className="border-b border-neutral-200/70 bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 pt-8 pb-12 sm:px-10 lg:px-12 lg:pt-14 lg:pb-16 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-x-10 xl:gap-x-14">
          <div className="flex flex-col items-start">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-100/70 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
              </span>
              {PROFILE.status}
            </p>

            <h1 className="mb-4 text-5xl leading-[1.03] font-bold tracking-tight text-ink sm:text-6xl lg:text-[68px]">
              Muhammad
              <br />
              Naufal Dzaky
            </h1>

            <p className="mb-4 font-body text-sm font-bold text-accent sm:text-base">
              {PROFILE.role}
            </p>

            <p className="mb-7 max-w-2xl font-body text-sm leading-7 text-neutral-600 sm:text-base">
              {PROFILE.tagline}
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#projects" className={`${BUTTON_BASE} ${BUTTON_SOLID}`}>
                Lihat Project <span aria-hidden="true">↓</span>
              </a>

              {PROFILE.cvPdfUrl ? (
                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BUTTON_BASE} ${BUTTON_OUTLINE}`}
                >
                  Lihat CV (PDF) <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenCv}
                  aria-haspopup="dialog"
                  className={`${BUTTON_BASE} ${BUTTON_OUTLINE} cursor-pointer`}
                >
                  Lihat CV <span aria-hidden="true">↗</span>
                </button>
              )}

              <a
                href="#contact"
                className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-bold text-ink transition-colors hover:text-accent sm:justify-start"
              >
                <span className="underline decoration-accent/60 decoration-2 underline-offset-4">
                  Hubungi Saya
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <HeroQuote />
        </div>

        <div className="mt-12 lg:mt-14">
          <Stack />
        </div>
      </div>
    </section>
  );
}

export default Hero;
