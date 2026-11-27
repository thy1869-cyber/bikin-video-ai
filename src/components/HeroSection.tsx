import React, { useState } from 'react';
import { ArrowRight, Mail, Film } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, HERO_TOOLS, PERSONAL_INFO } from '../data/portfolioData';
import { ToolBrandIcon } from './ToolIcons';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [bgError, setBgError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#071321] pt-[84px] md:pt-[96px]"
    >
      {/* Full-bleed cinematic landscape backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {!bgError ? (
          <img
            src={ASSETS.heroBackground}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0B1A2A] via-[#071321] to-[#0B223C]" />
        )}

        {/* Measured dark navy cinematic overlays preserving legibility & blending into #071321 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071321]/92 via-[#071321]/68 to-[#071321]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/20 to-[#071321]/55" />
      </div>

      {/* Main 2-column hero composition matching reference image */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Intro, Name, Role, Copy, CTAs, Trust + Tool Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="pb-6 pt-8 sm:pt-12 lg:col-span-7 lg:py-16"
          >
            <p className="text-[16px] sm:text-[18px] font-semibold tracking-wide text-[#1595FF]">
              {PERSONAL_INFO.heroGreeting}
            </p>

            <h1 className="mt-2.5 text-balance text-[38px] sm:text-[50px] lg:text-[56px] font-extrabold leading-[1.08] tracking-tight text-[#F5F7FA]">
              {PERSONAL_INFO.creatorName}
            </h1>

            <p className="mt-2 text-balance text-[22px] sm:text-[28px] lg:text-[32px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]/95">
              {PERSONAL_INFO.heroRole}
            </p>

            <p className="mt-5 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.7] text-[#AAB6C5]">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#portofolio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('portofolio');
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#087FEA] px-6 py-3.5 text-[15px] font-semibold text-[#F5F7FA] whitespace-nowrap transition-colors duration-200 hover:bg-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071321]"
              >
                <span>Lihat Portofolio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('kontak');
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-[#233449] bg-[#0B1A2A]/75 px-6 py-3.5 text-[15px] font-semibold text-[#F5F7FA] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#087FEA] hover:bg-[#101F30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071321]"
              >
                <Mail className="h-4 w-4 text-[#1595FF]" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </a>
            </div>

            {/* Trust Indicator & Horizontal AI Tools Row */}
            <div className="mt-10 border-t border-[#233449]/60 pt-6">
              <p className="text-[13px] text-[#AAB6C5]">
                {PERSONAL_INFO.trustIndicator}
              </p>

              <div
                aria-label="Perangkat lunak dan teknologi AI utama"
                className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3"
              >
                {HERO_TOOLS.map((tool) => (
                  <div
                    key={tool.id}
                    className="inline-flex items-center gap-2 text-[#F5F7FA]/80 transition-colors duration-200 hover:text-[#F5F7FA]"
                  >
                    <ToolBrandIcon
                      id={tool.id}
                      className="h-5 w-5 text-[#1595FF] shrink-0"
                    />
                    <span className="text-[14px] font-semibold tracking-tight whitespace-nowrap">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Large Cinematic Creator Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-end justify-center self-end lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-none">
              {/* Subtle atmospheric rim illumination behind creator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-12 bottom-6 rounded-full bg-[#087FEA]/14 blur-3xl"
              />

              {!portraitError ? (
                <div className="relative overflow-hidden">
                  <img
                    src={ASSETS.creatorPortrait}
                    alt={`${PERSONAL_INFO.fullName}, ${PERSONAL_INFO.heroRole}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="portrait-hero-mask relative z-10 mx-auto h-[420px] sm:h-[490px] lg:h-[550px] w-full object-cover object-top"
                  />
                  {/* Bottom seamless blend into #071321 */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#071321] via-[#071321]/70 to-transparent"
                  />
                </div>
              ) : (
                <div className="flex h-[420px] sm:h-[490px] w-full flex-col items-center justify-center rounded-xl border border-[#233449] bg-[#101F30] text-[#AAB6C5]">
                  <Film className="h-12 w-12 text-[#087FEA]" />
                  <p className="mt-3 text-sm font-medium text-[#F5F7FA]">
                    {PERSONAL_INFO.fullName}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
