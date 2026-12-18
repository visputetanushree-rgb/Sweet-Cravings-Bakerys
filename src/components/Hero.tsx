import {useEffect, useState} from 'react';
import {ArrowRight, Sparkles} from 'lucide-react';
import {HERO_IMAGE} from '../data/bakeryData';
import {HeroCake3D} from './HeroCake3D';

interface HeroProps {
  onExploreMenu: () => void;
  onDiscoverStory: () => void;
}

export function Hero({onExploreMenu, onDiscoverStory}: HeroProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const y = Math.min(window.scrollY, 600);
        setParallaxY(y * 0.045);
      });
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FDF9F5] via-[#FDF6F3] to-[#F8F0E7] border-b border-[#E8D9CA]"
    >
      {/* Subtle atmospheric bakery background layer with gentle parallax */}
      <div
        aria-hidden="true"
        style={{transform: `translate3d(0, ${(parallaxY * 0.7).toFixed(1)}px, 0)`}}
        className="pointer-events-none absolute inset-0 opacity-[0.07] will-change-transform"
      >
        <img
          src={HERO_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Soft pastel pink & cream lighting glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-[#F8DFE3]/55 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 sm:py-2 animate-fade-up">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#8C4E5B] tracking-wide mb-3 sm:mb-4">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sweet Cravings · Artisan Bakery &amp; Patisserie</span>
              </p>

              <h1 className="font-serif text-[clamp(2.15rem,4.4vw,3.65rem)] leading-[1.08] font-semibold text-[#3B231A] text-balance mb-4 sm:mb-5">
                Freshly Baked Happiness, Every Single Day.
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#6B493D] max-w-md mb-7 sm:mb-8">
                Discover handcrafted cakes, pastries and delicious treats made with love.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-[15px] font-medium text-[#FDF9F5] bg-[#3B231A] hover:bg-[#4A2C21] rounded-xl shadow-[0_10px_24px_-10px_rgba(59,35,26,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A]"
                >
                  Explore Our Menu
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onDiscoverStory}
                  className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm sm:text-[15px] font-medium text-[#3B231A] bg-[#F8DFE3]/90 hover:bg-[#F2C9D0] border border-[#E8C5CC] rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A]"
                >
                  Discover Our Story
                </button>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#E8D9CA] grid grid-cols-3 gap-3 sm:gap-4">
              <div>
                <p className="text-xs sm:text-sm text-[#6B493D]">First Bake</p>
                <p className="font-serif text-base sm:text-lg font-semibold text-[#3B231A] tabular-nums mt-0.5">
                  7:30 AM
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-[#6B493D]">Fermentation</p>
                <p className="font-serif text-base sm:text-lg font-semibold text-[#3B231A] tabular-nums mt-0.5">
                  72 Hours
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-[#6B493D]">Cocoa Origin</p>
                <p className="font-serif text-base sm:text-lg font-semibold text-[#3B231A] tabular-nums mt-0.5">
                  70% Dark
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 3D Hero Cake Stage */}
          <div className="lg:col-span-7">
            <HeroCake3D scrollParallaxY={-parallaxY} />
          </div>
        </div>
      </div>
    </section>
  );
}
