import { useEffect } from 'react';
import { Phone, MessageCircle, X, UtensilsCrossed, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/restaurantData';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function OrderModal({ isOpen, onClose, onNavigate }: OrderModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#191919] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FFD600]">
              {BUSINESS_INFO.name} · {BUSINESS_INFO.country}
            </p>
            <h2
              id="order-modal-title"
              className="mt-1 font-display text-3xl uppercase tracking-tight text-[#FFF5E1]"
            >
              Place Your Order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order modal"
            className="w-10 h-10 rounded-lg bg-[#080808] border border-white/10 flex items-center justify-center text-[#FFF5E1]/70 hover:text-[#FFF5E1] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#FFF5E1]/80 leading-relaxed">
          {BUSINESS_INFO.slogan} Enjoy fresh Kenyan plates starting from{' '}
          <span className="text-[#FFD600] font-semibold">{BUSINESS_INFO.startingPrice}</span>. Choose how you would like to order:
        </p>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#080808] border border-white/10 p-3 space-y-1.5">
            <UtensilsCrossed className="w-5 h-5 mx-auto text-[#FFD600]" aria-hidden="true" />
            <p className="text-xs font-semibold text-[#FFF5E1]">Dine In</p>
          </div>
          <div className="rounded-xl bg-[#080808] border border-white/10 p-3 space-y-1.5">
            <ShoppingBag className="w-5 h-5 mx-auto text-[#FFD600]" aria-hidden="true" />
            <p className="text-xs font-semibold text-[#FFF5E1]">Take Away</p>
          </div>
          <div className="rounded-xl bg-[#080808] border border-white/10 p-3 space-y-1.5">
            <Truck className="w-5 h-5 mx-auto text-[#FFD600]" aria-hidden="true" />
            <p className="text-xs font-semibold text-[#FFF5E1]">Home Delivery</p>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href={BUSINESS_INFO.telHref}
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#FFD600] text-[#080808] font-bold hover:bg-[#ffe142] transition-colors"
          >
            <span className="inline-flex items-center gap-3">
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>Call Now</span>
            </span>
            <span className="tabular-nums font-display text-lg tracking-wide">
              {BUSINESS_INFO.phone}
            </span>
          </a>

          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#E51B23] text-[#FFF5E1] font-bold hover:bg-[#f0262e] transition-colors"
          >
            <span className="inline-flex items-center gap-3">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>WhatsApp Order</span>
            </span>
            <span className="tabular-nums font-display text-lg tracking-wide">
              {BUSINESS_INFO.phone}
            </span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('posters', 'contact');
            }}
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#080808] border border-white/15 text-[#FFF5E1] font-medium text-sm hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
          >
            <span>Open Contact & Custom Order Form</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
