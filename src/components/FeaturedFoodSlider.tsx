import { useState, useEffect, useRef, TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { MENU_ITEMS } from '../data/restaurantData';
import { FoodImage } from './FoodImage';

interface FeaturedFoodSliderProps {
  onOpenOrderModal: () => void;
}

export function FeaturedFoodSlider({ onOpenOrderModal }: FeaturedFoodSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };
    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);

  const maxIndex = Math.max(0, MENU_ITEMS.length - visibleCards);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Kenyan Dishes Carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-20 lg:py-24 bg-[#080808] border-b border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
              Featured Kenyan Dishes
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
              Fresh From Our Kitchen
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous dish"
              className="w-11 h-11 rounded-xl bg-[#191919] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next dish"
              className="w-11 h-11 rounded-xl bg-[#191919] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Viewport */}
        <div
          className="overflow-hidden touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translate3d(-${(currentIndex * 100) / visibleCards}%, 0, 0)`,
            }}
          >
            {MENU_ITEMS.map((item) => (
              <div
                key={item.id}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCards}%` }}
              >
                <article className="group h-full rounded-2xl bg-[#191919] border border-white/10 overflow-hidden flex flex-col hover:border-[#FFD600]/60 transition-colors">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#080808]">
                    <FoodImage
                      src={item.image}
                      alt={`${item.name} at Dennis Restaurant`}
                      fallbackTitle={item.name}
                      className={`w-full h-full object-cover ${item.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-transparent opacity-75" />
                    <span className="absolute bottom-3 left-4 font-display text-xs uppercase tracking-widest text-[#FFD600] tabular-nums">
                      {item.number} · {item.subtitle}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#FFF5E1] group-hover:text-[#FFD600] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#FFF5E1]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="font-display text-sm font-bold uppercase text-[#FFD600] tabular-nums">
                        {item.priceLabel}
                      </span>
                      <button
                        type="button"
                        onClick={onOpenOrderModal}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFF5E1] hover:text-[#FFD600] transition-colors"
                      >
                        <span>Order</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={`food-dot-${idx}`}
                type="button"
                aria-label={`Go to dish group ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => setCurrentIndex(idx)}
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
    </section>
  );
}
