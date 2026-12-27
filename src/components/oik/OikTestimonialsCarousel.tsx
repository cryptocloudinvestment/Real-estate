import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { OIK_TESTIMONIALS } from '../../data/oikContent';

export function OikTestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = OIK_TESTIMONIALS.length;
  const current = OIK_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') handlePrev();
    if (event.key === 'ArrowRight') handleNext();
  };

  return (
    <section
      id="testimonials"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      aria-label="Client testimonials"
      className="bg-white text-slate-900 py-20 md:py-28 lg:py-32 scroll-mt-16 outline-none"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-slate-900/10">
          <div>
            <p className="text-xs font-mono text-slate-500 tracking-wide mb-3">
              Client testimonials
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-slate-950 leading-[1.08]"
              style={{ fontSize: 'clamp(1.875rem, 3.2vw, 2.75rem)' }}
            >
              Measured by the sites left standing.
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-slate-900/15 flex items-center justify-center text-slate-900 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-slate-900/15 flex items-center justify-center text-slate-900 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Quote Stage */}
        <div className="py-12 md:py-16">
          <div key={current.id} className="oik-copy-rise max-w-4xl">
            <blockquote
              className="font-display font-medium tracking-[-0.015em] text-slate-950 leading-[1.32]"
              style={{ fontSize: 'clamp(1.375rem, 2.5vw, 2.125rem)' }}
            >
              “{current.quote}”
            </blockquote>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-slate-950">{current.name}</p>
                <p className="mt-0.5 text-sm text-slate-600">
                  {current.role} · {current.company}
                </p>
              </div>
              <p className="text-xs font-mono text-slate-500">
                {current.projectType}
              </p>
            </div>
          </div>
        </div>

        {/* Direct Slide Selectors */}
        <div className="pt-6 border-t border-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
            {OIK_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View testimonial from ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-10 bg-amber-600'
                    : 'w-4 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-slate-500">
            Placeholder quotes and names — replace with verified client endorsements before publishing.
          </p>
        </div>
      </div>
    </section>
  );
}
