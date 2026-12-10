import type { ReactNode } from "react";
import Footer from "../components/layouts/Footer";
import { Navbar } from "../components/layouts/Navbar/Navbar";

interface MainLayoutProps {
  children: ReactNode;
  onOpenCv?: () => void;
}

export default function MainLayout({ children, onOpenCv }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas pb-22 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3.5 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
      >
        Langsung ke konten utama
      </a>
      <Navbar onOpenCv={onOpenCv} />
      <main id="main-content" className="grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
