import { useState, FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Phone,
  MessageCircle,
  Maximize2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  UtensilsCrossed,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FOOD_IMAGES,
  MENU_ITEMS,
  POSTERS,
  PosterCategory,
  PageId,
} from '../data/restaurantData';
import { PosterArtwork } from '../components/PosterArtwork';
import { PosterLightbox } from '../components/PosterLightbox';
import { FoodImage } from '../components/FoodImage';

interface PostersContactPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const POSTER_CATEGORIES: PosterCategory[] = ['All', 'Food Specials', 'Value & Services'];

interface FormValues {
  name: string;
  phone: string;
  service: 'Dine In' | 'Take Away' | 'Home Delivery';
  dish: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function PostersContactPage({ onNavigate }: PostersContactPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<PosterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [formValues, setFormValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: 'Dine In',
    dish: 'Pilau',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedOrder, setSubmittedOrder] = useState<FormValues | null>(null);

  const filteredPosters =
    selectedCategory === 'All'
      ? POSTERS
      : POSTERS.filter((p) => p.category === selectedCategory);

  const validateForm = (values: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const digitsOnly = values.phone.replace(/[\s\-+()]/g, '');
    if (!/^\d{9,15}$/.test(digitsOnly)) {
      nextErrors.phone = 'Please enter a valid phone number (9 to 15 digits).';
    }
    if (values.message.trim().length < 5) {
      nextErrors.message = 'Please include your meal request or message (at least 5 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedOrder(formValues);
  };

  const handleResetForm = () => {
    setSubmittedOrder(null);
    setFormValues({
      name: '',
      phone: '',
      service: 'Dine In',
      dish: 'Pilau',
      message: '',
    });
  };

  const buildWhatsAppSummaryLink = (data: FormValues) => {
    const text = `Hello Dennis Restaurant!\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nDish: ${data.dish}\nMessage: ${data.message}`;
    return `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div id="top" className="bg-[#080808] text-[#FFF5E1] pt-16">
      {/* 1. PAGE 2 HERO HEADER */}
      <section className="relative py-16 lg:py-20 bg-[#191919] border-b border-white/10 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFD600] hover:text-[#FFF5E1] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home &amp; Menu</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3 max-w-2xl"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
                {BUSINESS_INFO.name} · Promotional Collection
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#FFF5E1] leading-[0.95]">
                Poster Gallery &amp; <span className="text-[#FFD600]">Contact</span>
              </h1>
              <p className="text-base text-[#FFF5E1]/80 leading-relaxed">
                Browse all 10 custom Dennis Restaurant promotional posters—including our original flagship poster—then call or WhatsApp{' '}
                <span className="font-bold text-[#FFD600] tabular-nums">{BUSINESS_INFO.phone}</span>{' '}
                to place your order.
              </p>
            </motion.div>

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter posters by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#080808] border border-white/10 self-start lg:self-auto"
            >
              {POSTER_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FFD600] text-[#080808]'
                        : 'text-[#FFF5E1]/75 hover:text-[#FFF5E1]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPLETE 10-POSTER GALLERY */}
      <section className="py-16 lg:py-20 bg-[#080808]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosters.map((poster, idx) => (
              <motion.article
                key={poster.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="group flex flex-col space-y-3"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full-screen preview of ${poster.title}`}
                  className="relative w-full aspect-[3/4] rounded-xl overflow-hidden text-left shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD600] transition-transform duration-300 group-hover:-translate-y-1"
                >
                  <PosterArtwork poster={poster} mode="card" />
                  <div className="absolute inset-0 bg-[#080808]/0 group-hover:bg-[#080808]/35 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#080808]/95 text-[#FFD600] text-xs font-bold uppercase tracking-wider border border-[#FFD600]/40 shadow-lg">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      <span>Full-Screen Preview</span>
                    </span>
                  </div>
                </button>

                <div className="flex items-start justify-between gap-3 pt-1">
                  <div>
                    <p className="text-xs text-[#FFF5E1]/55 font-medium tabular-nums">
                      {poster.number} · {poster.category}
                    </p>
                    <h2 className="font-display text-lg font-bold uppercase text-[#FFF5E1] group-hover:text-[#FFD600] transition-colors">
                      {poster.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#FFD600] hover:underline shrink-0 pt-1"
                  >
                    View
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONTACT & ORDER SECTION */}
      <section
        id="contact"
        className="relative py-20 lg:py-24 bg-[#191919] border-t border-white/10 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <FoodImage
            src={FOOD_IMAGES.heroFeast}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#191919] via-[#191919]/85 to-[#080808]" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Direct Restaurant Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
                  Contact &amp; Direct Ordering
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#FFF5E1]">
                  Order Fresh Kenyan Meals Now
                </h2>
                <p className="text-base text-[#FFF5E1]/80 leading-relaxed">
                  {BUSINESS_INFO.slogan} Reach {BUSINESS_INFO.name} directly by phone or WhatsApp for Dine In, Take Away, or Home Delivery across {BUSINESS_INFO.country}.
                </p>
              </div>

              {/* Exact Phone Number Card */}
              <div className="rounded-2xl bg-[#080808] border border-[#FFD600]/40 p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFD600] text-[#080808] flex items-center justify-center shrink-0">
                    <Phone className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#FFF5E1]/60">
                      Official Restaurant Line
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-[#FFF5E1] tabular-nums">
                      {BUSINESS_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-sm hover:bg-[#ffe142] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#E51B23] text-[#FFF5E1] font-bold uppercase tracking-wider text-sm hover:bg-[#f0262e] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Order</span>
                  </a>
                </div>
              </div>

              {/* Services Summary */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#080808]/90 border border-white/10 p-4 space-y-2">
                  <UtensilsCrossed className="w-5 h-5 mx-auto text-[#FFD600]" aria-hidden="true" />
                  <p className="font-display text-sm uppercase text-[#FFF5E1]">Dine In</p>
                </div>
                <div className="rounded-xl bg-[#080808]/90 border border-white/10 p-4 space-y-2">
                  <ShoppingBag className="w-5 h-5 mx-auto text-[#FFD600]" aria-hidden="true" />
                  <p className="font-display text-sm uppercase text-[#FFF5E1]">Take Away</p>
                </div>
                <div className="rounded-xl bg-[#080808]/90 border border-white/10 p-4 space-y-2">
                  <Truck className="w-5 h-5 mx-auto text-[#FFD600]" aria-hidden="true" />
                  <p className="font-display text-sm uppercase text-[#FFF5E1]">Home Delivery</p>
                </div>
              </div>
            </div>

            {/* Right: Validated Contact & Order Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#080808] border border-white/15 p-6 sm:p-8 lg:p-10">
                {submittedOrder ? (
                  <div className="space-y-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#FFD600]/15 border border-[#FFD600]/40 text-[#FFD600] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#FFF5E1]">
                          Order Request Ready
                        </h3>
                        <p className="text-sm text-[#FFF5E1]/75">
                          Thank you, <strong className="text-[#FFF5E1]">{submittedOrder.name}</strong>. Send your prepared message directly to our kitchen on WhatsApp or call us at{' '}
                          <span className="text-[#FFD600] font-semibold tabular-nums">
                            {BUSINESS_INFO.phone}
                          </span>.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#191919] border border-white/10 p-5 space-y-2 text-sm">
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                        <span className="text-[#FFF5E1]/60">Customer</span>
                        <span className="font-semibold text-[#FFF5E1]">{submittedOrder.name}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                        <span className="text-[#FFF5E1]/60">Phone</span>
                        <span className="font-semibold text-[#FFF5E1] tabular-nums">{submittedOrder.phone}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                        <span className="text-[#FFF5E1]/60">Service</span>
                        <span className="font-semibold text-[#FFD600]">{submittedOrder.service}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                        <span className="text-[#FFF5E1]/60">Selected Dish</span>
                        <span className="font-semibold text-[#FFF5E1]">{submittedOrder.dish}</span>
                      </div>
                      <div className="pt-1">
                        <span className="text-[#FFF5E1]/60 block mb-1">Details</span>
                        <p className="text-[#FFF5E1]/90">{submittedOrder.message}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppSummaryLink(submittedOrder)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-sm hover:bg-[#ffe142] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-5 py-3.5 rounded-xl bg-[#191919] border border-white/15 text-sm font-semibold text-[#FFF5E1] hover:border-[#FFD600] transition-colors"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#FFF5E1]">
                        Send an Order or Message
                      </h3>
                      <p className="text-sm text-[#FFF5E1]/70">
                        {BUSINESS_INFO.startingPriceBanner}. Fill in your details below and connect straight with Dennis Restaurant.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FFF5E1]/80 mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formValues.name}
                          onChange={(e) => {
                            setFormValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="e.g. Grace Wanjiku"
                          aria-invalid={Boolean(errors.name)}
                          className="w-full px-4 py-3 rounded-xl bg-[#191919] border border-white/15 text-[#FFF5E1] placeholder:text-[#FFF5E1]/35 focus:outline-none focus:border-[#FFD600] text-sm"
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E51B23]" role="alert">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FFF5E1]/80 mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formValues.phone}
                          onChange={(e) => {
                            setFormValues((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          placeholder="e.g. 0712 345 678"
                          aria-invalid={Boolean(errors.phone)}
                          className="w-full px-4 py-3 rounded-xl bg-[#191919] border border-white/15 text-[#FFF5E1] placeholder:text-[#FFF5E1]/35 focus:outline-none focus:border-[#FFD600] text-sm tabular-nums"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E51B23]" role="alert">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FFF5E1]/80 mb-2"
                        >
                          Service Preference
                        </label>
                        <select
                          id="contact-service"
                          value={formValues.service}
                          onChange={(e) =>
                            setFormValues((prev) => ({
                              ...prev,
                              service: e.target.value as FormValues['service'],
                            }))
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#191919] border border-white/15 text-[#FFF5E1] focus:outline-none focus:border-[#FFD600] text-sm"
                        >
                          <option value="Dine In">Dine In</option>
                          <option value="Take Away">Take Away</option>
                          <option value="Home Delivery">Home Delivery</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-dish"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#FFF5E1]/80 mb-2"
                        >
                          Menu Selection
                        </label>
                        <select
                          id="contact-dish"
                          value={formValues.dish}
                          onChange={(e) =>
                            setFormValues((prev) => ({ ...prev, dish: e.target.value }))
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#191919] border border-white/15 text-[#FFF5E1] focus:outline-none focus:border-[#FFD600] text-sm"
                        >
                          {MENU_ITEMS.map((item) => (
                            <option key={item.id} value={item.name}>
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#FFF5E1]/80 mb-2"
                      >
                        Order Details or Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formValues.message}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Tell us how many plates you'd like or ask any question..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full px-4 py-3 rounded-xl bg-[#191919] border border-white/15 text-[#FFF5E1] placeholder:text-[#FFF5E1]/35 focus:outline-none focus:border-[#FFD600] text-sm resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E51B23]" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-[#FFD600] text-[#080808] font-bold uppercase tracking-wider text-sm hover:bg-[#ffe142] active:scale-[0.99] transition-all duration-150"
                    >
                      Submit Order Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PosterLightbox
        posters={filteredPosters}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
