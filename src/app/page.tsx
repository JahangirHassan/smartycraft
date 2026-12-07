"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSplitSection from "@/components/AboutSplitSection";
import ServicesSection from "@/components/ServicesSection";
import MetricsSection from "@/components/MetricsSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InsightsSection from "@/components/InsightsSection";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import CaseStudyModal from "@/components/CaseStudyModal";
import { CaseStudyKey } from "@/data/smartycraftData";

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState("General Consultation");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyKey | null>(null);

  const handleOpenConsultation = (topic: string) => {
    setConsultationTopic(topic);
    setConsultationOpen(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConsultationOpen(false);
        setSelectedCaseStudy(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar
        onOpenConsultation={handleOpenConsultation}
        drawerOpen={drawerOpen}
        onSetDrawerOpen={setDrawerOpen}
      />

      <main>
        <HeroSection onOpenConsultation={handleOpenConsultation} />
        <AboutSplitSection />
        <ServicesSection onOpenConsultation={handleOpenConsultation} />
        <MetricsSection />
        <CaseStudiesSection onSelectCaseStudy={(key) => setSelectedCaseStudy(key)} />
        <TestimonialsSection onSelectCaseStudy={(key) => setSelectedCaseStudy(key)} />
        <InsightsSection onOpenConsultation={handleOpenConsultation} />
      </main>

      <Footer onOpenConsultation={handleOpenConsultation} />

      <ConsultationModal
        isOpen={consultationOpen}
        initialTopic={consultationTopic}
        onClose={() => setConsultationOpen(false)}
      />

      <CaseStudyModal
        selectedKey={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onBuildSimilar={handleOpenConsultation}
      />
    </div>
  );
}