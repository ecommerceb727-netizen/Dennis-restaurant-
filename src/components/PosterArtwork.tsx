import { Phone, UtensilsCrossed, ShoppingBag, Truck } from 'lucide-react';
import { BUSINESS_INFO, MENU_ITEMS, PosterData } from '../data/restaurantData';
import { BrandLogo } from './BrandLogo';
import { FoodImage } from './FoodImage';

interface PosterArtworkProps {
  poster: PosterData;
  mode?: 'card' | 'lightbox';
}

export function PosterArtwork({ poster, mode = 'card' }: PosterArtworkProps) {
  const isLarge = mode === 'lightbox';

  const pad = isLarge ? 'p-6 sm:p-8' : 'p-4 sm:p-5';
  const hMain = isLarge ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-[26px]';
  const hSub = isLarge ? 'text-sm sm:text-base' : 'text-[11px] sm:text-xs';
  const eyebrowText = isLarge ? 'text-xs' : 'text-[10px]';
  const footerText = isLarge ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-[11px]';

  // 1. Original Main Promotional Poster
  if (poster.variant === 'main-original') {
    return (
      <div className="relative w-full h-full bg-[#080808] text-[#FFF5E1] flex flex-col justify-between overflow-hidden border-2 border-[#FFD600]/80">
        {/* Top Golden Banner */}
        <div className="bg-[#FFD600] text-[#080808] px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BrandLogo size="sm" showWordmark={false} />
            <div className="min-w-0">
              <p className={`font-display font-bold uppercase leading-none tracking-tight ${isLarge ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}>
                Dennis Restaurant
              </p>
              <p className={`font-semibold uppercase tracking-wider text-[#E51B23] ${isLarge ? 'text-xs' : 'text-[9px]'}`}>
                Good Food... Good Mood!
              </p>
            </div>
          </div>
          <span className={`font-display font-bold uppercase bg-[#E51B23] text-[#FFF5E1] px-2.5 py-1 rounded ${isLarge ? 'text-xs sm:text-sm' : 'text-[9px] sm:text-[10px]'} whitespace-nowrap shrink-0`}>
            Eat Well, Live Happy
          </span>
        </div>

        {/* Hero Visual */}
        <div className="relative h-[34%] w-full overflow-hidden">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent" />
          <div className="absolute bottom-2 inset-x-4 flex items-end justify-between gap-2">
            <span className={`font-display uppercase tracking-wider text-[#FFD600] font-bold ${isLarge ? 'text-lg' : 'text-xs'}`}>
              Our Authentic Kenyan Menu
            </span>
            <span className={`bg-[#E51B23] text-[#FFF5E1] font-display font-bold uppercase px-2.5 py-0.5 rounded tabular-nums ${isLarge ? 'text-sm' : 'text-[10px]'}`}>
              From {BUSINESS_INFO.startingPrice}
            </span>
          </div>
        </div>

        {/* 8-Item Menu Grid */}
        <div className={`flex-1 ${isLarge ? 'px-6 py-4' : 'px-4 py-2.5'} flex flex-col justify-between bg-[#111111]`}>
          <div className={`grid grid-cols-2 ${isLarge ? 'gap-x-6 gap-y-2' : 'gap-x-3 gap-y-1'}`}>
            {MENU_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-white/10 pb-1"
              >
                <span className={`font-display uppercase tracking-wide text-[#FFF5E1] truncate ${isLarge ? 'text-sm sm:text-base' : 'text-[11px]'}`}>
                  {item.number}. {item.name}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFD600] shrink-0" aria-hidden="true" />
              </div>
            ))}
          </div>

          {/* Services Strip */}
          <div className={`mt-2 py-2 px-3 rounded-lg bg-[#191919] border border-[#FFD600]/30 flex items-center justify-around text-center ${isLarge ? 'text-xs sm:text-sm' : 'text-[10px]'}`}>
            <span className="font-semibold text-[#FFF5E1]">Dine In</span>
            <span className="text-[#FFD600]" aria-hidden="true">·</span>
            <span className="font-semibold text-[#FFF5E1]">Take Away</span>
            <span className="text-[#FFD600]" aria-hidden="true">·</span>
            <span className="font-semibold text-[#FFF5E1]">Home Delivery</span>
          </div>
        </div>

        {/* Bottom Call / WhatsApp Strip */}
        <div className="bg-[#E51B23] text-[#FFF5E1] px-4 py-2.5 flex items-center justify-between gap-2">
          <span className={`font-semibold uppercase tracking-wide ${isLarge ? 'text-xs sm:text-sm' : 'text-[10px]'}`}>
            Affordable Prices Starting From KSh 100/-
          </span>
          <span className={`inline-flex items-center gap-1.5 font-display font-bold tracking-wider tabular-nums text-[#FFD600] ${isLarge ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'}`}>
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            {BUSINESS_INFO.phone}
          </span>
        </div>
      </div>
    );
  }

  // 2. Delicious Chicken Meals (Red & Black Smokehouse Billboard)
  if (poster.variant === 'chicken-billboard') {
    return (
      <div className="relative w-full h-full bg-[#E51B23] text-[#FFF5E1] flex flex-col justify-between overflow-hidden">
        <div className={`${pad} bg-[#080808] pb-6 relative z-10`}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className={`font-semibold uppercase tracking-[0.2em] text-[#FFD600] ${eyebrowText}`}>
              {poster.eyebrow}
            </span>
            <BrandLogo size="sm" showWordmark={false} />
          </div>
          <h3 className={`font-display font-bold uppercase leading-[0.95] tracking-tight text-[#FFF5E1] ${hMain}`}>
            Delicious <span className="text-[#FFD600]">Chicken</span> Meals
          </h3>
          <p className={`mt-2 text-[#FFF5E1]/80 ${hSub}`}>{poster.subline}</p>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
          <div className={`absolute bottom-3 inset-x-4 flex items-center justify-between gap-2 ${footerText}`}>
            <span className="font-display font-bold uppercase tracking-wide text-[#FFD600]">
              Dennis Restaurant
            </span>
            <span className="bg-[#FFD600] text-[#080808] font-display font-bold px-2.5 py-0.5 rounded tabular-nums">
              Call {BUSINESS_INFO.phone}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 3. Kenyan Pilau Special (Warm Cream Luxury Editorial Frame)
  if (poster.variant === 'pilau-editorial') {
    return (
      <div className={`relative w-full h-full bg-[#FFF5E1] text-[#080808] flex flex-col justify-between overflow-hidden ${pad}`}>
        <div className="flex items-center justify-between border-b border-[#080808]/20 pb-2.5">
          <span className={`font-display font-bold uppercase tracking-wider text-[#E51B23] ${eyebrowText}`}>
            Dennis Restaurant
          </span>
          <span className={`font-semibold uppercase tracking-widest text-[#080808]/70 ${eyebrowText}`}>
            {poster.eyebrow}
          </span>
        </div>

        <div className="my-3 text-center">
          <h3 className={`font-display font-bold uppercase leading-none tracking-tight text-[#080808] ${hMain}`}>
            Kenyan Pilau <span className="text-[#E51B23]">Special</span>
          </h3>
          <p className={`mt-1.5 text-[#080808]/75 font-medium ${hSub}`}>{poster.subline}</p>
        </div>

        <div className="relative flex-1 rounded-t-full overflow-hidden border-2 border-[#080808]">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 right-2 bg-[#080808] text-[#FFD600] font-display font-bold uppercase px-2.5 py-1 rounded text-xs tabular-nums">
            From {BUSINESS_INFO.startingPrice}
          </div>
        </div>

        <div className={`pt-2.5 mt-2.5 border-t border-[#080808]/20 flex items-center justify-between font-display uppercase tracking-wide ${footerText}`}>
          <span className="font-bold text-[#080808]">{BUSINESS_INFO.slogan}</span>
          <span className="font-bold text-[#E51B23] tabular-nums">{BUSINESS_INFO.phone}</span>
        </div>
      </div>
    );
  }

  // 4. Rice & Beans (Charcoal & Cream Diner Flyer)
  if (poster.variant === 'rice-beans-retro') {
    return (
      <div className={`relative w-full h-full bg-[#191919] text-[#FFF5E1] flex flex-col justify-between overflow-hidden ${pad} border-4 border-[#FFF5E1]/90`}>
        <div className="text-center space-y-1">
          <p className={`uppercase tracking-[0.22em] text-[#FFD600] font-semibold ${eyebrowText}`}>
            {BUSINESS_INFO.name} · {poster.eyebrow}
          </p>
          <h3 className={`font-display font-bold uppercase leading-none text-[#FFF5E1] ${hMain}`}>
            Rice <span className="text-[#FFD600]">&amp;</span> Beans
          </h3>
        </div>

        <div className="relative my-3 flex-1 rounded-xl overflow-hidden border border-[#FFD600]/40">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover object-[70%_55%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-transparent p-3">
            <p className={`text-[#FFF5E1] font-medium ${hSub}`}>{poster.subline}</p>
          </div>
        </div>

        <div className={`bg-[#FFD600] text-[#080808] rounded-lg px-3 py-2 flex items-center justify-between font-display font-bold uppercase ${footerText}`}>
          <span>Starting From {BUSINESS_INFO.startingPrice}</span>
          <span className="tabular-nums">Tel: {BUSINESS_INFO.phone}</span>
        </div>
      </div>
    );
  }

  // 5. Fresh Chapati (Golden Sunburst Poster)
  if (poster.variant === 'chapati-golden') {
    return (
      <div className="relative w-full h-full bg-[#FFD600] text-[#080808] flex flex-col justify-between overflow-hidden">
        <div className={`${pad} pb-3`}>
          <div className="flex items-center justify-between">
            <span className={`font-display font-bold uppercase tracking-widest bg-[#080808] text-[#FFD600] px-2 py-0.5 rounded ${eyebrowText}`}>
              {poster.eyebrow}
            </span>
            <span className={`font-display font-bold uppercase text-[#E51B23] ${eyebrowText}`}>
              Dennis Restaurant
            </span>
          </div>
          <h3 className={`mt-2.5 font-display font-bold uppercase leading-[0.95] ${hMain}`}>
            Fresh Golden Chapati
          </h3>
          <p className={`mt-1 font-semibold text-[#080808]/80 ${hSub}`}>{poster.subline}</p>
        </div>

        <div className="relative flex-1 mx-4 rounded-xl overflow-hidden border-2 border-[#080808]">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover object-[18%_72%]"
          />
          <div className="absolute top-2.5 right-2.5 bg-[#E51B23] text-[#FFF5E1] font-display font-bold uppercase px-2.5 py-1 rounded text-xs">
            {poster.badgeText}
          </div>
        </div>

        <div className={`${pad} pt-3 flex items-center justify-between bg-[#080808] text-[#FFF5E1] mt-3 ${footerText}`}>
          <span className="font-medium text-[#FFD600]">{BUSINESS_INFO.secondarySlogan}</span>
          <span className="font-display font-bold tracking-wider tabular-nums">
            {BUSINESS_INFO.phone}
          </span>
        </div>
      </div>
    );
  }

  // 6. Ugali & Sukuma (Kenyan Heritage Black/Red/Cream Geometric Poster)
  if (poster.variant === 'ugali-heritage') {
    return (
      <div className="relative w-full h-full bg-[#080808] text-[#FFF5E1] flex flex-col justify-between overflow-hidden">
        {/* Top Accent Stripes */}
        <div className="h-2.5 w-full grid grid-cols-3">
          <div className="bg-[#080808]" />
          <div className="bg-[#E51B23]" />
          <div className="bg-[#FFD600]" />
        </div>

        <div className="relative flex-1 overflow-hidden">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover object-[28%_52%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent" />
          <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
            <span className={`bg-[#080808]/85 backdrop-blur-sm text-[#FFD600] font-display font-bold uppercase px-2.5 py-1 rounded border border-[#FFD600]/40 ${eyebrowText}`}>
              Dennis Restaurant
            </span>
            <span className={`bg-[#E51B23] text-[#FFF5E1] font-display font-bold uppercase px-2.5 py-1 rounded ${eyebrowText}`}>
              {poster.badgeText}
            </span>
          </div>
        </div>

        <div className={`${pad} pt-2 bg-[#080808] space-y-2`}>
          <p className={`uppercase tracking-[0.2em] text-[#FFD600] font-semibold ${eyebrowText}`}>
            {poster.eyebrow}
          </p>
          <h3 className={`font-display font-bold uppercase leading-none ${hMain}`}>
            Ugali <span className="text-[#E51B23]">&amp;</span> Sukuma
          </h3>
          <p className={`text-[#FFF5E1]/75 ${hSub}`}>{poster.subline}</p>
          <div className={`pt-2 border-t border-white/15 flex items-center justify-between ${footerText}`}>
            <span className="text-[#FFF5E1]/70">{BUSINESS_INFO.slogan}</span>
            <span className="font-display font-bold text-[#FFD600] tabular-nums">
              Order: {BUSINESS_INFO.phone}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 7. Delicious Beef Stew (Rich Crimson Steakhouse Poster)
  if (poster.variant === 'beef-crimson') {
    return (
      <div className="relative w-full h-full bg-[#191919] text-[#FFF5E1] flex flex-col justify-between overflow-hidden border border-[#E51B23]/60">
        <div className="relative h-[56%] overflow-hidden">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover object-[78%_65%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-[#080808]/50" />
          <div className="absolute top-3 left-4">
            <BrandLogo size="sm" />
          </div>
        </div>

        <div className={`${pad} flex-1 flex flex-col justify-between bg-gradient-to-b from-[#191919] to-[#080808]`}>
          <div>
            <p className={`uppercase tracking-[0.2em] text-[#E51B23] font-bold ${eyebrowText}`}>
              {poster.eyebrow}
            </p>
            <h3 className={`mt-1 font-display font-bold uppercase leading-none text-[#FFF5E1] ${hMain}`}>
              Delicious <span className="text-[#FFD600]">Beef Stew</span>
            </h3>
            <p className={`mt-2 text-[#FFF5E1]/80 ${hSub}`}>{poster.subline}</p>
          </div>

          <div className={`mt-3 pt-2.5 border-t border-[#E51B23]/40 flex items-center justify-between ${footerText}`}>
            <span className="font-semibold text-[#FFD600]">Dine In · Take Away · Delivery</span>
            <span className="bg-[#E51B23] text-[#FFF5E1] font-display font-bold px-2.5 py-1 rounded tabular-nums">
              {BUSINESS_INFO.phone}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 8. Fresh Juices & Soft Drinks (Chilled Bar Vertical Split)
  if (poster.variant === 'juices-neon-bar') {
    return (
      <div className="relative w-full h-full bg-[#080808] text-[#FFF5E1] flex flex-col justify-between overflow-hidden">
        <div className="relative flex-1 overflow-hidden">
          <FoodImage
            src={poster.image}
            alt={poster.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-[#080808]/70" />

          <div className="absolute top-3 inset-x-4 flex items-center justify-between">
            <span className={`font-display font-bold uppercase tracking-wider text-[#FFD600] ${eyebrowText}`}>
              Dennis Restaurant Bar
            </span>
            <span className={`bg-[#FFD600] text-[#080808] font-display font-bold uppercase px-2 py-0.5 rounded ${eyebrowText}`}>
              {poster.badgeText}
            </span>
          </div>

          <div className={`absolute bottom-0 inset-x-0 ${pad}`}>
            <p className={`uppercase tracking-[0.2em] text-[#FFD600] font-semibold ${eyebrowText}`}>
              {poster.eyebrow}
            </p>
            <h3 className={`mt-1 font-display font-bold uppercase leading-[0.95] text-[#FFF5E1] ${hMain}`}>
              Fresh Juices &amp; Soft Drinks
            </h3>
            <p className={`mt-1.5 text-[#FFF5E1]/85 ${hSub}`}>{poster.subline}</p>
          </div>
        </div>

        <div className={`px-4 py-2.5 bg-[#FFD600] text-[#080808] flex items-center justify-between font-display font-bold uppercase ${footerText}`}>
          <span>{BUSINESS_INFO.slogan}</span>
          <span className="tabular-nums">WhatsApp {BUSINESS_INFO.phone}</span>
        </div>
      </div>
    );
  }

  // 9. Affordable Meals Starting at KSh 100 (Bold Value Retail Flyer)
  if (poster.variant === 'value-hundred') {
    return (
      <div className="relative w-full h-full bg-[#FFD600] text-[#080808] flex flex-col justify-between overflow-hidden">
        <div className="bg-[#E51B23] text-[#FFF5E1] px-4 py-2.5 flex items-center justify-between">
          <span className={`font-display font-bold uppercase tracking-wider ${eyebrowText}`}>
            Dennis Restaurant · Kenya
          </span>
          <span className={`font-semibold uppercase tracking-wide text-[#FFD600] ${eyebrowText}`}>
            {poster.eyebrow}
          </span>
        </div>

        <div className={`${pad} py-3 text-center`}>
          <p className={`font-display uppercase tracking-widest text-[#080808]/80 font-bold ${hSub}`}>
            Affordable Meals Starting At
          </p>
          <p className={`font-display font-bold uppercase leading-none tracking-tight text-[#080808] tabular-nums ${isLarge ? 'text-6xl sm:text-7xl' : 'text-4xl sm:text-5xl'}`}>
            KSh 100/-
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 px-4 flex-1 min-h-0">
          <div className="rounded-lg overflow-hidden border-2 border-[#080808]">
            <FoodImage
              src={poster.image}
              alt="Kenyan Pilau"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-lg overflow-hidden border-2 border-[#080808]">
            <FoodImage
              src={poster.secondaryImage || poster.image}
              alt="Chicken Meals"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className={`mt-3 bg-[#080808] text-[#FFF5E1] px-4 py-3 flex items-center justify-between ${footerText}`}>
          <div>
            <p className="font-display font-bold uppercase text-[#FFD600]">
              {BUSINESS_INFO.secondarySlogan}
            </p>
            <p className="text-[#FFF5E1]/70 text-[10px]">Dine In · Take Away · Home Delivery</p>
          </div>
          <span className="bg-[#FFD600] text-[#080808] font-display font-bold px-3 py-1 rounded tabular-nums">
            {BUSINESS_INFO.phone}
          </span>
        </div>
      </div>
    );
  }

  // 10. Dine In, Take Away & Home Delivery (Triple Service Poster)
  return (
    <div className="relative w-full h-full bg-[#080808] text-[#FFF5E1] flex flex-col justify-between overflow-hidden border border-white/15">
      <div className="relative h-[44%] overflow-hidden">
        <FoodImage
          src={poster.image}
          alt={poster.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-[#080808]/60" />
        <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
          <BrandLogo size="sm" />
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <p className={`uppercase tracking-[0.2em] text-[#FFD600] font-semibold ${eyebrowText}`}>
            {poster.eyebrow}
          </p>
          <h3 className={`font-display font-bold uppercase leading-none text-[#FFF5E1] ${isLarge ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
            Your Meal, Three Ways
          </h3>
        </div>
      </div>

      <div className={`${pad} pt-3 flex-1 flex flex-col justify-between gap-2 bg-[#141414]`}>
        <div className="grid grid-cols-1 gap-2">
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#191919] border border-white/10">
            <UtensilsCrossed className="w-4 h-4 text-[#FFD600] shrink-0" aria-hidden="true" />
            <div>
              <p className={`font-display font-bold uppercase text-[#FFF5E1] ${isLarge ? 'text-base' : 'text-xs'}`}>
                01. Dine In
              </p>
              <p className="text-[10px] text-[#FFF5E1]/70">Welcoming atmosphere &amp; fresh hot plates</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#191919] border border-white/10">
            <ShoppingBag className="w-4 h-4 text-[#FFD600] shrink-0" aria-hidden="true" />
            <div>
              <p className={`font-display font-bold uppercase text-[#FFF5E1] ${isLarge ? 'text-base' : 'text-xs'}`}>
                02. Take Away
              </p>
              <p className="text-[10px] text-[#FFF5E1]/70">Quick, neatly packed meals on the move</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#191919] border border-white/10">
            <Truck className="w-4 h-4 text-[#FFD600] shrink-0" aria-hidden="true" />
            <div>
              <p className={`font-display font-bold uppercase text-[#FFF5E1] ${isLarge ? 'text-base' : 'text-xs'}`}>
                03. Home Delivery
              </p>
              <p className="text-[10px] text-[#FFF5E1]/70">Hot Kenyan dishes delivered straight to you</p>
            </div>
          </div>
        </div>

        <div className={`bg-[#E51B23] text-[#FFF5E1] rounded-lg px-3 py-2 flex items-center justify-between font-display font-bold uppercase ${footerText}`}>
          <span>{BUSINESS_INFO.slogan}</span>
          <span className="text-[#FFD600] tabular-nums">Call {BUSINESS_INFO.phone}</span>
        </div>
      </div>
    </div>
  );
}
