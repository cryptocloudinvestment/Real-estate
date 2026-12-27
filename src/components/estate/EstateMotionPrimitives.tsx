import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';
import { Building2 } from 'lucide-react';
import { MARQUEE_ITEMS } from '../../data/realEstateData';

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ArchitecturalRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ArchitecturalReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
}: ArchitecturalRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.75, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealLineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealLine({ children, className = '', delay = 0 }: RevealLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface CounterNumberProps {
  target: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}

export function CounterNumber({
  target,
  suffix = '',
  prefix = '',
  durationMs = 1100,
}: CounterNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161922] via-[#101218] to-[#1D1810] text-[#C9A44C]/80 ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 opacity-70" />
        <span className="text-xs tracking-wide text-[#F5F2EB]/60 px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function KineticMarquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core real estate specialties"
      className="oik-marquee-wrap relative w-full overflow-hidden border-y border-white/10 bg-[#0D0F14] py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0D0F14] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0D0F14] to-transparent" />

      <div className="oik-marquee-track items-center gap-10 pr-10">
        {items.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-display text-xl md:text-2xl italic text-[#F5F2EB]/85 tracking-wide whitespace-nowrap">
              {label}
            </span>
            <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#C9A44C]/70 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
