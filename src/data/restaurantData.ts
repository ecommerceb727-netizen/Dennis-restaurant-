export type PageId = 'home' | 'posters';

export const BUSINESS_INFO = {
  name: 'Dennis Restaurant',
  country: 'Kenya',
  phone: '0180476451',
  telHref: 'tel:0180476451',
  whatsappHref: 'https://wa.me/0180476451',
  slogan: 'Good Food... Good Mood!',
  secondarySlogan: 'Eat Well, Live Happy',
  startingPrice: 'KSh 100/-',
  startingPriceBanner: 'Affordable Prices Starting from KSh 100/-',
} as const;

export const FOOD_IMAGES = {
  heroFeast: '/src/assets/images/hero_kenyan_feast_1796549562425.jpg',
  pilau: '/src/assets/images/food_pilau_special_1796549562922.jpg',
  riceBeans: '/src/assets/images/food_rice_beans_1796549562495.jpg',
  ugaliBeef: '/src/assets/images/food_ugali_beef_1796549563357.jpg',
  chickenMeals: '/src/assets/images/food_chicken_meals_1796549563843.jpg',
  freshJuices: '/src/assets/images/food_fresh_juices_1796549565823.jpg',
} as const;

export type MenuCategory = 'All' | 'Staples & Sides' | 'Mains & Stews' | 'Beverages';

export interface MenuItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  subtitle: string;
  description: string;
  priceLabel: string;
  image: string;
  imagePosition?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'rice-beans',
    number: '01',
    name: 'Rice & Beans',
    category: 'Staples & Sides',
    subtitle: 'Classic Kenyan Comfort',
    description:
      'Fluffy steamed rice paired with rich, slow-simmered Kenyan red beans seasoned in aromatic tomato and coconut spices.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.riceBeans,
    imagePosition: 'object-[68%_55%]',
  },
  {
    id: 'pilau',
    number: '02',
    name: 'Pilau',
    category: 'Staples & Sides',
    subtitle: 'Coastal Spiced Rice',
    description:
      'Fragrant basmati rice slow-cooked with toasted cumin, cardamom, cloves, caramelized onions, and tender spiced cuts.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.pilau,
    imagePosition: 'object-center',
  },
  {
    id: 'chapati',
    number: '03',
    name: 'Chapati',
    category: 'Staples & Sides',
    subtitle: 'Golden Flaky Flatbread',
    description:
      'Hand-rolled, pan-seared Kenyan layered chapatis served warm, soft, and golden brown for pairing with stews or beans.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.riceBeans,
    imagePosition: 'object-[18%_72%]',
  },
  {
    id: 'ugali-sukuma',
    number: '04',
    name: 'Ugali & Sukuma',
    category: 'Staples & Sides',
    subtitle: 'Kenyan Daily Favorite',
    description:
      'Hearty, freshly prepared maize-meal ugali served alongside crisp sautéed sukuma wiki greens with onions and tomatoes.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.ugaliBeef,
    imagePosition: 'object-[26%_52%]',
  },
  {
    id: 'chicken-meals',
    number: '05',
    name: 'Chicken Meals',
    category: 'Mains & Stews',
    subtitle: 'Flame-Grilled Signature',
    description:
      'Succulent, herb-marinated chicken cooked to crisp golden perfection and served hot with seasoned accompaniments.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.chickenMeals,
    imagePosition: 'object-center',
  },
  {
    id: 'beef-stew',
    number: '06',
    name: 'Beef Stew',
    category: 'Mains & Stews',
    subtitle: 'Slow-Braised Rich Gravy',
    description:
      'Tender beef chunks braised low and slow in a thick, savory Kenyan onion, tomato, and fresh coriander gravy.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.ugaliBeef,
    imagePosition: 'object-[76%_62%]',
  },
  {
    id: 'fresh-juices',
    number: '07',
    name: 'Fresh Juices',
    category: 'Beverages',
    subtitle: 'Pressed Tropical Blends',
    description:
      'Chilled, naturally sweet tropical juices freshly pressed from ripe Kenyan mangoes, tangy passion fruit, and pineapple.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.freshJuices,
    imagePosition: 'object-[30%_55%]',
  },
  {
    id: 'soft-drinks',
    number: '08',
    name: 'Soft Drinks',
    category: 'Beverages',
    subtitle: 'Ice-Cold Refreshments',
    description:
      'Crisp, chilled sodas and sparkling refreshments poured over ice to complement every hot Kenyan meal.',
    priceLabel: 'From KSh 100/-',
    image: FOOD_IMAGES.freshJuices,
    imagePosition: 'object-[84%_48%]',
  },
];

