import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { EstateHeader } from './components/estate/EstateHeader';
import { EstateHeroBanner } from './components/estate/EstateHeroBanner';
import { KineticMarquee, LUXURY_EASE } from './components/estate/EstateMotionPrimitives';
import { EstateVisionBand } from './components/estate/EstateVisionBand';
import { EstateServicesGrid } from './components/estate/EstateServicesGrid';
import { EstatePortfolioShowcase } from './components/estate/EstatePortfolioShowcase';
import { EstateTestimonialsCarousel } from './components/estate/EstateTestimonialsCarousel';
import { EstateVisitAndInquiry } from './components/estate/EstateVisitAndInquiry';
import { EstateFaqAndFooter } from './components/estate/EstateFaqAndFooter';
import { InquiriesDrawer } from './components/estate/InquiriesDrawer';
import { OIK_CONTACT, SERVICE_OPTIONS } from './data/realEstateData';

export function App() {
  const [preselectedService, setPreselectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [inquiryCount, setInquiryCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = useCallback((text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3400);
  }, []);

  useEffect(() => {
    // The inquiry list is intentionally not fetched publicly.
    setInquiryCount(0);
  }, []);

  const handleNavigateSection = useCallback((sectionId?: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBookViewing = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setPreselectedService(serviceTitle);
      }
      const el = document.getElementById('inquiry-form') || document.getElementById('location');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#090A0D] text-[#F5F2EB]">
        <EstateHeader
          onNavigateSection={handleNavigateSection}
          onBookViewing={() => handleBookViewing()}
        />

        <main className="flex-1">
          <EstateHeroBanner
            onBookViewing={() => handleBookViewing()}
            onExploreServices={() => handleNavigateSection('services')}
          />

          <KineticMarquee />

          <EstateVisionBand onBookViewing={() => handleBookViewing()} />

          <EstateServicesGrid
            onSelectServiceInquiry={(serviceTitle) => handleBookViewing(serviceTitle)}
          />

          <EstatePortfolioShowcase
            onRequestInspection={(serviceTitle) => handleBookViewing(serviceTitle)}
          />

          <EstateTestimonialsCarousel />

          <EstateVisitAndInquiry
            preselectedService={preselectedService}
            onInquirySaved={() => setInquiryCount((prev) => prev + 1)}
            onNotify={showToast}
          />

          <EstateFaqAndFooter
            inquiryCount={inquiryCount}
            onNavigateSection={handleNavigateSection}
            onBookViewing={() => handleBookViewing()}
            onOpenInquiries={() => setDrawerOpen(true)}
          />
        </main>

        <InquiriesDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onCountChange={setInquiryCount}
          onNotify={showToast}
        />

        <a
          href={OIK_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with OIK Optimum on WhatsApp"
          title="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/35"
        >
          <MessageCircle aria-hidden="true" className="h-6 w-6" />
          <span className="sr-only">WhatsApp chat</span>
        </a>

        {/* Animated toast confirmation */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className={`fixed bottom-24 right-5 z-50 flex items-center gap-2.5 rounded-md border px-4 py-3 text-xs font-medium shadow-xl ${
                toast.type === 'error'
                  ? 'border-red-500/40 bg-red-950/95 text-red-100'
                  : 'border-[#C9A44C]/40 bg-[#111319]/95 text-[#F5F2EB]'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#DFC178] shrink-0" />
              )}
              <span>{toast.text}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
