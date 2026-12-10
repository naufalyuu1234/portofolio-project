import type { ProjectItem } from "./types";
import { TECH } from "./tech";

export const PROJECTS: ProjectItem[] = [
  {
    id: "netlist",
    category: "Web",
    type: "Full Stack",
    title: "Netlist Web-App",
    description:
      "Sosial media untuk pecinta film dan serial TV, dengan fitur journaling yang membuat pengguna dapat menulis ulasan dan catatan pribadi tentang tontonan mereka.",
    overview:
      "Aplikasi web tracking dan journaling film maupun serial TV yang menyajikan kurasi tren mingguan, katalog populer, manajemen watchlist personal, serta integrasi data media real-time.",
    role: "Full-Stack Developer",
    year: "2026",
    highlights: [
      "Katalog interaktif dengan fitur Top 10 mingguan, hero carousel, dan pencarian judul real-time",
      "Manajemen WatchList personal terintegrasi autentikasi akun untuk menyimpan dan mencatat tontonan",
      "Tampilan detail media yang memuat sinopsis, rating, genre, durasi, hingga pemutar trailer",
    ],
    artwork: "editorial",
    imageUrl: "/project/Netlist-img.png",
    githubUrl: "https://github.com/naufalyuu1234/netlistt",
    technologies: [
      TECH.figma,
      TECH.github,
      TECH.javascript,
      TECH.django,
      TECH.html,
      TECH.css,
    ],
    demoUrl: "https://netlistt.vercel.app/",
  },

  // Project 2
  {
    id: "royal-birthday-novel",
    category: "Web",
    type: "Frontend",
    title: "Interactive Royal Birthday Novel",
    description:
      "Website novel interaktif bertema kerajaan yang dirancang khusus sebagai pengalaman hadiah ulang tahun digital dengan alur cerita dan visual imersif.",
    overview:
      "Pengembangan pengalaman web interaktif bergaya buku cerita bertema kerajaan dengan animasi pembuka amplop bersegel mahkota, latar berbintang atmosferik, dan navigasi narasi yang halus.",
    role: "Front-End Developer",
    year: "2025",
    highlights: [
      "Animasi pembuka kartu bersegel mahkota dengan efek cahaya dan transisi halus ke alur cerita",
      "Desain atmosferik bertema kerajaan dengan latar malam berbintang yang responsif di berbagai ukuran layar",
      "Penyajian narasi novel interaktif yang fokus pada keterbacaan teks dan pengalaman emosional pembaca",
    ],
    artwork: "editorial",
    imageUrl: "/project/Royal-Birthday.png",
    githubUrl:
      "https://github.com/naufalyuu1234/Interactiveroyalbirthdaywebsite",
    demoUrl: "https://kado-ulang-tahun-kaira.vercel.app/",
    technologies: [TECH.figma, TECH.github, TECH.nextjs, TECH.tailwind],
  },
];
