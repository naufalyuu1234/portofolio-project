import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AboutContact from "./components/UI/AboutContact";
import { CvModal } from "./components/UI/CvModal";
import Experience from "./components/UI/Experience";
import Hero from "./components/UI/Hero";
import Journey from "./components/UI/Journey";
import Project from "./components/UI/Project";
import MainLayout from "./layouts/MainLayout";
import ProjectsPage from "./pages/ProjectsPage";

function HomePage({ onOpenCv }: { onOpenCv: () => void }) {
  return (
    <>
      <Hero onOpenCv={onOpenCv} />
      <Project />
      <Experience />
      <Journey />
      <AboutContact onOpenCv={onOpenCv} />
    </>
  );
}

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const targetId = location.hash.slice(1);
    const frameId = requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  return (
    <MainLayout onOpenCv={() => setIsCvOpen(true)}>
      <Routes>
        <Route
          path="/"
          element={<HomePage onOpenCv={() => setIsCvOpen(true)} />}
        />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </MainLayout>
  );
}
