import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, PosterData } from '../data/restaurantData';
import { PosterArtwork } from './PosterArtwork';

interface PosterLightboxProps {
  posters: PosterData[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function PosterLightbox({
  posters,
  activeIndex,
  onClose,
  onChangeIndex,
}: PosterLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + posters.length) % posters.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % posters.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, posters.length, onClose, onChangeIndex]);

  if (activeIndex === null || !posters[activeIndex]) return null;

  const poster = posters[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + posters.length) % posters.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % posters.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Poster preview: ${poster.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close poster preview"
          className="fixed top-4 right-4 z-50 w-11 h-11 rounded-xl bg-[#191919] border border-white/15 flex items-center justify-center text-[#FFF5E1] hover:text-[#FFD600] hover:border-[#FFD600] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Poster Canvas */}
        <div className="lg:col-span-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous poster"
            className="hidden sm:inline-flex w-11 h-11 rounded-xl bg-[#191919] border border-white/15 items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="w-full max-w-[480px] aspect-[3/4] rounded-xl overflow-hidden shadow-2xl">
            <PosterArtwork poster={poster} mode="lightbox" />
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next poster"
            className="hidden sm:inline-flex w-11 h-11 rounded-xl bg-[#191919] border border-white/15 items-center justify-center text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Poster Details & Order Actions */}
        <div className="lg:col-span-5 bg-[#191919] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#FFD600] font-semibold uppercase tracking-widest tabular-nums">
              <span>Poster {poster.number} of {String(posters.length).padStart(2, '0')}</span>
              <span aria-hidden="true">·</span>
              <span>{poster.category}</span>
            </div>
            <h2 className="font-display text-3xl uppercase tracking-tight text-[#FFF5E1]">
              {poster.title}
            </h2>
            <p className="text-sm text-[#FFF5E1]/75 leading-relaxed">
              {poster.caption}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#FFF5E1]/60 font-semibold">
              Order Directly From This Feature
            </p>
            <a
              href={BUSINESS_INFO.telHref}
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#FFD600] text-[#080808] font-bold hover:bg-[#ffe142] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </span>
              <span className="tabular-nums font-display text-lg">{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                `Hello Dennis Restaurant! I saw your "${poster.title}" poster and would like to place an order.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#E51B23] text-[#FFF5E1] font-bold hover:bg-[#f0262e] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Order</span>
              </span>
              <span className="tabular-nums font-display text-lg">{BUSINESS_INFO.phone}</span>
            </a>
          </div>

          {/* Mobile Prev/Next */}
          <div className="flex sm:hidden items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handlePrev}
              className="flex-1 py-2.5 rounded-lg bg-[#080808] border border-white/15 text-sm font-medium text-[#FFF5E1] flex items-center justify-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 py-2.5 rounded-lg bg-[#080808] border border-white/15 text-sm font-medium text-[#FFF5E1] flex items-center justify-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
