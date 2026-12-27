import { OIK_CONTACT, OPENING_HOURS } from '../../data/oikContent';
import { OikYardMap } from './OikYardMap';

interface OikFooterProps {
  quotaExceeded: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenForms: () => void;
}

export function OikFooter({
  quotaExceeded,
  onNavigateHome,
  onOpenForms,
}: OikFooterProps) {
  return (
    <footer className="bg-[#0A0D10] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Column 1: Company, Address & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-white">
                {OIK_CONTACT.wordmark}
              </p>
              <p className="mt-1 text-xs font-mono text-white/55">
                {OIK_CONTACT.legalName}
              </p>
            </div>

            <div className="space-y-2 text-sm text-white/75 leading-relaxed">
              <p>{OIK_CONTACT.addressLine1}</p>
              <p>{OIK_CONTACT.addressLine2}</p>
              <p className="font-mono text-xs text-amber-400 pt-1">
                Plus Code: {OIK_CONTACT.plusCode}
              </p>
            </div>

            <div>
              <p className="text-xs font-mono text-white/50 mb-1">Phone</p>
              <a
                href={OIK_CONTACT.phoneHref}
                className="font-mono text-lg font-semibold text-white hover:text-amber-400 transition-colors tabular-nums"
              >
                {OIK_CONTACT.phoneDisplay}
              </a>
            </div>

            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
              <button
                type="button"
                onClick={() => onNavigateHome('story')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Story
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('services')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('testimonials')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('faq')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                FAQ
              </button>
              <button
                type="button"
                onClick={onOpenForms}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Forms
              </button>
            </div>
          </div>

          {/* Column 2: Full Opening Hours */}
          <div className="lg:col-span-3">
            <div className="flex items-baseline justify-between gap-2 mb-4">
              <p className="text-xs font-mono text-white/60">Opening hours</p>
              <span className="text-xs font-medium text-amber-400">Open 7 days</span>
            </div>

            <dl className="divide-y divide-white/10 text-xs sm:text-sm">
              {OPENING_HOURS.map((row) => (
                <div key={row.day} className="py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <dt className="font-medium text-white/90">{row.day}</dt>
                    {row.note && (
                      <p className="text-[11px] text-amber-300/90 mt-0.5 leading-snug">
                        {row.note}
                      </p>
                    )}
                  </div>
                  <dd className="font-mono text-[11px] sm:text-xs text-white/70 text-right tabular-nums shrink-0 leading-relaxed">
                    {row.slots.map((slot) => (
                      <div key={slot}>{slot}</div>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 3: Interactive Google Map */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-white/60 mb-4">
              Yard location · Rumuodara, Port Harcourt
            </p>
            <OikYardMap quotaExceeded={quotaExceeded} />
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/45">
          <p>© {new Date().getFullYear()} {OIK_CONTACT.legalName}. All rights reserved.</p>
          <p>Port Harcourt, Rivers State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
