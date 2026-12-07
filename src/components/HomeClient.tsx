"use client";

import { ReactNode, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InsightsSection from "@/components/InsightsSection";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import CaseStudyModal from "@/components/CaseStudyModal";
import { CaseStudyKey } from "@/data/smartycraftData";

interface HomeClientProps {
  aboutSection: ReactNode;
  metricsSection: ReactNode;
}

export default function HomeClient({
  aboutSection,
  metricsSection,
}: HomeClientProps) {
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

  useEffect(() => {
    const anyOverlayOpen =
      drawerOpen || consultationOpen || selectedCaseStudy !== null;
    if (!anyOverlayOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen, consultationOpen, selectedCaseStudy]);

  return (
    <div className="min-h-screen">
      <Navbar
        onOpenConsultation={handleOpenConsultation}
        drawerOpen={drawerOpen}
        onSetDrawerOpen={setDrawerOpen}
      />

      <main>
        <HeroSection onOpenConsultation={handleOpenConsultation} />
        {aboutSection}
        <ServicesSection onOpenConsultation={handleOpenConsultation} />
        {metricsSection}
        <CaseStudiesSection onSelectCaseStudy={(key) => setSelectedCaseStudy(key)} />
        <TestimonialsSection onSelectCaseStudy={(key) => setSelectedCaseStudy(key)} />
        <InsightsSection onOpenConsultation={handleOpenConsultation} />
      </main>

      <Footer onOpenConsultation={handleOpenConsultation} />

      {consultationOpen && (
        <ConsultationModal
          key={consultationTopic}
          initialTopic={consultationTopic}
          onClose={() => setConsultationOpen(false)}
        />
      )}

      <CaseStudyModal
        selectedKey={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onBuildSimilar={handleOpenConsultation}
      />
    </div>
  );
}
