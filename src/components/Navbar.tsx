import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#071321]/95 backdrop-blur-md border-b border-[#233449]/80 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-gradient-to-b from-[#071321]/80 via-[#071321]/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] md:h-[76px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Left: Personal Brand Logo & Professional Title */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, 'beranda')}
          className="group flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA] rounded-md"
          aria-label={`${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.brandSubtitle}`}
        >
          <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-[0_2px_12px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-[1.04]">
            <img
              src={ASSETS.brandLogo}
              alt={`Logo ${PERSONAL_INFO.fullName}`}
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[19px] sm:text-[21px] font-bold tracking-tight text-[#F5F7FA] whitespace-nowrap">
              {PERSONAL_INFO.firstName}{' '}
              <span className="text-[#087FEA] transition-colors duration-200 group-hover:text-[#1595FF]">
                {PERSONAL_INFO.lastName}
              </span>
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.18em] text-[#AAB6C5] whitespace-nowrap">
              {PERSONAL_INFO.brandSubtitle}
            </span>
          </span>
        </a>

        {/* Center/Right: Desktop Navigation Links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA] rounded-sm ${
                  isActive ? 'text-[#F5F7FA]' : 'text-[#AAB6C5] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#087FEA] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            onClick={(e) => handleNavClick(e, 'kontak')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#087FEA] px-5 py-2.5 text-[14px] font-semibold text-[#F5F7FA] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071321]"
          >
            Rekrut Saya
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#233449] bg-[#0B1A2A]/80 text-[#F5F7FA] transition-colors duration-200 hover:border-[#087FEA] hover:text-[#1595FF] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#233449] bg-[#071321] px-5 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex items-center justify-between rounded-md px-3.5 py-3 text-[15px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#101F30] text-[#F5F7FA]'
                      : 'text-[#AAB6C5] hover:bg-[#0B1A2A] hover:text-[#F5F7FA]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-[2px] w-5 rounded-full bg-[#087FEA]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href="#kontak"
                onClick={(e) => handleNavClick(e, 'kontak')}
                className="flex w-full items-center justify-center rounded-md bg-[#087FEA] px-5 py-3 text-[15px] font-semibold text-[#F5F7FA] transition-colors duration-200 hover:bg-[#1595FF]"
              >
                Rekrut Saya
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
