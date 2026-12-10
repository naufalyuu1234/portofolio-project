import { useState } from "react";
import AboutContact from "./components/UI/AboutContact";
import { CvModal } from "./components/UI/CvModal";
import Experience from "./components/UI/Experience";
import Hero from "./components/UI/Hero";
import Journey from "./components/UI/Journey";
import Project from "./components/UI/Project";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <MainLayout onOpenCv={() => setIsCvOpen(true)}>
      <Hero onOpenCv={() => setIsCvOpen(true)} />
      <Project />
      <Experience />
      <Journey />
      <AboutContact onOpenCv={() => setIsCvOpen(true)} />
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </MainLayout>
  );
}
