import type { CSSProperties } from "react";
import { TECHNOLOGIES } from "../../../constant/technologies";

export default function Stack() {
  return (
    <section aria-labelledby="stack-title">
      <h2
        id="stack-title"
        className="mb-3 text-xs font-medium tracking-wide text-neutral-500"
      >
        Powered By Technology
      </h2>

      <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {TECHNOLOGIES.map(({ name, Icon, color }) => (
          <li
            key={name}
            title={name}
            style={{ "--tech-color": color } as CSSProperties}
            className="group flex cursor-default items-center gap-2 rounded-lg px-1.5 py-1 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Icon
              size={18}
              aria-hidden="true"
              className="text-[#6b706c] transition-colors duration-200 group-hover:text-[var(--tech-color)]"
            />
            <span className="text-xs font-semibold text-neutral-500 transition-colors duration-200 group-hover:text-ink">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
