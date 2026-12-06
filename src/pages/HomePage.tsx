import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  UtensilsCrossed,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FOOD_IMAGES,
  MENU_ITEMS,
  MenuCategory,
  SERVICES,
  PageId,
} from '../data/restaurantData';
import { FoodImage } from '../components/FoodImage';
import { HeroSlider } from '../components/HeroSlider';
import { FeaturedFoodSlider } from '../components/FeaturedFoodSlider';
import { SpecialOffersSlider } from '../components/SpecialOffersSlider';
import { PosterSlider } from '../components/PosterSlider';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenOrderModal: () => void;
}

const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Staples & Sides',
  'Mains & Stews',
  'Beverages',
];

export function HomePage({ onNavigate, onOpenOrderModal }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');

  const filteredMenu =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="bg-[#080808] text-[#FFF5E1]">
      {/* 1. HOMEPAGE HERO SLIDER (6 Kenyan Food Slides) */}
      <HeroSlider
        onExploreMenu={scrollToMenu}
        onOpenOrderModal={onOpenOrderModal}
      />

      {/* 2. ABOUT DENNIS RESTAURANT */}
      <section id="about" className="py-20 lg:py-24 bg-[#191919] border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Editorial Visual Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 min-h-[360px]">
              <div className="col-span-7 rounded-2xl overflow-hidden border border-white/10">
                <FoodImage
                  src={FOOD_IMAGES.ugaliBeef}
                  alt="Authentic Kenyan Ugali, Sukuma Wiki and Beef Stew"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 grid grid-rows-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  <FoodImage
                    src={FOOD_IMAGES.pilau}
                    alt="Aromatic Kenyan Pilau"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  <FoodImage
                    src={FOOD_IMAGES.freshJuices}
                    alt="Freshly pressed Kenyan tropical juices"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
                  About Dennis Restaurant
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
                  Kenyan Soul. Modern Dining Craft.
                </h2>
              </div>

              <p className="text-base text-[#FFF5E1]/85 leading-relaxed">
                At <strong className="text-[#FFF5E1]">Dennis Restaurant</strong>, every plate celebrates the richness of Kenyan home cooking presented with crisp, contemporary restaurant energy. From slow-simmered beef stew and fragrant spiced pilau to flaky golden chapatis and freshly pressed tropical juices, we cook with honesty and warmth.
              </p>

              <p className="text-base text-[#FFF5E1]/75 leading-relaxed">
                Great meals should bring people together without stretching your budget. That is why we keep our kitchen welcoming and accessible with{' '}
                <span className="text-[#FFD600] font-semibold">
                  {BUSINESS_INFO.startingPriceBanner}
                </span>
                —living by our promise: <em>{BUSINESS_INFO.slogan}</em>
              </p>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-display text-lg uppercase text-[#FFD600]">
                    {BUSINESS_INFO.slogan}
                  </p>
                  <p className="text-sm text-[#FFF5E1]/70 mt-1">
                    Generous, freshly prepared portions cooked to order.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg uppercase text-[#FFF5E1]">
                    {BUSINESS_INFO.secondarySlogan}
                  </p>
                  <p className="text-sm text-[#FFF5E1]/70 mt-1">
                    Warm hospitality for Dine In, Take Away, and Home Delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED FOOD SLIDER (Horizontal Kenyan Dishes Carousel) */}
      <FeaturedFoodSlider onOpenOrderModal={onOpenOrderModal} />

      {/* 4. OUR MENU (EXACT 8 ITEMS) */}
      <section id="menu" className="py-20 lg:py-24 bg-[#191919]/40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
                Our Menu · Freshly Prepared Daily
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
                Authentic Kenyan Plates
              </h2>
              <p className="text-base text-[#FFF5E1]/80">
                <span className="inline-block bg-[#E51B23] text-[#FFF5E1] font-display uppercase tracking-wide px-3 py-1 rounded mr-2 text-sm">
                  {BUSINESS_INFO.startingPriceBanner}
                </span>
                Choose from all eight kitchen favorites available for Dine In, Take Away, or Home Delivery.
              </p>
            </div>

            {/* Interactive Menu Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#191919] border border-white/10 self-start lg:self-auto"
            >
              {MENU_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FFD600] text-[#080808]'
                        : 'text-[#FFF5E1]/75 hover:text-[#FFF5E1]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 8 Food Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMenu.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl bg-[#191919] border border-white/10 overflow-hidden flex flex-col hover:border-[#FFD600]/60 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#080808]">
                  <FoodImage
                    src={item.image}
                    alt={`${item.name} at Dennis Restaurant`}
                    fallbackTitle={item.name}
                    className={`w-full h-full object-cover ${item.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-transparent opacity-70" />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#FFF5E1]/60">
                      <span className="tabular-nums font-medium">{item.number} · {item.subtitle}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#FFF5E1] group-hover:text-[#FFD600] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#FFF5E1]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold uppercase tracking-wide text-[#FFD600] tabular-nums">
                      {item.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={onOpenOrderModal}
                      className="text-xs font-semibold uppercase tracking-wider text-[#FFF5E1] hover:text-[#FFD600] transition-colors whitespace-nowrap"
                    >
                      Order →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR SERVICES */}
      <section className="py-20 lg:py-24 bg-[#191919] border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
              Enjoy Dennis Restaurant Your Way
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon =
                service.id === 'dine-in'
                  ? UtensilsCrossed
                  : service.id === 'take-away'
                  ? ShoppingBag
                  : Truck;

              return (
                <div
                  key={service.id}
                  className="group rounded-2xl bg-[#080808] border border-white/10 overflow-hidden flex flex-col hover:border-[#FFD600]/60 transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <FoodImage
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent" />
                    <div className="absolute bottom-4 left-5 flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#FFD600] text-[#080808] flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#FFD600] tabular-nums">
                          {service.number} · {service.tagline}
                        </p>
                        <h3 className="font-display text-2xl font-bold uppercase text-[#FFF5E1]">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-sm text-[#FFF5E1]/80 leading-relaxed">
                      {service.description}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenOrderModal}
                      className="self-start inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFD600] hover:text-[#FFF5E1] transition-colors"
                    >
                      <span>Book or Order {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SPECIAL OFFERS SLIDER (Promotional Banners Carousel) */}
      <SpecialOffersSlider onOpenOrderModal={onOpenOrderModal} />

      {/* 7. PROMOTIONAL POSTER SLIDER (Interactive Poster Carousel + View All Posters) */}
      <PosterSlider onNavigate={onNavigate} />
    </div>
  );
}
