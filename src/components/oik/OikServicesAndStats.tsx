import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OIK_METRICS, OIK_SERVICES } from '../../data/oikContent';
import type { OikServiceName } from '../../../shared/oikTypes';

interface OikServicesSectionProps {
  onSelectServiceQuote: (service: OikServiceName) => void;
}

export function OikServicesSection({ onSelectServiceQuote }: OikServicesSectionProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      className="bg-[#F6F7F8] text-slate-900 py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-slate-500 tracking-wide mb-3">
              Services overview
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-slate-950 leading-[1.06]"
              style={{
                fontSize: 'clamp(1.875rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Four core disciplines, built by one accountable crew.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Available as standalone packages or full supply-and-install across Port Harcourt and
            Rivers State.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {OIK_SERVICES.map((service) => {
            const failed = imgErrors[service.title];
            return (
              <article
                key={service.title}
                className={`${service.spanClass} group flex flex-col bg-white border border-slate-900/10 rounded-xl overflow-hidden transition-colors duration-200 hover:border-slate-900/25`}
              >
                <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden bg-slate-900">
                  {failed ? (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center text-white/60 text-sm">
                      {service.title}
                    </div>
                  ) : (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [service.title]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                        <span className="font-mono text-sm font-medium text-amber-700 mr-2.5 tabular-nums">
                          {service.number}
                        </span>
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                      {service.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-500">
                      {service.scope.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-3">
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-900/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectServiceQuote(service.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950 hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Request quote for {service.title.toLowerCase()}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function OikNumbersStrip() {
  return (
    <section
      aria-label="Operating schedule and location numbers"
      className="bg-[#0F141A] text-white border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x lg:divide-white/10">
          {OIK_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                  {metric.value}
                </span>
                <span className="font-mono text-xs text-amber-400">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-white/95">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-white/60 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
