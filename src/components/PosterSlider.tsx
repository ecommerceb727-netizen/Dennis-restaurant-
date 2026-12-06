import { useState, useEffect, useRef, TouchEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { POSTERS, PageId } from '../data/restaurantData';
import { PosterArtwork } from './PosterArtwork';
import { PosterLightbox } from './PosterLightbox';

interface PosterSliderProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function PosterSlider({ onNavigate }: PosterSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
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

  const maxIndex = Math.max(0, POSTERS.length - visibleCards);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, maxIndex, lightboxIndex]);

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
      aria-label="Dennis Restaurant Promotional Posters Slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-20 lg:py-24 bg-[#191919] border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
              Promotional Poster Slideshow
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
              Dennis Restaurant Poster Showcase
            </h2>
            <p className="text-base text-[#FFF5E1]/75">
              Slide through our collection of promotional posters—click any poster for a full-screen preview or explore all 10 designs on Page 2.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous promotional poster"
                className="w-11 h-11 rounded-xl bg-[#080808] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next promotional poster"
                className="w-11 h-11 rounded-xl bg-[#080808] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('posters', 'top')}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-[#ffe142] transition-colors whitespace-nowrap"
            >
              <span>View All Posters</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Poster Sliding Track */}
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
            {POSTERS.map((poster, idx) => (
              <div
                key={poster.id}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCards}%` }}
              >
                <div className="group space-y-3">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Preview poster: ${poster.title}`}
                    className="relative w-full aspect-[3/4] rounded-xl overflow-hidden text-left shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] transition-transform duration-300 group-hover:-translate-y-1"
                  >
                    <PosterArtwork poster={poster} mode="card" />
                    <div className="absolute inset-0 bg-[#080808]/0 group-hover:bg-[#080808]/35 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#080808]/95 text-[#FFD600] text-xs font-bold uppercase tracking-wider border border-[#FFD600]/40 shadow-lg">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                        <span>Large Preview</span>
                      </span>
                    </div>
                  </button>

                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-base uppercase text-[#FFF5E1] truncate group-hover:text-[#FFD600] transition-colors">
                      {poster.title}
                    </p>
                    <span className="text-xs text-[#FFD600] font-semibold tabular-nums shrink-0">
                      #{poster.number}
                    </span>
                  </div>
                </div>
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
                key={`poster-dot-${idx}`}
                type="button"
                aria-label={`Go to poster slide ${idx + 1}`}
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

      <PosterLightbox
        posters={POSTERS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
