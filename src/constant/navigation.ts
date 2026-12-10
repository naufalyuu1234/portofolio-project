export type NavIconKey = "portfolio" | "skills" | "experience" | "about";

export type NavItem = {
  href: string;
  label: string;
  mobileLabel: string;
  icon: NavIconKey;
  sectionIds: readonly string[];
};

// Urutan mengikuti alur halaman: proyek → keahlian → pengalaman → kontak.
export const NAV_LINKS: readonly NavItem[] = [
  {
    href: "#projects",
    label: "Portofolio",
    mobileLabel: "Portofolio",
    icon: "portfolio",
    sectionIds: ["top", "projects"],
  },
  {
    href: "#skills",
    label: "Skills",
    mobileLabel: "Skills",
    icon: "skills",
    sectionIds: ["skills"],
  },
  {
    href: "#experience",
    label: "Experience",
    mobileLabel: "Experience",
    icon: "experience",
    sectionIds: ["experience"],
  },
  {
    href: "#about",
    label: "About & Contact",
    mobileLabel: "Contact",
    icon: "about",
    sectionIds: ["about", "contact"],
  },
];
