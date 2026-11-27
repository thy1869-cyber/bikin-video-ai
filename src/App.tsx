import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { NAV_ITEMS, type VideoProject } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);
  const [selectedServiceType, setSelectedServiceType] = useState<string | undefined>(
    undefined
  );
  const [downloadToast, setDownloadToast] = useState(false);

  // Scroll-spy for active navigation underline indicator
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerOffset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, []);

  const handleSelectService = useCallback(
    (projectType: string) => {
      setSelectedServiceType(projectType);
      scrollToSection('kontak');
    },
    [scrollToSection]
  );

  const handlePortfolioDownloaded = useCallback(() => {
    setDownloadToast(true);
    window.setTimeout(() => setDownloadToast(false), 3200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#071321] text-[#F5F7FA]">
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          <HeroSection onNavigate={scrollToSection} />
          <AboutSection onPortfolioDownloaded={handlePortfolioDownloaded} />
          <ServicesSection onSelectService={handleSelectService} />
          <PortfolioSection onOpenProject={setActiveProject} />
          <ProcessSection />
          <ToolsSection />
          <CtaSection />
          <ContactSection preselectedProjectType={selectedServiceType} />
        </main>

        <Footer onNavigateTop={() => scrollToSection('beranda')} />

        <VideoPlayerModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onSelectProject={setActiveProject}
        />

        {/* Non-intrusive Portfolio Download Confirmation */}
        {downloadToast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-lg border border-[#087FEA]/70 bg-[#101F30] px-4 py-3 text-[13.5px] font-medium text-[#F5F7FA] shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
          >
            <CheckCircle2 className="h-4 w-4 text-[#1595FF] shrink-0" aria-hidden="true" />
            <span>Ringkasan portofolio berhasil diunduh.</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
