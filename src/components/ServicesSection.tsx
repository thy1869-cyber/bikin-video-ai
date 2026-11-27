import React from 'react';
import { Clapperboard, Film, Layers, Megaphone } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (projectType: string) => void;
}

function ServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  const cls = 'h-9 w-9 text-[#087FEA] transition-colors duration-200 group-hover:text-[#1595FF]';
  switch (type) {
    case 'film':
      return <Film className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case 'clapperboard':
      return <Clapperboard className={cls} strokeWidth={1.65} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="layanan"
      className="border-t border-[#233449]/40 bg-[#0B1A2A]/55 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Header Matching Reference Image */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[680px] text-center"
        >
          <p className="text-[12px] font-semibold tracking-[0.16em] text-[#087FEA]">
            MY SERVICES
          </p>
          <h2 className="mt-2.5 text-balance text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]">
            Layanan Kreatif untuk Kebutuhan Visual Anda.
          </h2>
        </motion.div>

        {/* Four Service Cards in a Horizontal Row on Desktop */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.contactProjectType)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex h-full flex-col rounded-xl border border-[#233449] bg-[#101F30] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#087FEA]/75 hover:shadow-[0_14px_34px_rgba(8,127,234,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B1A2A] border border-[#233449]/80">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="text-[17px] font-bold leading-snug text-[#F5F7FA] transition-colors duration-200 group-hover:text-[#1595FF]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-[14px] leading-[1.65] text-[#AAB6C5]">
                {service.description}
              </p>

              <span className="mt-5 inline-flex items-center text-[13px] font-semibold text-[#087FEA] transition-colors duration-200 group-hover:text-[#1595FF]">
                Konsultasikan layanan ini →
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
