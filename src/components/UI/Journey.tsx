import { COMPETITIONS, WORK_EXPERIENCE } from "../../constant/journey";

export default function Journey() {
  return (
    <section id="journey" className="border-b border-neutral-200/70 bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16 xl:px-16">
        <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
          03 / MY JOURNEY
        </p>
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
            My Work Experience
          </h2>
          <p className="font-body text-xs text-neutral-500">
            Pengalaman kerja dan asistensi yang membentuk cara saya bekerja.
          </p>
        </div>

        <div className="hidden grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_180px] gap-6 border-b border-neutral-200 pb-3 text-[10px] font-bold tracking-[0.16em] text-neutral-400 uppercase md:grid">
          <span>PERAN</span>
          <span>ORGANISASI</span>
          <span className="text-right">PERIODE</span>
        </div>

        <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
          {WORK_EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-white/70 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_180px] md:items-baseline md:gap-6 md:px-2"
            >
              <div>
                <h3 className="text-base font-bold text-ink">{item.role}</h3>
                <p className="mt-1 font-body text-xs leading-relaxed text-neutral-500 sm:text-sm">
                  {item.description}
                </p>
              </div>

              <p className="font-body text-sm font-medium text-neutral-700">
                {item.organization}
              </p>

              <p className="font-body text-xs text-neutral-500 md:text-right">
                {item.isCurrent ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-emerald-600"
                    />
                    {item.period} · Aktif
                  </span>
                ) : (
                  item.period
                )}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 pt-2">
          <h3 className="mb-5 text-sm font-bold text-ink">
            Prestasi Kompetisi
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMPETITIONS.map((comp) => (
              <div
                key={comp.id}
                className="border-l-2 border-neutral-300 pl-4 transition-colors hover:border-accent"
              >
                <p className="text-sm font-bold text-ink">{comp.title}</p>
                {comp.description && (
                  <p className="mt-1 font-body text-xs leading-relaxed text-neutral-500">
                    {comp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
