import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_CHAPTERS, HERO_TOTAL_SECONDS, OIK_CONTACT } from '../../data/oikContent';

interface OikHeroFilmProps {
  onRequestQuote: () => void;
  onExploreServices: () => void;
}

function getChapterIndexForTime(elapsedSec: number): number {
  const t = ((elapsedSec % HERO_TOTAL_SECONDS) + HERO_TOTAL_SECONDS) % HERO_TOTAL_SECONDS;
  for (let i = 0; i < HERO_CHAPTERS.length; i += 1) {
    if (t >= HERO_CHAPTERS[i].startSec && t < HERO_CHAPTERS[i].endSec) {
      return i;
    }
  }
  return 0;
}

export function OikHeroFilm({ onRequestQuote, onExploreServices }: OikHeroFilmProps) {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [drift, setDrift] = useState({ x: 0, y: 0 });
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isPaused = isHoverPaused || isManualPaused || prefersReducedMotion;

  useEffect(() => {
    if (isPaused) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      } else {
        const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
        lastFrameRef.current = now;
        setElapsedSec((prev) => (prev + dt) % HERO_TOTAL_SECONDS);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const activeIdx = getChapterIndexForTime(elapsedSec);
  const activeChapter = HERO_CHAPTERS[activeIdx];

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setDrift({ x: relX * 18, y: relY * 12 });
  };

  const handleMouseLeaveStage = () => {
    setDrift({ x: 0, y: 0 });
  };

  const jumpToChapter = (index: number) => {
    const chapter = HERO_CHAPTERS[index];
    if (!chapter) return;
    setElapsedSec(chapter.startSec);
    lastFrameRef.current = null;
  };

  return (
    <section
      aria-label="OIK Optimum Concept showcase film"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeaveStage}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0A0D10] text-white flex flex-col justify-end"
    >
      {/* Fixed/Steady Photographic Film Backdrop Layers */}
      <div className="absolute inset-0">
        {HERO_CHAPTERS.map((chapter, idx) => {
          const active = idx === activeIdx;
          const failed = imgErrors[chapter.id];
          return (
            <div
              key={chapter.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                active ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {failed ? (
                <div className="w-full h-full bg-gradient-to-br from-[#0E151B] via-[#15202B] to-[#0A0D10]" />
              ) : (
                <img
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, [chapter.id]: true }))}
                  className={`w-full h-full object-cover object-center ${
                    active ? chapter.zoomClass : ''
                  } ${isPaused ? 'oik-film-paused' : ''}`}
                />
              )}
            </div>
          );
        })}

        {/* Measured Contrast Scrims for WCAG AA legibility across all frames */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D10]/95 via-[#0A0D10]/45 to-[#0A0D10]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D10]/80 via-[#0A0D10]/30 to-transparent" />
      </div>

      {/* Foreground Copy Block — pauses film on hover & drifts gently with pointer */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-10 md:pb-16">
        <div
          className="max-w-3xl will-change-transform transition-transform duration-300 ease-out"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : `translate3d(${drift.x.toFixed(1)}px, ${drift.y.toFixed(1)}px, 0)`,
          }}
        >
          <div
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            className="inline-block max-w-2xl"
          >
            {/* Unboxed metadata kicker */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-white/75 tracking-wide mb-5">
              <span>{OIK_CONTACT.legalName}</span>
              <span aria-hidden="true">·</span>
              <span>Port Harcourt, Rivers</span>
              {isHoverPaused && !prefersReducedMotion && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400">Paused while reading</span>
                </>
              )}
            </div>

            {/* Active Chapter Copy */}
            <div key={activeChapter.id} className="oik-copy-rise">
              <h1
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02]"
                style={{
                  fontSize: 'clamp(2.5rem, 5.4vw, 4.75rem)',
                  textWrap: 'balance',
                }}
              >
                {activeChapter.headline}
              </h1>

              <p className="mt-5 text-base md:text-lg text-white/85 leading-relaxed max-w-xl">
                {activeChapter.subline}
              </p>

              {activeChapter.servicesList && (
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-amber-300">
                  {activeChapter.servicesList.map((service, i) => (
                    <React.Fragment key={service}>
                      {i > 0 && (
                        <span className="text-white/40" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span>{service}</span>
                    </React.Fragment>
                  ))}
                </div>
              )}

              {activeChapter.locationLine && (
                <p className="mt-4 text-sm font-mono text-white/80 tracking-wide">
                  {activeChapter.locationLine}
                </p>
              )}
            </div>

            {/* Primary CTA Row (always accessible with zero-latency availability) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>Request a quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="px-4 py-3.5 text-sm font-medium text-white/90 hover:text-amber-300 transition-colors duration-200 underline underline-offset-8 decoration-white/30 hover:decoration-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore our services
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Film Timeline Bar (14s segmented progress + Play/Pause control) */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-2xl">
            {HERO_CHAPTERS.map((chapter, idx) => {
              const isPast = elapsedSec >= chapter.endSec;
              const isCurrent = idx === activeIdx;
              const progressPct = isPast
                ? 100
                : isCurrent
                  ? Math.max(0, Math.min(100, ((elapsedSec - chapter.startSec) / chapter.durationSec) * 100))
                  : 0;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 rounded-sm"
                >
                  <div className="h-[2px] w-full bg-white/20 overflow-hidden mb-3">
                    <div
                      className="h-full bg-amber-400 origin-left transition-[transform] duration-100 ease-linear"
                      style={{ transform: `scaleX(${progressPct / 100})` }}
                    />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-white/55 tabular-nums">
                      {chapter.index}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-medium transition-colors truncate ${
                        isCurrent ? 'text-white' : 'text-white/60 group-hover:text-white/90'
                      }`}
                    >
                      {chapter.shortLabel}
                    </span>
                  </div>
                  <span className="hidden sm:block mt-0.5 text-xs font-mono text-white/40 tabular-nums">
                    {chapter.startSec}–{chapter.endSec} s
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={OIK_CONTACT.phoneHref}
              className="font-mono text-xs text-white/80 hover:text-amber-300 transition-colors tabular-nums whitespace-nowrap"
            >
              {OIK_CONTACT.phoneDisplay}
            </a>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setIsManualPaused((prev) => !prev)}
              aria-label={isPaused ? 'Play showcase loop' : 'Pause showcase loop'}
              className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-white transition-colors min-h-[36px] cursor-pointer whitespace-nowrap"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
