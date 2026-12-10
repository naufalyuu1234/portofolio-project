import { FiBox, FiEdit2, FiSmartphone } from "react-icons/fi";

const SERVICES = [
  {
    id: "ui-ux",
    title: "UI/UX",
    description:
      "Designing interfaces that are intuitive, and enjoyable to use",
    Icon: FiEdit2,
  },
  {
    id: "web-mobile",
    title: "Web And Mobile App",
    description:
      "Transforming ideas into exceptional web and mobile app experiences",
    Icon: FiSmartphone,
  },
  {
    id: "3d-design",
    title: "3D Design",
    description: "Create Your 3D Design With Immersive Animation",
    Icon: FiBox,
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="border-b border-neutral-200/70 bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16 xl:px-16">
        <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
          02 / WHAT I DO
        </p>
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
            Skills &amp; Services
          </h2>
          <p className="font-body text-xs text-neutral-500">
            Bidang keahlian utama dalam merancang dan membangun produk digital.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES.map(({ id, title, description, Icon }) => (
            <article
              key={id}
              className="group flex h-full flex-col rounded-2xl border border-neutral-200/90 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-neutral-900/5"
            >
              <div className="mb-5 inline-flex size-10 items-center justify-center rounded-xl bg-neutral-100 text-ink transition-colors duration-200 group-hover:bg-sand group-hover:text-accent">
                <Icon size={20} aria-hidden="true" />
              </div>

              <h3 className="mb-2.5 text-lg font-bold text-ink">{title}</h3>
              <p className="font-body text-xs leading-6 text-neutral-600 sm:text-sm">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
