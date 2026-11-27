import React, { useState } from 'react';
import { ArrowRight, Film, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PORTFOLIO_FILTERS,
  VIDEO_PROJECTS,
  type PortfolioFilter,
  type VideoProject,
} from '../data/portfolioData';

interface PortfolioSectionProps {
  onOpenProject: (project: VideoProject) => void;
}

export function PortfolioSection({ onOpenProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('Semua');
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'Semua'
      ? VIDEO_PROJECTS
      : VIDEO_PROJECTS.filter((project) => project.filterCategory === activeFilter);

  const handleViewAllClick = () => {
    if (activeFilter !== 'Semua') {
      setActiveFilter('Semua');
      return;
    }
    // Open the lead showreel project directly in the screening modal
    if (VIDEO_PROJECTS.length > 0) {
      onOpenProject(VIDEO_PROJECTS[0]);
    }
  };

  return (
    <section id="portofolio" className="bg-[#071321] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header Row Matching Reference Layout */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.16em] text-[#087FEA]">
              FEATURED PROJECTS
            </p>
            <h2 className="mt-2.5 text-balance text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-[#F5F7FA]">
              Karya Video AI Pilihan.
            </h2>
          </div>

          <button
            type="button"
            onClick={handleViewAllClick}
            className="group inline-flex items-center gap-2 self-start sm:self-auto text-[14px] font-semibold text-[#087FEA] whitespace-nowrap transition-colors duration-200 hover:text-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA] rounded-sm py-1"
          >
            <span>
              {activeFilter !== 'Semua' ? 'Tampilkan Semua Karya' : 'Lihat Semua Karya'}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori portofolio video"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#233449]/75 pb-4"
        >
          {PORTFOLIO_FILTERS.map((category) => {
            const isSelected = activeFilter === category;
            const count =
              category === 'Semua'
                ? VIDEO_PROJECTS.length
                : VIDEO_PROJECTS.filter((p) => p.filterCategory === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA] ${
                  isSelected
                    ? 'bg-[#087FEA] text-[#F5F7FA]'
                    : 'bg-[#101F30] text-[#AAB6C5] border border-[#233449] hover:border-[#087FEA]/60 hover:text-[#F5F7FA]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-[#F5F7FA]/85' : 'text-[#AAB6C5]/75'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Desktop Video Project Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const hasFailed = failedThumbnails[project.id];
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: (index % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#233449] bg-[#101F30] transition-all duration-200 hover:-translate-y-1 hover:border-[#087FEA]/80 hover:shadow-[0_16px_38px_rgba(0,0,0,0.45)]"
              >
                {/* Cinematic Thumbnail + Centered Play Button */}
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  aria-label={`Putar video ${project.title}`}
                  className="relative block aspect-video w-full overflow-hidden bg-[#0B1A2A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1595FF]"
                >
                  {!hasFailed ? (
                    <img
                      src={project.thumbnail}
                      alt={`Cuplikan video ${project.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedThumbnails((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101F30] to-[#071321] p-4 text-center">
                      <Film className="h-10 w-10 text-[#087FEA]" aria-hidden="true" />
                      <span className="mt-2 text-xs font-medium text-[#AAB6C5]">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {/* Measured dark contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071321]/85 via-[#071321]/20 to-transparent transition-opacity duration-200 group-hover:opacity-90"
                  />

                  {/* Centered Play Button */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F7FA]/30 bg-[#071321]/70 text-[#F5F7FA] backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#1595FF] group-hover:bg-[#087FEA]"
                  >
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>

                  {/* Subtle Bottom-Right Duration & Format Readout */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded bg-[#071321]/85 px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#F5F7FA] backdrop-blur-sm">
                    <span>{project.aspectRatio}</span>
                    <span className="text-[#AAB6C5]" aria-hidden="true">
                      ·
                    </span>
                    <span>{project.durationLabel}</span>
                  </div>
                </button>

                {/* Card Details (Zero-Pill Clean Unboxed Metadata) */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#AAB6C5]">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-1.5 text-[17px] font-bold leading-snug text-[#F5F7FA]">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="text-left transition-colors duration-150 hover:text-[#1595FF] focus-visible:outline-none focus-visible:underline"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 flex-1 text-[13.5px] leading-[1.6] text-[#AAB6C5]">
                    {project.description}
                  </p>

                  {/* AI Tools Line matching reference card footer style */}
                  <p className="mt-4 border-t border-[#233449]/70 pt-3.5 text-[12.5px] font-medium text-[#087FEA]">
                    {project.aiTools.join(' / ')}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Empty state safeguard */}
        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-xl border border-[#233449] bg-[#101F30] p-10 text-center">
            <p className="text-[15px] text-[#AAB6C5]">
              Belum ada karya video pada kategori ini.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('Semua')}
              className="mt-4 rounded-md bg-[#087FEA] px-5 py-2.5 text-[13px] font-semibold text-[#F5F7FA] transition-colors hover:bg-[#1595FF]"
            >
              Tampilkan Semua Karya
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
