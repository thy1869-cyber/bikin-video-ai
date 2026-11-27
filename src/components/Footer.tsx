import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ASSETS, PERSONAL_INFO } from '../data/portfolioData';
import {
  BehanceIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from './ToolIcons';

interface FooterProps {
  onNavigateTop: () => void;
}

export function Footer({ onNavigateTop }: FooterProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const socialLinks = [
    {
      name: 'Instagram',
      href: PERSONAL_INFO.socials.instagram,
      icon: InstagramIcon,
    },
    {
      name: 'YouTube',
      href: PERSONAL_INFO.socials.youtube,
      icon: YouTubeIcon,
    },
    {
      name: 'LinkedIn',
      href: PERSONAL_INFO.socials.linkedin,
      icon: LinkedInIcon,
    },
    {
      name: 'Behance',
      href: PERSONAL_INFO.socials.behance,
      icon: BehanceIcon,
    },
  ];

  return (
    <>
      <footer className="border-t border-[#233449] bg-[#071321]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row">
          {/* Left: Personal Brand & Logo */}
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-sm">
              <img
                src={ASSETS.brandLogo}
                alt={`Logo ${PERSONAL_INFO.fullName}`}
                className="h-full w-full rounded-full object-contain"
              />
            </span>
            <div>
              <p className="text-[18px] font-bold leading-tight tracking-tight text-[#F5F7FA]">
                {PERSONAL_INFO.firstName}{' '}
                <span className="text-[#087FEA]">{PERSONAL_INFO.lastName}</span>
              </p>
              <p className="mt-0.5 text-[12px] text-[#AAB6C5]">AI Video Creator</p>
            </div>
          </div>

          {/* Center: Copyright */}
          <p className="text-center text-[13px] text-[#AAB6C5]">
            &copy; {currentYear} {PERSONAL_INFO.fullName}. Seluruh hak cipta dilindungi.
          </p>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-[#233449] bg-[#101F30] text-[#AAB6C5] transition-colors duration-200 hover:border-[#087FEA] hover:bg-[#087FEA] hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        type="button"
        onClick={onNavigateTop}
        aria-label="Kembali ke atas halaman"
        className={`fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-lg border border-[#233449] bg-[#101F30]/95 text-[#F5F7FA] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-200 hover:border-[#087FEA] hover:bg-[#087FEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF] ${
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </>
  );
}
