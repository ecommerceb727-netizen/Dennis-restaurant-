import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageId } from '../data/restaurantData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenOrderModal: () => void;
}

export function Header({ currentPage, onNavigate, onOpenOrderModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageId, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen || currentPage === 'posters'
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#080808]/90 via-[#080808]/55 to-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'top')}
          className="flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded-lg"
          aria-label="Dennis Restaurant Home"
        >
          <BrandLogo size="sm" />
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FFF5E1]/85"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'top')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFD600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded ${
              currentPage === 'home' ? 'text-[#FFD600]' : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'menu')}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFD600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'about')}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFD600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('posters', 'top')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFD600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded ${
              currentPage === 'posters' ? 'text-[#FFD600]' : ''
            }`}
          >
            Posters
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('posters', 'contact')}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFD600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] rounded"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOrderModal}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFD600] text-[#080808] text-xs font-bold uppercase tracking-wider hover:bg-[#ffe142] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF5E1]"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Order Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#191919] border border-white/10 text-[#FFF5E1] hover:text-[#FFD600] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080808] border-t border-white/10 px-4 py-5 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'top')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              currentPage === 'home'
                ? 'bg-[#191919] text-[#FFD600]'
                : 'text-[#FFF5E1] hover:bg-[#191919]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'menu')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-medium text-[#FFF5E1] hover:bg-[#191919] transition-colors"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'about')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-medium text-[#FFF5E1] hover:bg-[#191919] transition-colors"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('posters', 'top')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              currentPage === 'posters'
                ? 'bg-[#191919] text-[#FFD600]'
                : 'text-[#FFF5E1] hover:bg-[#191919]'
            }`}
          >
            Posters
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('posters', 'contact')}
            className="w-full text-left px-4 py-3 rounded-lg text-base font-medium text-[#FFF5E1] hover:bg-[#191919] transition-colors"
          >
            Contact
          </button>
          <div className="pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-sm"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Order Now · 0180476451</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
