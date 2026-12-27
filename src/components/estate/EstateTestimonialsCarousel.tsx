import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { TESTIMONIALS } from '../../data/realEstateData';
import { LUXURY_EASE, RevealLine } from './EstateMotionPrimitives';

const AUTO_INTERVAL_MS = 6500;

export function EstateTestimonialsCarousel() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const goToSlide = useCallback((nextIdx: number) => {
    setSlide(([current]) => {
      const wrapped = (nextIdx + TESTIMONIALS.length) % TESTIMONIALS.length;
      const dir = nextIdx >= current ? 1 : -1;
      return [wrapped, dir];
    });
  }, []);

  const handleNext = useCallback(() => {
    setSlide(([current]) => [(current + 1) % TESTIMONIALS.length, 1]);
  }, []);

  const handlePrev = useCallback(() => {
    setSlide(([current]) => [(current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length, -1]);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(handleNext, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex, handleNext]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60) {
      handleNext();
    } else if (info.offset.x > 60) {
      handlePrev();
    }
  };

  const current = TESTIMONIALS[activeIndex];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 56 : -56,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -56 : 56,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      }}
      tabIndex={-1}
      className="relative overflow-hidden bg-[#0D0F14] py-24 md:py-32 text-[#F5F2EB] focus:outline-none"
    >
      {/* Subtle radial champagne light glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] -translate-y-1/3 translate-x-1/4 rounded-full bg-[#C9A44C]/[0.08] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Top Row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-10">
          <div>
            <p className="mb-3 text-xs md:text-sm font-medium tracking-wide text-[#DFC178]">
              Client Perspectives · Verified Outcomes
            </p>
            <h2 className="font-display text-balance text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.015em]">
              <RevealLine>Trusted by families,</RevealLine>
              <RevealLine delay={0.1}>
                <span className="italic font-medium oik-gold-text">investors, and businesses.</span>
              </RevealLine>
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-sm text-[#F5F2EB]/65 mr-2">
              {current.index} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play testimonials carousel' : 'Pause testimonials carousel'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#F5F2EB]/80 transition-colors hover:border-[#C9A44C] hover:text-[#DFC178] cursor-pointer"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#F5F2EB] transition-colors hover:border-[#C9A44C] hover:bg-[#C9A44C] hover:text-[#090A0D] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#F5F2EB] transition-colors hover:border-[#C9A44C] hover:bg-[#C9A44C] hover:text-[#090A0D] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Draggable Animated Carousel Stage */}
        <div
          className="relative mt-12 min-h-[300px] md:min-h-[260px] cursor-grab active:cursor-grabbing select-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={current.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.48, ease: LUXURY_EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
            >
              <blockquote className="lg:col-span-8 font-display text-2xl sm:text-3xl md:text-[36px] font-medium leading-[1.28] text-[#F5F2EB]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <figcaption className="lg:col-span-4 border-t border-white/12 pt-6 lg:border-t-0 lg:border-l lg:border-white/12 lg:pl-10 lg:pt-0 space-y-4">
                <div>
                  <p className="text-lg font-semibold text-[#F5F2EB]">{current.author}</p>
                  <p className="mt-0.5 text-sm text-[#F5F2EB]/65">
                    {current.role}
                    <span aria-hidden="true" className="mx-2 text-white/30">
                      ·
                    </span>
                    {current.location}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-white/10 pt-4 text-xs">
                  <p className="font-mono text-[#DFC178]">{current.service}</p>
                  <p className="text-[#F5F2EB]/75 leading-relaxed">{current.outcome}</p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Slide Progress Track */}
        <div className="mt-14 grid grid-cols-5 gap-3">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Read testimonial from ${item.author}`}
                onClick={() => goToSlide(idx)}
                className="group flex flex-col gap-2 text-left cursor-pointer"
              >
                <div className="h-[2px] w-full overflow-hidden bg-white/12">
                  {isActive ? (
                    <motion.div
                      key={`tbar-${activeIndex}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.45 : 1 }}
                      transition={{
                        duration: paused ? 0.2 : AUTO_INTERVAL_MS / 1000,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: '0% 50%' }}
                      className="h-full w-full bg-[#C9A44C]"
                    />
                  ) : (
                    <div className="h-full w-0 bg-white/40 transition-all duration-300 group-hover:w-full" />
                  )}
                </div>
                <span
                  className={`hidden sm:block text-xs truncate transition-colors ${
                    isActive ? 'text-[#DFC178]' : 'text-[#F5F2EB]/45 group-hover:text-[#F5F2EB]/75'
                  }`}
                >
                  {item.author}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
