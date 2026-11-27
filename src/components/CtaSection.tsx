import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, buildWhatsAppUrl } from '../data/portfolioData';

export function CtaSection() {
  const [bgError, setBgError] = useState(false);

  return (
    <section className="relative overflow-hidden border-y border-[#233449]/60 bg-[#0B1A2A] py-20 sm:py-24">
      {/* Cinematic Futuristic City Skyline Backdrop Matching Reference Image */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {!bgError ? (
          <img
            src={ASSETS.ctaBackground}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover object-center opacity-70"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-r from-[#071321] via-[#0B223C] to-[#071321]" />
        )}
        {/* Dark blue atmospheric gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071321]/92 via-[#0A1F38]/76 to-[#071321]/82" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071321]/85 via-transparent to-[#071321]/70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-[740px] px-5 text-center sm:px-8"
      >
        <p className="text-[12px] font-semibold tracking-[0.16em] text-[#1595FF]">
          LET&apos;S WORK TOGETHER
        </p>

        <h2 className="mt-3 text-balance text-[30px] sm:text-[38px] font-extrabold leading-[1.18] tracking-tight text-[#F5F7FA]">
          Mari Wujudkan Ide Kreatif Anda.
        </h2>

        <p className="mx-auto mt-4 max-w-[560px] text-[15px] sm:text-[16px] leading-[1.7] text-[#F5F7FA]/85">
          Memiliki ide untuk video yang menarik? Mari berkolaborasi dan mengubah konsep
          Anda menjadi karya visual yang berkesan.
        </p>

        <div className="mt-8">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#087FEA] px-7 py-3.5 text-[15px] font-semibold text-[#F5F7FA] whitespace-nowrap shadow-[0_10px_30px_rgba(8,127,234,0.35)] transition-colors duration-200 hover:bg-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071321]"
          >
            <span>Mulai Kolaborasi</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
