import { useState, useEffect, useRef, TouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES } from '../data/restaurantData';
import { FoodImage } from './FoodImage';

interface HeroSliderProps {
  onExploreMenu: () => void;
  onOpenOrderModal: () => void;
}

export function HeroSlider({ onExploreMenu, onOpenOrderModal }: HeroSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Dennis Restaurant featured dishes slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-20 pb-20 overflow-hidden bg-[#080808]"
    >
      {/* Background Sliding & Zooming Photography */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.08 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <FoodImage
            src={activeSlide.image}
            alt={`${activeSlide.dishLabel} at Dennis Restaurant`}
            className={`w-full h-full object-cover ${activeSlide.imagePosition || 'object-center'}`}
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60"
            aria-hidden="true"
          />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Overlay */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
            <span>{BUSINESS_INFO.country}</span>
            <span aria-hidden="true">·</span>
            <span>Dine In · Take Away · Home Delivery</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FFF5E1]/90 tabular-nums">
              0{currentIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <h1 className="font-display font-bold uppercase tracking-tight text-[#FFF5E1] text-5xl sm:text-6xl lg:text-7xl leading-[0.95]">
            Dennis <span className="text-[#FFD600]">Restaurant</span>
          </h1>

          {/* Animated Slide Text */}
          <div className="min-h-[145px] sm:min-h-[130px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-[#FFD600]">
                    {activeSlide.dishLabel}
                  </h2>
                  <span className="text-[#FFF5E1]/40 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-display text-xl sm:text-2xl uppercase tracking-wide text-[#FFF5E1]">
                    {activeSlide.subheadline}
                  </span>
                </div>
                <p className="text-base sm:text-lg font-medium text-[#FFF5E1]/90 max-w-2xl leading-relaxed">
                  {activeSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-sm hover:bg-[#ffe142] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenOrderModal}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#E51B23] text-[#FFF5E1] font-bold uppercase tracking-wider text-sm hover:bg-[#f0262e] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Order Now</span>
            </button>
          </div>

          {/* Key Info Strip */}
          <div className="pt-5 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <p className="font-display text-2xl font-bold text-[#FFD600] tabular-nums">
                {BUSINESS_INFO.startingPrice}
              </p>
              <p className="text-xs text-[#FFF5E1]/70">Starting Prices</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#FFF5E1] tabular-nums">
                {BUSINESS_INFO.secondarySlogan}
              </p>
              <p className="text-xs text-[#FFF5E1]/70">{BUSINESS_INFO.slogan}</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#FFF5E1] tabular-nums">
                {BUSINESS_INFO.phone}
              </p>
              <p className="text-xs text-[#FFF5E1]/70">Direct Order Line</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slider Navigation Controls */}
      <div className="absolute bottom-6 inset-x-0 z-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Pagination Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Select hero slide">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.dishLabel}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] ${
                    isActive
                      ? 'w-8 bg-[#FFD600]'
                      : 'w-2.5 bg-[#FFF5E1]/40 hover:bg-[#FFF5E1]/75'
                  }`}
                />
              );
            })}
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous hero slide"
              className="w-11 h-11 rounded-xl bg-[#191919]/90 backdrop-blur-sm border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next hero slide"
              className="w-11 h-11 rounded-xl bg-[#191919]/90 backdrop-blur-sm border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
