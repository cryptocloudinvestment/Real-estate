import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { OIK_CONTACT } from '../../data/realEstateData';
import { LUXURY_EASE } from './EstateMotionPrimitives';

interface EstateHeaderProps {
  onNavigateSection: (sectionId?: string) => void;
  onBookViewing: () => void;
}

const NAV_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Reviews', id: 'testimonials' },
  { label: 'Visit Us', id: 'location' },
  { label: 'FAQ', id: 'faq' },
];

export function EstateHeader({ onNavigateSection, onBookViewing }: EstateHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id?: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#090A0D]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll progress gold hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-gradient-to-r from-[#9E7C2F] via-[#E5C97F] to-[#C9A44C]"
      />

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick();
          }}
          className="font-display text-2xl md:text-[26px] font-semibold tracking-tight text-[#F5F2EB] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] rounded-sm"
        >
          {OIK_CONTACT.wordmark}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="group relative py-1 text-sm font-medium text-[#F5F2EB]/80 transition-colors hover:text-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] rounded-sm"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C9A44C] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              setMobileOpen(false);
              onBookViewing();
            }}
            className="oik-cta-sheen hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#C9A44C] px-5 py-2.5 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#DFC178] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D999] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090A0D] cursor-pointer"
          >
            <span>Book Viewing</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </motion.button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#F5F2EB] transition-colors hover:border-[#C9A44C]/60"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="md:hidden border-t border-white/10 bg-[#090A0D]/98 px-6 py-6"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.3, ease: LUXURY_EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="flex min-h-[44px] items-center justify-between border-b border-white/8 py-2 text-base font-medium text-[#F5F2EB]/90 hover:text-[#DFC178]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C9A44C]/70" />
                </motion.a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookViewing();
              }}
              className="mt-6 flex w-full min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C9A44C] px-5 py-3 text-sm font-semibold text-[#090A0D] hover:bg-[#DFC178] cursor-pointer"
            >
              <span>Book Viewing</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
