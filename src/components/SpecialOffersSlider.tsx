import { useState, useEffect, useRef, TouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, PROMOTIONS } from '../data/restaurantData';
import { FoodImage } from './FoodImage';

interface SpecialOffersSliderProps {
  onOpenOrderModal: () => void;
}

export function SpecialOffersSlider({ onOpenOrderModal }: SpecialOffersSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [promoIndex, setPromoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % PROMOTIONS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const handlePrev = () => {
    setPromoIndex((prev) => (prev - 1 + PROMOTIONS.length) % PROMOTIONS.length);
  };

  const handleNext = () => {
    setPromoIndex((prev) => (prev + 1) % PROMOTIONS.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const activePromo = PROMOTIONS[promoIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Special Offers Carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-20 lg:py-24 bg-[#080808]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
              Special Offers Carousel
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
              Promotional Banners &amp; Deals
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous special offer"
              className="w-11 h-11 rounded-xl bg-[#191919] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next special offer"
              className="w-11 h-11 rounded-xl bg-[#191919] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated Promotional Banner */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="rounded-2xl overflow-hidden bg-[#191919] border border-white/15 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px]"
        >
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePromo.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                  <span
                    className={
                      activePromo.accentColor === 'red' ? 'text-[#E51B23]' : 'text-[#FFD600]'
                    }
                  >
                    {activePromo.kicker}
                  </span>
                  <span className="text-[#FFF5E1]/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#FFF5E1]/70 tabular-nums">
                    0{promoIndex + 1} / 0{PROMOTIONS.length}
                  </span>
                </div>

                <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95] text-[#FFF5E1]">
                  {activePromo.headline}
                </h3>
                <p className="font-display text-xl uppercase tracking-wide text-[#FFD600]">
                  {activePromo.subheadline}
                </p>
                <p className="text-base text-[#FFF5E1]/80 leading-relaxed max-w-lg">
                  {activePromo.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="font-display text-sm uppercase tracking-wider text-[#FFF5E1] bg-[#080808] px-4 py-2 rounded-lg border border-white/10">
                {activePromo.highlight}
              </span>
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-xs hover:bg-[#ffe142] transition-colors"
              >
                <span>Order Now · {BUSINESS_INFO.phone}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] overflow-hidden bg-[#080808]">
            <AnimatePresence mode="sync">
              <motion.div
                key={activePromo.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <FoodImage
                  src={activePromo.image}
                  alt={activePromo.headline}
                  className="w-full h-full object-cover"
                />
                <div
                  className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#191919] to-transparent"
                  aria-hidden="true"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Selector Cards + Dot Indicators */}
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {PROMOTIONS.map((promo, idx) => {
              const isActive = idx === promoIndex;
              return (
                <button
                  key={promo.id}
                  type="button"
                  onClick={() => setPromoIndex(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-150 ${
                    isActive
                      ? 'bg-[#FFD600] text-[#080808] border-[#FFD600]'
                      : 'bg-[#191919] text-[#FFF5E1] border-white/10 hover:border-[#FFD600]/50'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider tabular-nums ${
                      isActive ? 'text-[#080808]/70' : 'text-[#FFD600]'
                    }`}
                  >
                    0{idx + 1}
                  </p>
                  <p className="font-display text-sm font-bold uppercase leading-tight mt-1">
                    {promo.headline}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2">
            {PROMOTIONS.map((promo, idx) => {
              const isActive = idx === promoIndex;
              return (
                <button
                  key={`offer-dot-${promo.id}`}
                  type="button"
                  aria-label={`Show offer ${idx + 1}: ${promo.headline}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setPromoIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#FFD600]'
                      : 'w-2.5 bg-[#FFF5E1]/30 hover:bg-[#FFF5E1]/65'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
