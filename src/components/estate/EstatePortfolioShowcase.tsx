import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_SHOWCASE,
  type PortfolioCategoryItem,
} from '../../data/realEstateData';
import {
  ArchitecturalReveal,
  LUXURY_EASE,
  RevealLine,
  SafeImage,
} from './EstateMotionPrimitives';

type FilterCategory = 'All' | PortfolioCategoryItem['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Residential',
  'Land & Plots',
  'Commercial',
];

interface EstatePortfolioShowcaseProps {
  onRequestInspection: (contextLabel: string) => void;
}

export function EstatePortfolioShowcase({
  onRequestInspection,
}: EstatePortfolioShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const visibleItems =
    activeFilter === 'All'
      ? PORTFOLIO_SHOWCASE
      : PORTFOLIO_SHOWCASE.filter((item) => item.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="relative bg-[#F6F4EE] py-24 md:py-32 text-[#111319]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header + interactive filter tabs */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between border-b border-black/12 pb-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs md:text-sm font-semibold tracking-wide text-[#9E7C2F]">
              Curated Portfolio Concepts · Port Harcourt Corridors
            </p>
            <h2 className="font-display text-balance text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#0D0F14]">
              <RevealLine>Explore residences, land,</RevealLine>
              <RevealLine delay={0.1}>
                <span className="italic font-medium text-[#8C6B23]">and flagship spaces.</span>
              </RevealLine>
            </h2>
          </div>

          {/* Interactive segmented filter control with shared layoutId */}
          <div
            role="tablist"
            aria-label="Filter property categories"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-black/[0.06] p-1 shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`relative rounded-md px-4 py-2 text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7C2F] ${
                    isSelected ? 'text-[#F6F4EE]' : 'text-[#3A404D] hover:text-[#0D0F14]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#0D0F14]"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Showcase Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -12 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="group flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white transition-colors duration-300 hover:border-[#9E7C2F]/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111319]">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <p className="absolute bottom-3.5 left-4 right-4 text-xs font-medium text-[#F6F4EE]">
                    {item.category}
                    <span aria-hidden="true" className="mx-2 text-white/50">
                      ·
                    </span>
                    <span className="text-[#F0D999]">{item.corridor}</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0D0F14] transition-colors group-hover:text-[#8C6B23]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#646B7A]">
                      {item.specification}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#3A404D]">
                      {item.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestInspection(
                        item.category === 'Residential'
                          ? 'Luxury Residential Sales'
                          : item.category === 'Commercial'
                          ? 'Commercial & Retail Leasing'
                          : 'Prime Land & Plot Acquisition'
                      )
                    }
                    className="mt-6 flex w-full items-center justify-between border-t border-black/10 pt-4 text-sm font-semibold text-[#0D0F14] transition-colors hover:text-[#8C6B23] cursor-pointer"
                  >
                    <span>Schedule Inspection</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <ArchitecturalReveal delay={0.1} className="mt-10 text-xs text-[#5B6270]">
          Listings and allocations vary weekly by corridor availability. Contact 0803 313 3990 for current verified inventory across Rumuodara, Eliozu, and Greater Port Harcourt.
        </ArchitecturalReveal>
      </div>
    </section>
  );
}
