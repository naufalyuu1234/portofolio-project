import type { IconType } from "react-icons";
import {
  SiFigma,
  SiGo,
  SiJavascript,
  SiNextdotjs,
  SiPython,
  SiUnity,
} from "react-icons/si";

export type Technology = { name: string; Icon: IconType; color: string };

export const TECHNOLOGIES: readonly Technology[] = [
  { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Unity", Icon: SiUnity, color: "#000000" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Go", Icon: SiGo, color: "#00ADD8" },
];