import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const exitTimerRef = useRef<number | null>(null);

  const triggerContinue = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onContinue();
    }, 420);
  }, [isExiting, onContinue]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        triggerContinue();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [triggerContinue]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-normY * 6).toFixed(2)),
      ry: Number((normX * 8).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to YOUR iPHONE CHOICE"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`fixed inset-0 z-50 bg-white text-zinc-950 flex flex-col justify-between overflow-y-auto ${
        isExiting ? 'yic-stage-exit' : ''
      }`}
    >
      {/* Subtle architectural radial silver studio wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_30%_48%,_rgba(228,228,231,0.78)_0%,_rgba(244,244,245,0.45)_34%,_rgba(255,255,255,1)_72%)]"
      />

      {/* Top Bar */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-5 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-tight text-zinc-950 whitespace-nowrap yic-text-rise">
          YOUR iPHONE CHOICE
        </span>
        <button
          type="button"
          onClick={triggerContinue}
          className="text-sm font-medium text-zinc-500 hover:text-zinc-950 transition-colors px-3 py-2 cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded-lg"
        >
          Skip intro
        </button>
      </div>

      {/* Main Centered Showcase */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Emerging 3D-Perspective Real Flagship iPhone */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative flex items-center justify-center w-[280px] sm:w-[340px] lg:w-[380px] h-[360px] sm:h-[430px] lg:h-[470px]">
            {/* Ambient Silver Studio Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[260px] sm:w-[320px] h-[260px] sm:h-[320px] rounded-full bg-[radial-gradient(circle,_rgba(161,161,170,0.28)_0%,_rgba(228,228,231,0.12)_55%,_transparent_75%)] yic-halo-breathe"
            />

            {/* Precision Silver Architectural Orbit Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[270px] sm:w-[330px] h-[270px] sm:h-[330px] rounded-full border border-zinc-200/80 yic-orbit-spin"
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-zinc-400" />
            </div>

            {/* Interactive Pointer Tilt + Entrance Emergence Wrapper */}
            <div
              className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="relative w-[240px] sm:w-[290px] lg:w-[320px] h-[320px] sm:h-[390px] lg:h-[420px] flex items-center justify-center yic-iphone-emerge">
                {/* Soft Studio Floor Shadow */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 left-1/2 w-48 sm:w-56 h-7 rounded-full bg-zinc-950/20 blur-xl yic-shadow-breathe"
                />

                {!imageError ? (
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-3xl">
                    <img
                      src="/images/iphones/iphone-18-pro-max/color-silver.jpg"
                      alt="Apple iPhone 18 Pro Max in Silver Titanium"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-contain mix-blend-multiply select-none"
                    />
                    {/* Dynamic Specular Studio Light Sweep */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent yic-sheen-sweep"
                    />
                  </div>
                ) : (
                  <div className="w-[220px] h-[400px] rounded-[44px] p-[4px] bg-gradient-to-br from-zinc-200 via-zinc-500 to-zinc-800 shadow-[0_32px_64px_-20px_rgba(9,9,11,0.35)]">
                    <div className="w-full h-full rounded-[40px] bg-zinc-950 p-5 flex flex-col justify-between text-white">
                      <div className="mx-auto w-20 h-5 rounded-full bg-black border border-zinc-800" />
                      <div className="text-center space-y-1">
                        <p className="text-xs font-mono text-zinc-400">Apple Hardware</p>
                        <p className="text-lg font-semibold">iPhone</p>
                      </div>
                      <div className="mx-auto w-24 h-1 rounded-full bg-white/40" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Welcome Headline, Animated Tagline Sequence, Continue Action */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-6">
          <p
            className="text-xs font-mono tracking-[0.18em] text-zinc-500 uppercase yic-text-rise"
            style={{ animationDelay: '120ms' }}
          >
            Exclusive Apple iPhone Boutique
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 leading-[1.06] [text-wrap:balance] yic-text-rise"
            style={{ animationDelay: '240ms' }}
          >
            WELCOME TO YOUR iPHONE CHOICE.
          </h1>

          {/* Staggered Kinetic Tagline */}
          <p className="text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 gap-y-1">
            <span
              className="text-zinc-600 font-medium yic-text-rise"
              style={{ animationDelay: '460ms' }}
            >
              Find Your Perfect iPhone.
            </span>
            <span
              className="text-zinc-950 font-semibold yic-text-rise"
              style={{ animationDelay: '720ms' }}
            >
              Choose.
            </span>
            <span
              className="text-zinc-950 font-semibold yic-text-rise"
              style={{ animationDelay: '900ms' }}
            >
              Order.
            </span>
            <span
              className="text-zinc-950 font-semibold yic-text-rise"
              style={{ animationDelay: '1080ms' }}
            >
              Enjoy.
            </span>
          </p>

          <div
            className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 yic-text-rise"
            style={{ animationDelay: '860ms' }}
          >
            <button
              type="button"
              onClick={triggerContinue}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-zinc-950 text-white px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide hover:bg-zinc-800 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap min-h-[48px] shadow-[0_14px_30px_-10px_rgba(9,9,11,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
            >
              <span>CONTINUE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div
            className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-zinc-500 yic-text-rise"
            style={{ animationDelay: '1040ms' }}
          >
            <span>iPhone XR to iPhone 18 Pro Max</span>
            <span aria-hidden="true">·</span>
            <span>Worldwide Currency Pricing</span>
            <span aria-hidden="true">·</span>
            <span>Guest Checkout</span>
          </div>
        </div>
      </div>

      {/* Footer spacing */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-4 text-center lg:text-left text-xs text-zinc-400">
        YOUR iPHONE CHOICE
      </div>
    </div>
  );
};
