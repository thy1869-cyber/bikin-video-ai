import React from 'react';
import { motion } from 'motion/react';
import { AI_TOOLS } from '../data/portfolioData';
import { ToolBrandIcon } from './ToolIcons';

export function ToolsSection() {
  return (
    <section id="teknologi" className="bg-[#071321] py-20 lg:py-24">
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
            TOOLS &amp; TECHNOLOGY
          </p>
          <h2 className="mt-2.5 text-balance text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]">
            Teknologi yang Mendukung Kreativitas.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#AAB6C5]">
            Kombinasi perangkat AI generatif dan perangkat lunak pascaproduksi pilihan
            untuk menjaga konsistensi kualitas sinematik di setiap proyek.
          </p>
        </motion.div>

        {/* Balanced 3x3 Tool Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AI_TOOLS.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: (index % 3) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex items-center gap-4 rounded-xl border border-[#233449] bg-[#101F30] p-5 transition-colors duration-200 hover:border-[#087FEA]/75"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#233449] bg-[#0B1A2A] text-[#087FEA] transition-colors duration-200 group-hover:border-[#087FEA]/60 group-hover:text-[#1595FF]">
                <ToolBrandIcon id={tool.id} className="h-6 w-6" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[16px] font-bold text-[#F5F7FA]">
                  {tool.name}
                </h3>
                <p className="mt-0.5 text-[13px] leading-snug text-[#AAB6C5]">
                  {tool.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
