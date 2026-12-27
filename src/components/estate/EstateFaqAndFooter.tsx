import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { FAQS, OIK_CONTACT } from '../../data/realEstateData';
import { ArchitecturalReveal, LUXURY_EASE, RevealLine } from './EstateMotionPrimitives';

interface EstateFaqAndFooterProps {
  inquiryCount: number;
  onNavigateSection: (sectionId?: string) => void;
  onBookViewing: () => void;
  onOpenInquiries: () => void;
}

export function EstateFaqAndFooter({
  inquiryCount,
  onNavigateSection,
  onBookViewing,
  onOpenInquiries,
}: EstateFaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      {/* Animated FAQ Section */}
      <section id="faq" className="bg-[#090A0D] py-24 md:py-28 text-[#F5F2EB] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs md:text-sm font-medium tracking-wide text-[#DFC178]">
                Common Questions
              </p>
              <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.08]">
                <RevealLine>Straight answers before</RevealLine>
                <RevealLine delay={0.1}>
                  <span className="italic font-medium oik-gold-text">you inspect.</span>
                </RevealLine>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F2EB]/65">
                Have a specific title question or need directions off East–West Road? Speak directly with our desk on{' '}
                <a href={OIK_CONTACT.phoneHref} className="font-mono text-[#DFC178] hover:underline">
                  {OIK_CONTACT.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/12 border-y border-white/12">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer group"
                    >
                      <span className="font-display text-xl md:text-2xl font-medium text-[#F5F2EB] transition-colors group-hover:text-[#F0D999]">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: LUXURY_EASE }}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#DFC178]"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm md:text-[15px] leading-relaxed text-[#F5F2EB]/72">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Dramatic CTA Band */}
      <section className="relative overflow-hidden bg-[#101218] py-24 md:py-32 text-center text-[#F5F2EB] border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,164,76,0.14)_0%,transparent_65%)]"
        />
        <ArchitecturalReveal className="relative mx-auto max-w-4xl px-6 md:px-10">
          <p className="text-xs md:text-sm font-medium tracking-wide text-[#DFC178]">
            {OIK_CONTACT.legalName}
          </p>
          <h2 className="mt-4 font-display text-balance text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.04]">
            Ready to step onto your{' '}
            <span className="italic font-medium oik-gold-text">next Port Harcourt address?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm md:text-base leading-relaxed text-[#F5F2EB]/74">
            Visit us at Km 5 Ahoada East - West Rd, Rumuodara, or call directly to arrange a private site tour or consultation.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookViewing}
              className="oik-cta-sheen inline-flex min-h-[50px] items-center gap-2 rounded-md bg-[#C9A44C] px-8 py-3.5 text-sm font-semibold text-[#090A0D] hover:bg-[#DFC178] cursor-pointer"
            >
              <span>Schedule Private Viewing</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
            <a
              href={OIK_CONTACT.phoneHref}
              className="inline-flex min-h-[50px] items-center rounded-md border border-white/25 px-7 py-3.5 font-mono text-sm text-[#F5F2EB] transition-colors hover:border-[#C9A44C] hover:text-[#DFC178]"
            >
              {OIK_CONTACT.phoneRaw}
            </a>
          </div>
        </ArchitecturalReveal>
      </section>

      {/* Quiet Luxury Footer */}
      <footer className="bg-[#090A0D] border-t border-white/10 py-16 text-[#F5F2EB]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-3xl font-semibold text-[#F5F2EB]">
                {OIK_CONTACT.wordmark}
              </p>
              <p className="mt-2 text-xs text-[#DFC178]">{OIK_CONTACT.legalName}</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F2EB]/65">
                {OIK_CONTACT.address}
              </p>
              <p className="mt-2 font-mono text-xs text-[#F5F2EB]/55">
                Plus Code: {OIK_CONTACT.plusCode}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-wide text-[#F5F2EB]/50 mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm text-[#F5F2EB]/80">
                {[
                  { label: 'Services', id: 'services' },
                  { label: 'Portfolio', id: 'portfolio' },
                  { label: 'Client Reviews', id: 'testimonials' },
                  { label: 'Location & Hours', id: 'location' },
                  { label: 'FAQ', id: 'faq' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="transition-colors hover:text-[#DFC178]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-[#F5F2EB]/50 mb-4">
                Contact & Hours
              </p>
              <p className="font-mono text-base text-[#F5F2EB]">
                <a href={OIK_CONTACT.phoneHref} className="hover:text-[#DFC178] transition-colors">
                  {OIK_CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 text-sm text-[#F5F2EB]/68 leading-relaxed">
                Open 7 days · 12–6 am &amp; 8 am–12 am daily
                <br />
                <span className="text-xs text-[#F5F2EB]/50">
                  Friday (New Year&apos;s Day): Hours might differ
                </span>
              </p>

              <button
                type="button"
                onClick={onOpenInquiries}
                className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#DFC178] hover:underline cursor-pointer"
              >
                <span>View Submitted Inquiries{inquiryCount > 0 ? ` (${inquiryCount})` : ''}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#F5F2EB]/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {OIK_CONTACT.legalName}. All rights reserved.</p>
            <p>Port Harcourt · Rivers State · Nigeria</p>
          </div>
        </div>
      </footer>
    </>
  );
}
