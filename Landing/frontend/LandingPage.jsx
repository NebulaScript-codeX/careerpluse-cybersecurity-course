import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import toast from "react-hot-toast";
import LandingNavbar from "./components/LandingNavbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import IntroSection from "./components/IntroSection.jsx";
import LearningPathSection from "./components/LearningPathSection.jsx";
import ProgramOverviewSection from "./components/ProgramOverviewSection.jsx";
import WhatYouLearnSection from "./components/WhatYouLearnSection.jsx";
import RealWorldSection from "./components/RealWorldSection.jsx";
import CareerOutcomesSection from "./components/CareerOutcomesSection.jsx";
import CertificationPreviewSection from "./components/CertificationPreviewSection.jsx";
import FinalCtaSection from "./components/FinalCtaSection.jsx";
import LandingFooter from "./components/LandingFooter.jsx";
import BriefingVideoModal from "./components/BriefingVideoModal.jsx";
import {
  heroData,
  introSectionData,
  learningPathData,
  programOverviewData,
  whatYouLearnData,
  realWorldData,
  careerOutcomesData,
  certificationPreviewData,
  finalCtaData,
} from "../../frontend/src/data/landing/cybersecurityLanding.js";

export default function LandingPage() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    return () => {
      document.documentElement.removeAttribute("data-theme");
    };
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const [showBriefingModal, setShowBriefingModal] = useState(false);

  const handleWatchBriefing = () => {
    setShowBriefingModal(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="landing-root"
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--bg-primary)",
          color: "var(--text-primary)",
          transition: "background-color 0.25s ease, color 0.25s ease",
        }}
      >
        <LandingNavbar theme={theme} onToggleTheme={handleToggleTheme} />
        <main>
          <HeroSection data={heroData} onWatchBriefing={handleWatchBriefing} />
          <IntroSection data={introSectionData} />
          <LearningPathSection data={learningPathData} />
          <ProgramOverviewSection data={programOverviewData} />
          <WhatYouLearnSection data={whatYouLearnData} />
          <RealWorldSection data={realWorldData} />
          <CareerOutcomesSection data={careerOutcomesData} />
          <CertificationPreviewSection data={certificationPreviewData} />
          <FinalCtaSection data={finalCtaData} onWatchBriefing={handleWatchBriefing} />
        </main>
        <LandingFooter />
        <BriefingVideoModal
          isOpen={showBriefingModal}
          onClose={() => setShowBriefingModal(false)}
        />
      </div>
    </MotionConfig>
  );
}
