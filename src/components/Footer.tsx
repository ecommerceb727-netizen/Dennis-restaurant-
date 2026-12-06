import { Phone, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO, PageId } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#080808] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="md" />
            <p className="font-display text-xl uppercase tracking-wide text-[#FFD600]">
              {BUSINESS_INFO.slogan}
            </p>
            <p className="text-sm text-[#FFF5E1]/70 max-w-sm leading-relaxed">
              {BUSINESS_INFO.secondarySlogan}. Authentic Kenyan meals prepared fresh daily with affordable prices starting from {BUSINESS_INFO.startingPrice}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm uppercase tracking-widest text-[#FFF5E1]/50">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'top')}
                  className="text-[#FFF5E1]/85 hover:text-[#FFD600] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'menu')}
                  className="text-[#FFF5E1]/85 hover:text-[#FFD600] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('posters', 'top')}
                  className="text-[#FFF5E1]/85 hover:text-[#FFD600] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Poster Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('posters', 'contact')}
                  className="text-[#FFF5E1]/85 hover:text-[#FFD600] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Order Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm uppercase tracking-widest text-[#FFF5E1]/50">
              Order & Inquiries
            </h3>
            <p className="text-sm text-[#FFF5E1]/75">
              Dine In · Take Away · Home Delivery · Kenya
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#191919] border border-white/15 text-sm font-semibold text-[#FFF5E1] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FFD600]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-sm font-semibold text-[#FFF5E1] hover:bg-[#25D366] hover:text-[#080808] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF5E1]/50">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>{BUSINESS_INFO.country} · {BUSINESS_INFO.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
