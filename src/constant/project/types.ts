import type { IconType } from "react-icons";

export type ProjectCategory = "All" | "Web" | "UI/UX" | "Others";
export type ProjectType =
  | "Full Stack"
  | "Frontend"
  | "Backend"
  | "UI/UX"
  | "Other";

export type ProjectTech = {
  name: string;
  Icon: IconType;
  color: string;
};

export type ProjectItem = {
  id: string;
  category: ProjectCategory;
  type: ProjectType;
  title: string;
  description: string;
  overview: string;
  role: string;
  year: string;
  highlights: readonly string[];
  artwork: "editorial" | "pixel";
  imageUrl?: string;
  githubUrl: string;
  demoUrl?: string;
  technologies: readonly ProjectTech[];
};
