# Personal Portfolio — Muhammad Naufal Dzaky

Website portofolio pribadi untuk menampilkan karya, keahlian, pengalaman kerja/asistensi, prestasi kompetisi, dan informasi kontak.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM
- **Icons:** React Icons

## Fitur Utama

- **Hero & Tech Stack:** Perkenalan singkat, status ketersediaan, animasi quote interaktif, dan daftar teknologi utama.
- **Featured Projects & Halaman `/projects`:** Filter proyek berdasarkan kategori, modal detail proyek (overview, peran, highlight, dan link repo/demo), serta halaman khusus `/projects` ketika daftar proyek di tab `All` lebih dari 4.
- **Skills, Experience & Achievements:** Ringkasan bidang keahlian, riwayat pengalaman kerja/asistensi dengan penanda status aktif, dan prestasi kompetisi.
- **About, Contact & CV Modal:** Informasi latar belakang, tombol salin email cepat, dan pratinjau ringkasan CV yang siap dicetak/disimpan sebagai PDF.
- **Responsive Navigation:** Navbar sticky di desktop dan bottom navigation bar di mobile.

## Struktur Folder

```text
src/
├── components/
│   ├── layouts/        # Navbar, NavLink, Footer, Card Stack
│   └── UI/             # Hero, Project, ProjectCard, ProjectModal, Experience, Journey, AboutContact, CvModal
├── constant/           # Data profil, navigasi, proyek, teknologi, dan pengalaman
├── layouts/            # MainLayout wrapper
└── pages/              # Halaman /projects
