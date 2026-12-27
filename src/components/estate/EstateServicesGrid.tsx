import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { SERVICES, type RealEstateService } from '../../data/realEstateData';
import {
  ArchitecturalReveal,
  LUXURY_EASE,
  RevealLine,
  SafeImage,
} from './EstateMotionPrimitives';

interface EstateServicesGridProps {
  onSelectServiceInquiry: (serviceTitle: string) => void;
}

function BlueprintVisual() {
  return (
    <svg
      viewBox="0 0 420 200"
      aria-hidden="true"
      className="h-full w-full text-[#C9A44C]/55"
      fill="none"
    >
      <rect x="20" y="20" width="380" height="160" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.35" />
      <motion.rect
        x="48"
        y="46"
        width="148"
        height="108"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: LUXURY_EASE }}
      />
      <motion.path
        d="M196 46 H372 V112 H260 V154 H196"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.15, ease: LUXURY_EASE }}
      />
      <motion.line
        x1="122"
        y1="46"
        x2="122"
        y2="154"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.35 }}
      />
      <circle cx="290" cy="79" r="18" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M260 112 L372 154" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.35" />
      <text x="58" y="66" fill="#F5F2EB" fillOpacity="0.55" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        BLOCK A · CUSTODIAL PLAN
      </text>
      <text x="208" y="66" fill="#F5F2EB" fillOpacity="0.45" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        WING B · MAINTENANCE
      </text>
      <text x="272" y="146" fill="#DFC178" fillOpacity="0.75" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        24/7 CARE
      </text>
    </svg>
  );
}

function TitleSealVisual() {
  return (
    <svg
      viewBox="0 0 420 200"
      aria-hidden="true"
      className="h-full w-full text-[#C9A44C]/65"
      fill="none"
    >
      <motion.circle
        cx="210"
        cy="100"
        r="70"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="5 4"
        initial={{ rotate: -20, opacity: 0 }}
        whileInView={{ rotate: 0, opacity: 0.65 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: LUXURY_EASE }}
        style={{ transformOrigin: '210px 100px' }}
      />
      <motion.circle
        cx="210"
        cy="100"
        r="52"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: LUXURY_EASE }}
      />
      <motion.path
        d="M188 101 L203 116 L236 82"
        stroke="#DFC178"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, delay: 0.45, ease: LUXURY_EASE }}
      />
      <line x1="36" y1="100" x2="122" y2="100" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
      <line x1="298" y1="100" x2="384" y2="100" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
      <text x="210" y="186" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.55" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        SURVEY · DEED · REGISTRY CLEARANCE
      </text>
    </svg>
  );
}

export function EstateServicesGrid({ onSelectServiceInquiry }: EstateServicesGridProps) {
  const [selectedService, setSelectedService] = useState<RealEstateService | null>(null);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#090A0D] py-24 md:py-32 text-[#F5F2EB]"
    >
      <div aria-hidden="true" className="oik-arch-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs md:text-sm font-medium tracking-wide text-[#DFC178]">
              Service Overview · End-to-End Real Estate
            </p>
            <h2 className="font-display text-balance text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.015em]">
              <RevealLine>Six disciplined pillars</RevealLine>
              <RevealLine delay={0.1}>
                <span className="italic font-medium oik-gold-text">built around your asset.</span>
              </RevealLine>
            </h2>
          </div>

          <ArchitecturalReveal delay={0.15} className="max-w-md">
            <p className="text-sm md:text-base leading-relaxed text-[#F5F2EB]/70">
              Every service is handled personally out of our Rumuodara office—from first site walk-through and beacon check to signed deed and long-term property care.
            </p>
          </ArchitecturalReveal>
        </div>

        {/* Asymmetric Bento Service Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          {SERVICES.map((service, idx) => {
            const colSpan =
              service.featuredSpan === 'wide'
                ? 'md:col-span-7'
                : service.featuredSpan === 'narrow'
                ? 'md:col-span-5'
                : 'md:col-span-6';

            const isPhoto = Boolean(service.image);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.72, delay: (idx % 2) * 0.08, ease: LUXURY_EASE }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedService(service)}
                className={`${colSpan} group relative flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#111319] transition-colors duration-300 hover:border-[#C9A44C]/55 cursor-pointer`}
              >
                {isPhoto ? (
                  <div className="relative h-[300px] sm:h-[340px] w-full overflow-hidden">
                    <SafeImage
                      src={service.image!}
                      alt={service.alt || service.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#111319] via-[#111319]/45 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                      <div className="flex items-center gap-2 text-xs text-[#DFC178]">
                        <span className="font-mono">{service.index}</span>
                        <span aria-hidden="true" className="text-white/40">
                          ·
                        </span>
                        <span className="text-[#F5F2EB]/80">{service.subtitle}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#F0D999]">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex h-[220px] items-center justify-center border-b border-white/8 bg-[#0D0F15] p-6 overflow-hidden">
                    {service.visualType === 'blueprint' ? <BlueprintVisual /> : <TitleSealVisual />}
                    <div className="absolute left-6 top-6 flex items-center gap-2 text-xs text-[#DFC178]">
                      <span className="font-mono">{service.index}</span>
                      <span aria-hidden="true" className="text-white/35">
                        ·
                      </span>
                      <span className="text-[#F5F2EB]/75">{service.subtitle}</span>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                  <div>
                    {!isPhoto && (
                      <h3 className="mb-3 font-display text-2xl md:text-3xl font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#F0D999]">
                        {service.title}
                      </h3>
                    )}
                    <p className="text-sm md:text-[15px] leading-relaxed text-[#F5F2EB]/74">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm">
                    <span className="font-mono text-xs text-[#F5F2EB]/55 truncate">
                      {service.timeline}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#DFC178] whitespace-nowrap shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                      <span>View scope</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Animated Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-6"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-white/15 bg-[#111319] text-[#F5F2EB]"
            >
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-[#F5F2EB] transition-colors hover:border-[#C9A44C] hover:text-[#DFC178] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {selectedService.image && (
                <div className="relative h-56 w-full overflow-hidden">
                  <SafeImage
                    src={selectedService.image}
                    alt={selectedService.alt || selectedService.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111319] via-[#111319]/40 to-transparent"
                  />
                </div>
              )}

              <div className="p-6 md:p-9">
                <p className="text-xs font-medium text-[#DFC178]">
                  <span className="font-mono">{selectedService.index}</span>
                  <span aria-hidden="true" className="mx-2 text-white/35">
                    ·
                  </span>
                  <span className="text-[#F5F2EB]/75">{selectedService.subtitle}</span>
                </p>

                <h3
                  id="service-modal-title"
                  className="mt-2 font-display text-3xl md:text-4xl font-semibold text-[#F5F2EB]"
                >
                  {selectedService.title}
                </h3>

                <p className="mt-4 text-sm md:text-base leading-relaxed text-[#F5F2EB]/78">
                  {selectedService.summary}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-medium tracking-wide text-[#F5F2EB]/55 mb-3">
                    Included deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {selectedService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#F5F2EB]/85">
                        <Check className="w-4 h-4 text-[#C9A44C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onSelectServiceInquiry(title);
                    }}
                    className="oik-cta-sheen inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#C9A44C] px-6 py-3 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#DFC178] cursor-pointer"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex min-h-[46px] items-center rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-[#F5F2EB]/80 transition-colors hover:border-white/40 hover:text-[#F5F2EB] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
