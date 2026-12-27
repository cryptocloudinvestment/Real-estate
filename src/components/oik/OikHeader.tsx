import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { OIK_CONTACT } from '../../data/oikContent';

export type ActivePage = 'home' | 'forms';

interface OikHeaderProps {
  activePage: ActivePage;
  onNavigateHome: (sectionId?: string) => void;
  onOpenForms: () => void;
  onRequestQuote: () => void;
  quoteCount?: number;
}

export function OikHeader({
  activePage,
  onNavigateHome,
  onOpenForms,
  onRequestQuote,
  quoteCount,
}: OikHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightHeader = activePage === 'forms' || scrolled;

  const navLinkClass = (isActive = false) =>
    `text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 ${
      isLightHeader
        ? isActive
          ? 'text-slate-950 underline decoration-amber-600 decoration-2'
          : 'text-slate-600 hover:text-slate-950'
        : isActive
          ? 'text-white underline decoration-amber-400 decoration-2'
          : 'text-white/80 hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isLightHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-900/10'
          : 'bg-gradient-to-b from-[#0A0D10]/85 via-[#0A0D10]/45 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className={`font-display text-lg md:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            isLightHeader ? 'text-slate-950' : 'text-white'
          }`}
        >
          {OIK_CONTACT.wordmark}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => onNavigateHome('story')}
            className={navLinkClass(false)}
          >
            Story
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('services')}
            className={navLinkClass(false)}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('testimonials')}
            className={navLinkClass(false)}
          >
            Reviews
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('faq')}
            className={navLinkClass(false)}
          >
            FAQ
          </button>
          <button
            type="button"
            onClick={onOpenForms}
            className={navLinkClass(activePage === 'forms')}
          >
            {quoteCount && quoteCount > 0 ? `Forms (${quoteCount})` : 'Forms'}
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="px-5 py-2.5 text-xs font-semibold tracking-wide bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            Request a quote
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`md:hidden p-2 rounded-md min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer ${
            isLightHeader ? 'text-slate-950 hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0D10] border-t border-white/10 px-5 py-5">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {[
              { label: 'Story', action: () => onNavigateHome('story') },
              { label: 'Services', action: () => onNavigateHome('services') },
              { label: 'Reviews', action: () => onNavigateHome('testimonials') },
              { label: 'FAQ', action: () => onNavigateHome('faq') },
              {
                label: quoteCount && quoteCount > 0 ? `Forms (${quoteCount})` : 'Forms',
                action: onOpenForms,
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  item.action();
                }}
                className="text-left py-3 px-2 text-base font-medium text-white/90 hover:text-amber-400 border-b border-white/10 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="mt-4 w-full py-3.5 text-sm font-semibold bg-amber-500 text-slate-950 rounded-md hover:bg-amber-400 transition-colors cursor-pointer"
            >
              Request a quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