export interface ServiceItem {
  id: 'dine-in' | 'take-away' | 'home-delivery';
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'dine-in',
    number: '01',
    title: 'Dine In',
    tagline: 'Warm Kenyan Hospitality',
    description:
      'Pull up a seat in our welcoming dining room and enjoy piping-hot plates served straight from the kitchen with attentive service.',
    image: FOOD_IMAGES.heroFeast,
  },
  {
    id: 'take-away',
    number: '02',
    title: 'Take Away',
    tagline: 'Freshly Packed To Go',
    description:
      'Short on time? Order ahead by phone or WhatsApp and pick up neatly sealed, hot meals ready for your table or lunch break.',
    image: FOOD_IMAGES.riceBeans,
  },
  {
    id: 'home-delivery',
    number: '03',
    title: 'Home Delivery',
    tagline: 'Direct To Your Door',
    description:
      'Craving Pilau, Chicken Meals, or Ugali & Sukuma at home or the office? Call or WhatsApp 0180476451 for fast delivery.',
    image: FOOD_IMAGES.chickenMeals,
  },
];

export interface PromotionSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  description: string;
  highlight: string;
  image: string;
  accentColor: 'gold' | 'red';
}

export interface HeroSlide {
  id: string;
  dishLabel: string;
  headline: string;
  subheadline: string;
  description: string;
  image: string;
  imagePosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-chicken',
    dishLabel: 'Flame-Grilled Chicken Meals',
    headline: 'Dennis Restaurant',
    subheadline: 'Good Food... Good Mood!',
    description:
      'Eat Well, Live Happy. Savor flame-grilled spiced chicken quarters brushed with herb glaze, prepared fresh every day starting from KSh 100/-.',
    image: FOOD_IMAGES.chickenMeals,
    imagePosition: 'object-center',
  },
  {
    id: 'hero-pilau',
    dishLabel: 'Authentic Kenyan Pilau',
    headline: 'Aromatic Kenyan Pilau',
    subheadline: 'Good Food... Good Mood!',
    description:
      'Eat Well, Live Happy. Fragrant basmati rice slow-cooked with toasted cumin, cardamom, caramelized onions, and tender spiced beef.',
    image: FOOD_IMAGES.pilau,
    imagePosition: 'object-center',
  },
  {
    id: 'hero-chapati',
    dishLabel: 'Golden Layered Chapati',
    headline: 'Fresh Hand-Rolled Chapati',
    subheadline: 'Eat Well, Live Happy',
    description:
      'Good Food... Good Mood! Warm, flaky, pan-seared Kenyan chapatis served alongside rich stews and classic Kenyan plates.',
    image: FOOD_IMAGES.heroFeast,
    imagePosition: 'object-[75%_72%]',
  },
  {
    id: 'hero-beef-stew',
    dishLabel: 'Slow-Braised Beef Stew',
    headline: 'Rich Kenyan Beef Stew',
    subheadline: 'Good Food... Good Mood!',
    description:
      'Eat Well, Live Happy. Tender beef simmered in savory Kenyan tomato, onion, and coriander gravy—paired with ugali, rice, or chapati.',
    image: FOOD_IMAGES.ugaliBeef,
    imagePosition: 'object-[68%_58%]',
  },
  {
    id: 'hero-rice-beans',
    dishLabel: 'Classic Rice & Beans',
    headline: 'Hearty Rice & Beans',
    subheadline: 'Eat Well, Live Happy',
    description:
      'Good Food... Good Mood! Fluffy steamed rice paired with creamy spiced Kenyan red beans, starting from KSh 100/-.',
    image: FOOD_IMAGES.riceBeans,
    imagePosition: 'object-center',
  },
  {
    id: 'hero-juices',
    dishLabel: 'Pressed Fresh Juices',
    headline: 'Fresh Tropical Juices',
    subheadline: 'Good Food... Good Mood!',
    description:
      'Eat Well, Live Happy. Chilled mango, tangy passion fruit, and hibiscus-pineapple blends served ice-cold with every meal.',
    image: FOOD_IMAGES.freshJuices,
    imagePosition: 'object-center',
  },
];

