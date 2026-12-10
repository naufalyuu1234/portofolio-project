// tech.ts
import { FaGithub } from "react-icons/fa6";
import {
  SiFigma,
  SiNextdotjs,
  SiTailwindcss,
  SiDjango,
  SiJavascript,
  SiHtml5,
  SiCss,
} from "react-icons/si";
import type { ProjectTech } from "./types";

export const TECH = {
  figma: { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  github: { name: "GitHub", Icon: FaGithub, color: "#171717" },
  nextjs: { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  tailwind: { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  django: { name: "Django", Icon: SiDjango, color: "#092E20" },
  javascript: { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  html: { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  css: { name: "CSS3", Icon: SiCss, color: "#1572B6" },
} as const satisfies Record<string, ProjectTech>;
