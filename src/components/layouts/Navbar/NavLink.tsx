import type { MouseEvent } from "react";
import { FiBriefcase, FiLayers, FiTool, FiUser } from "react-icons/fi";
import { useLocation } from "react-router-dom";
import type { NavIconKey, NavItem } from "../../../constant/navigation";

interface CustomNavLinkProps extends NavItem {
  isActive: boolean;
  variant?: "desktop" | "mobile";
  onSelect?: (href: string) => void;
}

const ICONS: Record<NavIconKey, typeof FiLayers> = {
  portfolio: FiLayers,
  skills: FiTool,
  experience: FiBriefcase,
  about: FiUser,
};

export function CustomNavLink({
  href,
  label,
  mobileLabel,
  icon,
  isActive,
  variant = "desktop",
  onSelect,
}: CustomNavLinkProps) {
  const Icon = ICONS[icon];
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const resolvedHref = isHome ? href : `/${href}`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) {
      event.preventDefault();
    }
    onSelect?.(href);
  };

  if (variant === "mobile") {
    return (
      <a
        href={resolvedHref}
        onClick={handleClick}
        aria-current={isActive ? "page" : undefined}
        className={`flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl border px-1 py-1.5 text-center transition-all ${
          isActive
            ? "border-accent bg-sand/70 font-semibold text-ink shadow-2xs"
            : "border-transparent text-neutral-500 hover:bg-neutral-100/80 hover:text-ink"
        }`}
      >
        <Icon
          size={17}
          className={isActive ? "text-accent" : "text-current"}
          aria-hidden="true"
        />
        <span className="max-w-full truncate text-[10px] leading-none sm:text-[11px]">
          {mobileLabel}
        </span>
      </a>
    );
  }

  return (
    <a
      href={resolvedHref}
      onClick={handleClick}
      aria-current={isActive ? "page" : undefined}
      className={`inline-flex items-center rounded-lg border px-4 py-2 text-sm transition-all ${
        isActive
          ? "border-accent bg-white font-semibold text-ink shadow-2xs"
          : "border-transparent font-medium text-neutral-700 hover:border-neutral-200 hover:bg-sand/50 hover:text-ink"
      }`}
    >
      {label}
    </a>
  );
}
