export type WorkExperienceItem = {
  id: string;
  role: string;
  description: string;
  organization: string;
  period: string;
  isCurrent?: boolean;
};

export type CompetitionItem = {
  id: string;
  title: string;
  description?: string;
};

// Satu entri per pengalaman (id unik). Set `isCurrent: true` HANYA untuk
// pekerjaan yang masih berlangsung — hanya entri ini yang diberi penanda hijau.
export const WORK_EXPERIENCE: readonly WorkExperienceItem[] = [
  {
    id: "lepkom-assistant",
    role: "Asisten Laboratorium LEPKOM",
    description:
      "Membantu praktikan dalam kegiatan praktik, seperti problem solving, debugging, dan pengembangan proyek.",
    organization: "Universitas Gunadarma",
    period: "2026",
    isCurrent: true,
  },
  {
    id: "dgx-assistant",
    role: "Asisten Laboratorium DGX",
    description: "Membimbing praktikum komputasi & infrastruktur lab.",
    organization: "Universitas Gunadarma",
    period: "2025",
  },
  {
    id: "mizushima-admin",
    role: "Admin Produksi & Data",
    description: "Pengolahan laporan operasional & kontrol data produksi.",
    organization: "PT Mizushima Metal Work",
    period: "2024",
  },
];

export const COMPETITIONS: readonly CompetitionItem[] = [
  {
    id: "competemate",
    title: "Juara 2 CompeteMate — GDGoC UG",
    description: "Perancangan solusi produk digital berbasis tim.",
  },
  {
    id: "codefest",
    title: "Peserta Kompetisi CodeFest 4.0",
  },
];
