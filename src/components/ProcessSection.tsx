import React from 'react';
import { motion } from 'motion/react';
import { CREATIVE_PROCESS } from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section
      id="proses"
      className="border-t border-[#233449]/40 bg-[#0B1A2A]/55 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[680px] text-center"
        >
          <p className="text-[12px] font-semibold tracking-[0.16em] text-[#087FEA]">
            MY CREATIVE PROCESS
          </p>
          <h2 className="mt-2.5 text-balance text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]">
            Bagaimana Saya Mewujudkan Ide Menjadi Video.
          </h2>
        </motion.div>

        {/* 4-Step Process Grid with Connecting Line on Desktop */}
        <div className="relative mt-14">
          {/* Subtle Horizontal Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[24px] hidden h-px bg-gradient-to-r from-[#087FEA]/20 via-[#087FEA]/60 to-[#087FEA]/20 lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREATIVE_PROCESS.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col"
              >
                {/* Blue Numbered Indicator */}
                <div className="relative z-10 mb-5 flex items-center gap-3 lg:justify-start">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#087FEA] bg-[#071321] font-mono text-[15px] font-semibold tabular-nums text-[#1595FF] shadow-[0_0_24px_rgba(8,127,234,0.2)]">
                    {step.number}
                  </span>
                </div>

                {/* Step Card */}
                <div className="flex-1 rounded-xl border border-[#233449] bg-[#101F30] p-6 transition-colors duration-200 hover:border-[#087FEA]/65">
                  <h3 className="text-[17px] font-bold text-[#F5F7FA]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#AAB6C5]">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
