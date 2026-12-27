import { useEffect, useRef, useState } from 'react';
import { BELIEF_STATEMENT, OIK_CONTACT, OIK_MEDIA } from '../../data/oikContent';

export function OikStorySection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="story"
      className="bg-[#F6F7F8] text-slate-900 py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-mono text-slate-500 tracking-wide mb-4">
                Our story · Rumuodara, Port Harcourt
              </p>
              <h2
                className="font-display font-bold tracking-[-0.025em] text-slate-950 leading-[1.08]"
                style={{
                  fontSize: 'clamp(1.875rem, 3.4vw, 3rem)',
                  textWrap: 'balance',
                }}
              >
                One foreman on site. One phone number that answers.
              </h2>

              <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-600 max-w-xl">
                <p>
                  Most construction delays in Port Harcourt start with a handover gap: the team
                  that quotes the job disappears once steel arrives, and nobody owns the finish.
                  OIK Optimum Concept Nig. Ltd. was structured to eliminate that gap completely.
                </p>
                <p>
                  Operating directly out of our yard at Km 5 Ahoada East–West Road, we run our own
                  fabrication crews, cladding teams, and scaffold riggers on extended 22-hour shift
                  windows — Sunday through Saturday. The foreman who walks your plot at dawn is the
                  exact person who signs off on the final gate hinge.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-900/10 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-lg font-bold text-slate-950">Direct line</p>
                <a
                  href={OIK_CONTACT.phoneHref}
                  className="mt-1 inline-block font-mono text-sm text-amber-700 hover:text-amber-600 tabular-nums"
                >
                  {OIK_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-slate-950">Shift window</p>
                <p className="mt-1 text-sm text-slate-600">22 hrs daily · 7 days</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-lg font-bold text-slate-950">Yard marker</p>
                <p className="mt-1 font-mono text-sm text-slate-600">V26P+XG</p>
              </div>
            </div>
          </div>

          {/* Right Documentary Visual Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] rounded-xl overflow-hidden bg-slate-900">
              {imgFailed ? (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center p-8 text-white/70 text-sm">
                  OIK Optimum Concept · Km 5 East–West Rd Site Yard
                </div>
              ) : (
                <img
                  src={OIK_MEDIA.heroFirstLight}
                  alt="OIK Optimum Concept structural crew reviewing beam alignment at sunrise"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              )}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Morning inspection on structural portal columns · Company overview draft — replace with verified project notes before publishing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OikBeliefStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const words = BELIEF_STATEMENT.split(' ');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.22;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Our building belief"
      className="bg-[#0A0D10] text-white py-24 md:py-36"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <p className="text-xs font-mono text-amber-400 tracking-wide mb-8">
          What we stand by
        </p>
        <p
          className="font-display font-semibold tracking-[-0.02em] leading-[1.22]"
          style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.15rem)' }}
        >
          {words.map((word, index) => {
            const threshold = index / words.length;
            const lit = reducedMotion
              ? 1
              : Math.max(0.22, Math.min(1, 0.22 + (progress - threshold * 0.85) * 4.2));
            return (
              <span
                key={`${word}-${index}`}
                className="inline-block mr-[0.26em] transition-opacity duration-150"
                style={{ opacity: lit }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