export const PROMOTIONS: PromotionSlide[] = [
  {
    id: 'promo-chicken',
    kicker: 'House Grill Feature',
    headline: 'Delicious Chicken Meals',
    subheadline: 'Char-grilled flavor with Kenyan spices',
    description:
      'Crispy, golden-seared chicken marinated in garlic, ginger, and warm herbs—crafted for big appetites and great moods.',
    highlight: 'Starting from KSh 100/-',
    image: FOOD_IMAGES.chickenMeals,
    accentColor: 'red',
  },
  {
    id: 'promo-pilau',
    kicker: 'Coastal Kitchen Favorite',
    headline: 'Kenyan Pilau',
    subheadline: 'Aromatic spice in every single grain',
    description:
      'Whole cardamom, toasted cumin, cloves, and caramelized onions slow-steamed with basmati rice for unmistakable coastal richness.',
    highlight: 'Dine In · Take Away · Delivery',
    image: FOOD_IMAGES.pilau,
    accentColor: 'gold',
  },
  {
    id: 'promo-beef',
    kicker: 'Slow-Simmered Classic',
    headline: 'Beef Stew',
    subheadline: 'Deep savory gravy, tender cuts',
    description:
      'Rich Kenyan beef stew simmered until fork-tender, ideal alongside steaming rice, golden chapati, or warm ugali.',
    highlight: 'Good Food... Good Mood!',
    image: FOOD_IMAGES.ugaliBeef,
    accentColor: 'red',
  },
  {
    id: 'promo-juices',
    kicker: 'Fresh Pressed Bar',
    headline: 'Fresh Juices',
    subheadline: 'Pure tropical mango & passion blends',
    description:
      'Vibrant cold-pressed tropical juices and chilled soft drinks served over ice for instant refreshment with every plate.',
    highlight: '100% Refreshing Blends',
    image: FOOD_IMAGES.freshJuices,
    accentColor: 'gold',
  },
  {
    id: 'promo-chapati-ugali',
    kicker: 'Daily Kenyan Staples',
    headline: 'Chapati & Ugali Meals',
    subheadline: 'Hand-rolled chapatis & fresh sukuma',
    description:
      'Pair flaky golden layered chapatis or freshly cooked white ugali with savory sukuma wiki and rich home-style stews.',
    highlight: 'Freshly Made All Day',
    image: FOOD_IMAGES.riceBeans,
    accentColor: 'gold',
  },
  {
    id: 'promo-deals',
    kicker: 'Everyday Value Promise',
    headline: 'Affordable Meals From KSh 100/-',
    subheadline: 'Eat Well, Live Happy · Generous Portions',
    description:
      'Quality ingredients, generous portions, and honest everyday value—because great food should keep everyone smiling.',
    highlight: 'Starting from KSh 100/-',
    image: FOOD_IMAGES.heroFeast,
    accentColor: 'red',
  },
];

export type PosterVariant =
  | 'main-original'
  | 'chicken-billboard'
  | 'pilau-editorial'
  | 'rice-beans-retro'
  | 'chapati-golden'
  | 'ugali-heritage'
  | 'beef-crimson'
  | 'juices-neon-bar'
  | 'value-hundred'
  | 'services-triple';

export type PosterCategory = 'All' | 'Food Specials' | 'Value & Services';

export interface PosterData {
  id: string;
  number: string;
  title: string;
  category: Exclude<PosterCategory, 'All'>;
  variant: PosterVariant;
  headline: string;
  eyebrow: string;
  subline: string;
  badgeText: string;
  image: string;
  secondaryImage?: string;
  caption: string;
}

