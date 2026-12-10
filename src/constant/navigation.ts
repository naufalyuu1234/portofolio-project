export type NavIconKey = "portfolio" | "experience" | "about";

export type NavItem = {
  href: string;
  label: string;
  mobileLabel: string;
  icon: NavIconKey;
  sectionIds: readonly string[];
};

export const NAV_LINKS: readonly NavItem[] = [
  {
    href: "#projects",
    label: "Portofolio",
    mobileLabel: "Portofolio",
    icon: "portfolio",
    sectionIds: ["top", "projects"],
  },
  {
    href: "#experience",
    label: "Experience",
    mobileLabel: "Experience",
    icon: "experience",
    sectionIds: ["experience", "journey"],
  },
  {
    href: "#about",
    label: "About And Contact",
    mobileLabel: "About & Contact",
    icon: "about",
    sectionIds: ["about", "contact"],
  },
];
