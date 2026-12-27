import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { OIK_FAQS } from '../../data/oikContent';

export function OikFaqSection() {
  const [openId, setOpenId] = useState<string>(OIK_FAQS[0].id);

  return (
    <section
      id="faq"
      className="bg-[#F6F7F8] text-slate-900 py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-slate-500 tracking-wide mb-3">
              Common questions
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-slate-950 leading-[1.08]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Straight answers before you call.
            </h2>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed max-w-xs">
              Hours, yard access along East–West Road, inspections, and supply options across Rivers
              State.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-900/12 border-y border-slate-900/12">
            {OIK_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 rounded-sm"
                  >
                    <span className="font-display text-lg font-semibold text-slate-950 group-hover:text-amber-700 transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-slate-500 group-hover:text-slate-950 transition-colors">
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