export const POSTERS: PosterData[] = [
  {
    id: 'poster-main',
    number: '01',
    title: 'Dennis Restaurant – Main Promotional Poster',
    category: 'Value & Services',
    variant: 'main-original',
    eyebrow: 'Original Brand Edition',
    headline: 'DENNIS RESTAURANT',
    subline: 'Good Food... Good Mood! · Eat Well, Live Happy',
    badgeText: 'Starting from KSh 100/-',
    image: FOOD_IMAGES.heroFeast,
    caption:
      'The signature Dennis Restaurant promotional poster showcasing the complete 8-item menu, Dine In, Take Away & Home Delivery, and direct ordering on 0180476451.',
  },
  {
    id: 'poster-chicken',
    number: '02',
    title: 'Delicious Chicken Meals',
    category: 'Food Specials',
    variant: 'chicken-billboard',
    eyebrow: 'Fire-Kissed Signature',
    headline: 'DELICIOUS CHICKEN MEALS',
    subline: 'Crisp Herb Crust · Juicy Flame-Grilled Cuts',
    badgeText: 'Hot & Fresh',
    image: FOOD_IMAGES.chickenMeals,
    caption:
      'Bold American smokehouse-inspired poster spotlighting Dennis Restaurant seasoned chicken quarters.',
  },
  {
    id: 'poster-pilau',
    number: '03',
    title: 'Kenyan Pilau Special',
    category: 'Food Specials',
    variant: 'pilau-editorial',
    eyebrow: 'Aromatic Kenyan Classic',
    headline: 'KENYAN PILAU SPECIAL',
    subline: 'Cardamom · Caramelized Onions · Spiced Perfection',
    badgeText: 'House Favorite',
    image: FOOD_IMAGES.pilau,
    caption:
      'Editorial dark-slate and gold poster celebrating authentic Kenyan spiced pilau.',
  },
  {
    id: 'poster-rice-beans',
    number: '04',
    title: 'Rice & Beans',
    category: 'Food Specials',
    variant: 'rice-beans-retro',
    eyebrow: 'Comfort On Every Plate',
    headline: 'RICE & BEANS',
    subline: 'Fluffy Rice · Slow-Simmered Coconut Red Beans',
    badgeText: 'From KSh 100/-',
    image: FOOD_IMAGES.riceBeans,
    caption:
      'Warm cream & crimson diner-style poster featuring hearty Kenyan rice and coconut maharagwe.',
  },
  {
    id: 'poster-chapati',
    number: '05',
    title: 'Fresh Chapati',
    category: 'Food Specials',
    variant: 'chapati-golden',
    eyebrow: 'Rolled Fresh Daily',
    headline: 'FRESH CHAPATI',
    subline: 'Soft Golden Layers · Pan-Seared Perfection',
    badgeText: 'Served Warm',
    image: FOOD_IMAGES.riceBeans,
    caption:
      'Golden-hour typography poster highlighting flaky, hand-rolled Kenyan chapatis.',
  },
  {
    id: 'poster-ugali-sukuma',
    number: '06',
    title: 'Ugali & Sukuma',
    category: 'Food Specials',
    variant: 'ugali-heritage',
    eyebrow: 'True Taste Of Home',
    headline: 'UGALI & SUKUMA',
    subline: 'Freshly Cooked Ugali · Sautéed Sukuma Wiki Greens',
    badgeText: 'Kenyan Staple',
    image: FOOD_IMAGES.ugaliBeef,
    caption:
      'High-contrast Kenyan heritage poster celebrating classic ugali and vibrant sautéed sukuma.',
  },
  {
    id: 'poster-beef-stew',
    number: '07',
    title: 'Delicious Beef Stew',
    category: 'Food Specials',
    variant: 'beef-crimson',
    eyebrow: 'Slow-Braised Richness',
    headline: 'DELICIOUS BEEF STEW',
    subline: 'Tender Cuts · Savory Tomato & Coriander Gravy',
    badgeText: 'Chef Craft',
    image: FOOD_IMAGES.ugaliBeef,
    caption:
      'Rich crimson and charcoal steakhouse-style poster for slow-cooked Kenyan beef stew.',
  },
  {
    id: 'poster-juices-drinks',
    number: '08',
    title: 'Fresh Juices & Soft Drinks',
    category: 'Food Specials',
    variant: 'juices-neon-bar',
    eyebrow: 'Chilled Refreshment Bar',
    headline: 'FRESH JUICES & SOFT DRINKS',
    subline: 'Mango · Passion Fruit · Ice-Cold Sodas',
    badgeText: 'Pressed Fresh',
    image: FOOD_IMAGES.freshJuices,
    caption:
      'Vibrant beverage bar poster showcasing freshly pressed Kenyan juices and ice-cold soft drinks.',
  },
  {
    id: 'poster-affordable',
    number: '09',
    title: 'Affordable Meals Starting at KSh 100',
    category: 'Value & Services',
    variant: 'value-hundred',
    eyebrow: 'Honest Everyday Pricing',
    headline: 'MEALS STARTING AT KSh 100/-',
    subline: 'Eat Well, Live Happy · Generous Portions',
    badgeText: 'KSh 100/-',
    image: FOOD_IMAGES.pilau,
    secondaryImage: FOOD_IMAGES.chickenMeals,
    caption:
      'High-impact American retail promotional flyer announcing Dennis Restaurant affordable prices starting from KSh 100/-.',
  },
  {
    id: 'poster-services',
    number: '10',
    title: 'Dine In, Take Away & Home Delivery',
    category: 'Value & Services',
    variant: 'services-triple',
    eyebrow: 'Your Meal, Your Way',
    headline: 'DINE IN · TAKE AWAY · DELIVERY',
    subline: 'Fast Ordering via Call or WhatsApp: 0180476451',
    badgeText: '0180476451',
    image: FOOD_IMAGES.heroFeast,
    caption:
      'Modern three-tier service poster showcasing Dine In, Take Away, and Home Delivery across Kenya.',
  },
];
