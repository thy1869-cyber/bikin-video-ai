import React from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clapperboard,
  Clock,
  Download,
  Film,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ABOUT_STATS,
  ASSETS,
  PERSONAL_INFO,
  SERVICES,
  VIDEO_PROJECTS,
  buildWhatsAppUrl,
  type StatItem,
} from '../data/portfolioData';

interface AboutSectionProps {
  onPortfolioDownloaded: () => void;
}

function StatIcon({ type }: { type: StatItem['icon'] }) {
  const cls = 'h-4 w-4 text-[#087FEA] shrink-0';
  switch (type) {
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'film':
      return <Film className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
  }
}

export function AboutSection({ onPortfolioDownloaded }: AboutSectionProps) {
  const handleDownloadPortfolio = () => {
    const projectLines = VIDEO_PROJECTS.map(
      (p, idx) =>
        `${idx + 1}. ${p.title} (${p.categoryLabel} · ${p.durationLabel})\n   Klien: ${p.client} (${p.year})\n   Tools: ${p.aiTools.join(', ')}\n   Ringkasan: ${p.description}`
    ).join('\n\n');

    const serviceLines = SERVICES.map(
      (s, idx) => `${idx + 1}. ${s.title}\n   ${s.description}`
    ).join('\n\n');

    const content = `================================================================
PORTOFOLIO RESMI — ${PERSONAL_INFO.fullName.toUpperCase()}
${PERSONAL_INFO.heroRole}
================================================================

PROFIL SINGKAT
${PERSONAL_INFO.aboutParagraphs.join('\n\n')}

REKAM JEJAK
${ABOUT_STATS.map((s) => `- ${s.value} — ${s.label}`).join('\n')}

LAYANAN KREATIF
${serviceLines}

KARYA VIDEO AI PILIHAN
${projectLines}

KONTAK & KOLABORASI
Lokasi       : ${PERSONAL_INFO.location}
Email        : ${PERSONAL_INFO.email}
WhatsApp     : ${PERSONAL_INFO.whatsappDisplay}
Spesialisasi : ${PERSONAL_INFO.specialization}
Bahasa       : ${PERSONAL_INFO.languages}
Instagram    : ${PERSONAL_INFO.socials.instagramHandle}
LinkedIn     : ${PERSONAL_INFO.socials.linkedinHandle}
================================================================
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Portofolio_Visual_Kreasindo_AI_Video_Creator.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onPortfolioDownloaded();
  };

  const infoItems = [
    {
      icon: MapPin,
      label: 'Lokasi',
      value: PERSONAL_INFO.location,
      href: undefined,
    },
    {
      icon: Mail,
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: Phone,
      label: 'Nomor WhatsApp',
      value: PERSONAL_INFO.whatsappDisplay,
      href: buildWhatsAppUrl(),
    },
    {
      icon: Clapperboard,
      label: 'Spesialisasi',
      value: PERSONAL_INFO.specialization,
      href: undefined,
    },
    {
      icon: Globe,
      label: 'Bahasa',
      value: PERSONAL_INFO.languages,
      href: undefined,
    },
  ];

  return (
    <section id="tentang" className="bg-[#071321] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: ABOUT ME Narrative, 4 Stats & Download CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-[12px] font-semibold tracking-[0.16em] text-[#087FEA]">
              ABOUT ME
            </p>
            <h2 className="mt-3 max-w-[560px] text-balance text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]">
              {PERSONAL_INFO.aboutHeading}
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-[#AAB6C5]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Four Professional Statistics (2x2 clean grid like reference image) */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label} className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#101F30] border border-[#233449]">
                    <StatIcon type={stat.icon} />
                  </div>
                  <div>
                    <p className="font-mono text-[16px] font-semibold tabular-nums text-[#F5F7FA]">
                      {stat.value}
                    </p>
                    <p className="text-[13px] leading-snug text-[#AAB6C5]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Portfolio Button */}
            <div className="mt-9">
              <button
                type="button"
                onClick={handleDownloadPortfolio}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#087FEA] px-6 py-3 text-[14px] font-semibold text-[#F5F7FA] whitespace-nowrap transition-colors duration-200 hover:bg-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071321]"
              >
                <span>Unduh Portofolio</span>
                <Download className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Reference-style Dark Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:pt-2"
          >
            <div className="rounded-xl border border-[#233449] bg-[#101F30] p-6 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.28)]">
              {/* Full Circular Brand Logo */}
              <div className="mb-5 flex flex-col items-center justify-center border-b border-[#233449]/75 pb-6">
                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
                  <img
                    src={ASSETS.brandLogo}
                    alt={`Logo resmi ${PERSONAL_INFO.fullName}`}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
              </div>

              <dl className="divide-y divide-[#233449]/75">
                {infoItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 py-4 first:pt-1 last:pb-1"
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449]">
                        <Icon className="h-[18px] w-[18px] text-[#087FEA]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <dt className="text-[13px] font-semibold text-[#F5F7FA]">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-[14px] text-[#AAB6C5] break-words">
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.href.startsWith('http') ? '_blank' : undefined}
                              rel={
                                item.href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="transition-colors duration-150 hover:text-[#1595FF] focus-visible:outline-none focus-visible:underline"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
