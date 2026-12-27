import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SCENES, OIK_CONTACT } from '../../data/realEstateData';
import { LUXURY_EASE, SafeImage } from './EstateMotionPrimitives';

interface EstateHeroBannerProps {
  onBookViewing: () => void;
  onExploreServices: () => void;
}

const SLIDE_DURATION_MS = 7500;

export function EstateHeroBanner({
  onBookViewing,
  onExploreServices,
}: EstateHeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth compositor-only scroll parallax
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const activeScene = HERO_SCENES[activeIndex];

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Featured real estate showcase"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#090A0D]"
    >
      {/* Background cinematic crossfade reel with scroll parallax */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={activeScene.image}
              alt={activeScene.alt}
              loading="eager"
              className={`h-full w-full object-cover object-center ${
                activeIndex % 2 === 0 ? 'oik-hero-drift-a' : 'oik-hero-drift-b'
              } ${paused ? 'oik-paused' : ''}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured multi-stop scrim guaranteeing crisp 4.5:1+ contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-[#090A0D]/52 to-[#090A0D]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090A0D]/82 via-[#090A0D]/36 to-transparent"
        />
      </motion.div>

      {/* Subtle architectural vertical frame hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 right-6 md:left-10 md:right-10 mx-auto max-w-7xl border-x border-white/[0.06] z-10"
      />

      {/* Foreground Hero Content */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-20 mx-auto w-full max-w-7xl px-6 md:px-10 pt-36 pb-10 md:pb-14 will-change-transform"
      >
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
            >
              {/* Clean unboxed metadata line */}
              <p className="mb-5 text-xs md:text-sm font-medium tracking-wide text-[#DFC178]">
                {OIK_CONTACT.legalName}
                <span aria-hidden="true" className="mx-2.5 text-white/35">
                  ·
                </span>
                <span className="text-[#F5F2EB]/80">{activeScene.kicker}</span>
              </p>

              {/* Editorial display headline */}
              <h1 className="font-display text-balance text-[clamp(2.65rem,5.8vw,5.1rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-[#F5F2EB]">
                <span className="block">{activeScene.headlineLine1}</span>
                <span className="block italic font-medium oik-gold-text">
                  {activeScene.headlineAccent}
                </span>
              </h1>

              {/* Value proposition */}
              <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#F5F2EB]/82">
                {activeScene.subline}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookViewing}
              className="oik-cta-sheen inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#C9A44C] px-7 py-3.5 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#DFC178] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a Private Viewing</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreServices}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/25 bg-black/25 backdrop-blur-sm px-6 py-3.5 text-sm font-medium text-[#F5F2EB] transition-colors hover:border-[#C9A44C] hover:text-[#DFC178] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Services</span>
            </motion.button>

            <a
              href={OIK_CONTACT.phoneHref}
              className="font-mono text-sm text-[#F5F2EB]/80 transition-colors hover:text-[#DFC178] whitespace-nowrap pl-1"
            >
              Call {OIK_CONTACT.phoneDisplay}
            </a>
          </motion.div>
        </div>

        {/* Bottom reel control bar + scroll cue */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-6">
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative flex min-w-[140px] flex-1 max-w-[220px] flex-col gap-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] rounded-sm"
                >
                  <div className="h-[2px] w-full overflow-hidden bg-white/18">
                    {isActive ? (
                      <motion.div
                        key={`progress-${activeIndex}-${paused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0.35 : 1 }}
                        transition={{
                          duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="h-full w-full bg-[#C9A44C]"
                      />
                    ) : (
                      <div className="h-full w-0 bg-white/50 transition-all duration-300 group-hover:w-full" />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono transition-colors ${
                        isActive ? 'text-[#DFC178]' : 'text-[#F5F2EB]/50 group-hover:text-[#F5F2EB]/80'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`truncate transition-colors ${
                        isActive ? 'text-[#F5F2EB]' : 'text-[#F5F2EB]/55 group-hover:text-[#F5F2EB]/85'
                      }`}
                    >
                      {scene.kicker.split('·')[0].trim()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/18 text-[#F5F2EB]/80 transition-colors hover:border-[#C9A44C] hover:text-[#DFC178] cursor-pointer"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>

            <a
              href="#vision"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden lg:inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#F5F2EB]/70 transition-colors hover:text-[#DFC178]"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5 oik-scroll-glide" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
