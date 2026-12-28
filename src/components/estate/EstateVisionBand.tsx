import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ENUGU_PROPERTY_IMAGES, OIK_CONTACT } from '../../data/realEstateData';
import {
  ArchitecturalReveal,
  CounterNumber,
  LUXURY_EASE,
  RevealLine,
  SafeImage,
} from './EstateMotionPrimitives';

interface EstateVisionBandProps {
  onBookViewing: () => void;
}

const HIGHLIGHTS = [
  {
    value: 7,
    suffix: ' days',
    label: 'Weekly operations',
    detail: 'Sunday through Saturday, including weekend viewings',
  },
  {
    value: 22,
    suffix: ' hrs',
    label: 'Daily advisory window',
    detail: '12–6 am and 8 am–12 am WAT consultation access',
  },
  {
    value: 6,
    suffix: ' pillars',
    label: 'Integrated services',
    detail: 'Sales, land, leasing, advisory, care, and verification',
  },
  {
    value: 500001,
    suffix: '',
    label: 'Rumuodara postal hub',
    detail: 'Km 5 Ahoada East – West Rd, Port Harcourt',
    isCode: true,
  },
];

export function EstateVisionBand({ onBookViewing }: EstateVisionBandProps) {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-[#F6F4EE] py-24 md:py-32 text-[#111319]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="mb-4 text-xs md:text-sm font-semibold tracking-wide text-[#9E7C2F]">
                About {OIK_CONTACT.wordmark} · Port Harcourt, Rivers State
              </p>
              <h2 className="font-display text-balance text-[clamp(2.25rem,4.2vw,4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0D0F14]">
                <RevealLine>Real estate defined by</RevealLine>
                <RevealLine delay={0.1}>
                  <span className="italic font-medium text-[#8C6B23]">clarity, taste, and speed.</span>
                </RevealLine>
              </h2>

              <ArchitecturalReveal delay={0.18} className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-[#2C303A]">
                <p>
                  Acquiring land, a family home, or a commercial address in Port Harcourt demands more than glossy listings. It requires direct corridor knowledge, unhurried due diligence, and advisors who answer when you call.
                </p>
                <p>
                  From our hub on Km 5 Ahoada East – West Rd in Rumuodara, OIK Optimum Concept Nig. Ltd. pairs contemporary architectural standards with disciplined document verification so every square metre holds lasting value.
                </p>
              </ArchitecturalReveal>
            </div>

            <ArchitecturalReveal delay={0.28} className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onBookViewing}
                className="oik-cta-sheen inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0D0F14] px-6 py-3 text-sm font-semibold text-[#F6F4EE] transition-colors hover:bg-[#1E222D] cursor-pointer"
              >
                <span>Speak With an Advisor</span>
                <ArrowUpRight className="w-4 h-4 text-[#DFC178]" />
              </button>

              <span className="font-mono text-xs text-[#4C5260]">
                Plus Code: {OIK_CONTACT.plusCode}
              </span>
            </ArchitecturalReveal>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="lg:col-span-5 relative min-h-[360px] lg:min-h-full overflow-hidden rounded-lg bg-[#0D0F14]"
          >
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="h-full w-full"
            >
              <SafeImage
                src={ENUGU_PROPERTY_IMAGES.fourBedroomDetached}
                alt="White contemporary duplex with dark exterior trim, a gated forecourt, and rooftop water tanks."
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-[#F6F4EE]">
              <p className="font-mono text-xs text-[#DFC178]">Rumuodara · Port Harcourt</p>
              <p className="mt-1 font-display text-2xl font-medium">
                Private viewings tailored to your calendar.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column animated metrics strip */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-black/12 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <ArchitecturalReveal key={item.label} delay={idx * 0.08}>
              <p className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-[#0D0F14]">
                {item.isCode ? (
                  <span className="font-mono text-3xl md:text-4xl font-medium tracking-tight">
                    {item.value}
                  </span>
                ) : (
                  <CounterNumber target={item.value} suffix={item.suffix} />
                )}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#111319]">{item.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4E5462]">{item.detail}</p>
            </ArchitecturalReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
