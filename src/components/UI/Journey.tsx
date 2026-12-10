import { COMPETITIONS, WORK_EXPERIENCE } from "../../constant/journey";
import { SectionHeader } from "./SectionHeader";

const ROW_GRID = "md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_180px] md:gap-6";

function PeriodBadge({
  period,
  isCurrent,
}: {
  period: string;
  isCurrent?: boolean;
}) {
  if (!isCurrent) {
    return <span>{period}</span>;
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-emerald-600"
      />
      {period} · Aktif
    </span>
  );
}

export default function Journey() {
  return (
    <section
      id="experience"
      className="border-b border-neutral-200/70 bg-canvas"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16 xl:px-16">
        <SectionHeader
          eyebrow="03 / My Journey"
          title="Work Experience"
          description="Pengalaman kerja dan asistensi yang membentuk cara saya bekerja."
        />

        <div
          aria-hidden="true"
          className={`hidden border-b border-neutral-200 pb-3 text-[10px] font-bold tracking-[0.16em] text-neutral-400 uppercase md:grid md:px-2 ${ROW_GRID}`}
        >
          <span>PERAN</span>
          <span>ORGANISASI</span>
          <span className="text-right">PERIODE</span>
        </div>

        <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
          {WORK_EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className={`grid grid-cols-1 gap-1.5 py-5 transition-colors hover:bg-white/70 md:items-baseline md:px-2 ${ROW_GRID}`}
            >
              <div>
                <h3 className="text-base font-bold text-ink">{item.role}</h3>

                {/* Mobile: organisasi & periode langsung di bawah peran */}
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-xs text-neutral-600 md:hidden">
                  <span className="font-medium text-neutral-700">
                    {item.organization}
                  </span>
                  <span aria-hidden="true" className="text-neutral-300">
                    ·
                  </span>
                  <PeriodBadge
                    period={item.period}
                    isCurrent={item.isCurrent}
                  />
                </p>

                <p className="mt-2 font-body text-xs leading-relaxed text-neutral-500 sm:text-sm md:mt-1">
                  {item.description}
                </p>
              </div>

              <p className="hidden font-body text-sm font-medium text-neutral-700 md:block">
                {item.organization}
              </p>

              <p className="hidden font-body text-xs text-neutral-500 md:block md:text-right">
                <PeriodBadge period={item.period} isCurrent={item.isCurrent} />
              </p>
            </li>
          ))}
        </ul>

        <div id="achievements" className="mt-14 scroll-mt-20 lg:mt-16">
          <h3 className="mb-1.5 text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Achievements
          </h3>
          <p className="mb-6 font-body text-sm text-neutral-500">
            Prestasi dan partisipasi kompetisi.
          </p>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {COMPETITIONS.map((comp) => (
              <li
                key={comp.id}
                className="border-l-2 border-neutral-300 py-1 pl-4 transition-colors hover:border-accent"
              >
                <p className="text-sm font-bold text-ink">{comp.title}</p>
                {comp.description && (
                  <p className="mt-1 font-body text-xs leading-relaxed text-neutral-500">
                    {comp.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
