import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../../constant/navigation";
import { PROFILE } from "../../../constant/profile";
import { CustomNavLink } from "./NavLink";

interface NavbarProps {
  onOpenCv?: () => void;
}

export function Navbar({ onOpenCv }: NavbarProps) {
  const [activeHref, setActiveHref] = useState<string>("#projects");
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const currentActiveHref = isHome
    ? activeHref
    : location.pathname === "/projects"
      ? "#projects"
      : "";

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 48) {
        setActiveHref("#about");
        return;
      }

      const probeY = window.scrollY + 160;
      let matchedHref = "#projects";

      for (const item of NAV_LINKS) {
        for (const id of item.sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;

          const top = el.getBoundingClientRect().top + window.scrollY;
          const bottom = top + el.offsetHeight;
          if (probeY >= top && probeY < bottom) {
            matchedHref = item.href;
          }
        }
      }

      setActiveHref(matchedHref);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isHome, location.pathname]);

  const handleNavSelect = (href: string) => {
    setActiveHref(href);
    if (!isHome) {
      navigate(`/${href}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3.5 sm:px-10 md:py-4 lg:px-12 xl:px-16">
          <a
            href={isHome ? "#top" : "/#top"}
            onClick={(event) => {
              if (!isHome) {
                event.preventDefault();
                navigate("/#top");
              }
              setActiveHref("#projects");
            }}
            className="inline-flex items-center rounded-md bg-ink px-3.5 py-2 text-xs font-bold tracking-tight text-white transition-transform hover:-translate-y-0.5 sm:text-sm"
          >
            Naufal Dzaky
          </a>

          <div className="flex items-center gap-3 lg:gap-4">
            <nav aria-label="Navigasi utama" className="hidden md:block">
              <ul className="flex items-center gap-1.5 lg:gap-3">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <CustomNavLink
                      {...item}
                      variant="desktop"
                      isActive={currentActiveHref === item.href}
                      onSelect={handleNavSelect}
                    />
                  </li>
                ))}
              </ul>
            </nav>

            {PROFILE.cvPdfUrl ? (
              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink md:px-3.5 md:py-2"
              >
                Lihat CV <span aria-hidden="true">↗</span>
              </a>
            ) : (
              onOpenCv && (
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex cursor-pointer items-center rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink md:px-3.5 md:py-2"
                >
                  Lihat CV <span aria-hidden="true">↗</span>
                </button>
              )
            )}
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigasi mobile"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
      >
        <ul className="pointer-events-auto mx-auto grid max-w-md grid-cols-3 gap-1.5 rounded-2xl border border-neutral-200/90 bg-white/95 p-1.5 shadow-lg shadow-neutral-900/10 backdrop-blur-md">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <CustomNavLink
                {...item}
                variant="mobile"
                isActive={currentActiveHref === item.href}
                onSelect={handleNavSelect}
              />
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
