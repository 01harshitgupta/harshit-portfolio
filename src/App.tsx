import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import BootLoader from "./components/editorial/BootLoader";
import ScrollProgressBar from "./components/editorial/ScrollProgressBar";
import TopBar from "./components/editorial/TopBar";
import EditorialHero from "./components/editorial/EditorialHero";
import CaseStudies from "./components/editorial/CaseStudies";
import ResearchSection from "./components/editorial/ResearchSection";
import SkillsMatrix from "./components/editorial/SkillsMatrix";
import EducationResume from "./components/editorial/EducationResume";
import EditorialFooter from "./components/editorial/EditorialFooter";

type ThemeMode = "paper" | "carbon";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = window.localStorage.getItem("hg-theme");
    return saved === "carbon" ? "carbon" : "paper";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("hg-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "paper" ? "#f4f0e8" : "#11110f");
    }
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  const handleLoaderDone = useCallback(() => {
    setLoading(false);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "paper" ? "carbon" : "paper"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <BootLoader key="boot-loader" onComplete={handleLoaderDone} />}
      </AnimatePresence>

      <ScrollProgressBar />
      <TopBar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <EditorialHero />
        <CaseStudies />
        <ResearchSection />
        <SkillsMatrix />
        <EducationResume />
      </main>
      <EditorialFooter />
    </MotionConfig>
  );
}
