'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Award,
  RefreshCw,
  Home,
  CreditCard,
  Truck,
  Camera,
  MapPin,
  ArrowRight,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { HeritageDivider } from './BrandLogo';
import { GoldRateWidget } from './GoldRateWidget';
import { CollectionTile } from './CollectionTile';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import { TryOnModal } from './TryOnModal';
import { ReviewCard } from './ReviewCard';
import {
  allArticles,
  allCollections,
  allProducts,
  allTestimonials,
} from '@/lib/catalog';
import type { Product } from '@/lib/types';

const HERO_SLIDES = [
  {
    id: 'bridal',
    eyebrow: 'VIVAAH BRIDAL COLLECTION 2026',
    title: 'Heirlooms Woven for Your Sacred Pheras',
    subtitle:
      'Uncut Syndicate Polki, Bikaneri Jadau & 22K Nakshi artistry hallmarked with HUID assurance.',
    ctaLabel: 'Explore Bridal Sets',
    ctaHref: '/bridal',
    secondaryLabel: 'Book Bridal Consultation',
    secondaryHref: '/bridal#consultation',
    image: '/images/hero-bridal.jpg',
  },
  {
    id: 'festive',
    eyebrow: 'MANDIR & FESTIVE 22K GOLD',
    title: 'Sacred Temple Gold, Sculpted by Master Karigars',
    subtitle:
      'Lakshmi Kasumalas, Kolhapuri Saaj & pearl-drop Chandbalis with 100% transparent live-rate breakup.',
    ctaLabel: 'Shop Festive Gold',
    ctaHref: '/jewellery?metal=Gold&occasion=Festive',
    secondaryLabel: 'Check Today’s Gold Rate',
    secondaryHref: '/gold-rate',
    image: '/images/hero-festive.jpg',
  },
  {
    id: 'silver',
    eyebrow: 'CHANDI • 925 STERLING SILVER',
    title: 'Silver Elegance, From Ghungroo Payals to Pooja',
    subtitle:
      'Hand-antiqued Rajasthani oxidised chokers, musical 925 silver anklets, and pure 999 pooja silverware.',
    ctaLabel: 'Visit Silver Corner',
    ctaHref: '/silver',
    secondaryLabel: 'Shop Silver Jewellery',
    secondaryHref: '/jewellery?metal=Silver',
    image: '/images/hero-silver.jpg',
  },
];

const SHOP_BY_CATEGORY = [
  { name: 'Necklaces', image: '/images/prod-temple-necklace.jpg', href: '/jewellery?category=Necklaces' },
  { name: 'Earrings', image: '/images/prod-jhumka-chandbali.jpg', href: '/jewellery?category=Earrings' },
  { name: 'Bangles', image: '/images/prod-bangles-kadas.jpg', href: '/jewellery?category=Bangles%20%26%20Kadas' },
  { name: 'Rings', image: '/images/prod-rings.jpg', href: '/jewellery?category=Rings' },
  { name: 'Mangalsutra', image: '/images/prod-mangalsutra.jpg', href: '/jewellery?category=Mangalsutra' },
  { name: 'Chains', image: '/images/prod-chains-pendants.jpg', href: '/jewellery?category=Chains' },
  { name: 'Silver Payal', image: '/images/prod-silver-payal.jpg', href: '/jewellery?category=Payal%2FAnklets' },
  { name: '24K Coins', image: '/images/prod-gold-coins.jpg', href: '/coins' },
];

const REGIONAL_BRIDES = [
  {
    region: 'South Indian',
    look: 'Kasumala, Lakshmi Temple & Oddiyanam',
    image: '/images/prod-temple-necklace.jpg',
    href: '/jewellery?region=South%20Indian',
  },
  {
    region: 'Bengali',
    look: 'Sabeki Filigree Chik & Shakha-Pola',
    image: '/images/prod-bangles-kadas.jpg',
    href: '/jewellery?region=Bengali',
  },
  {
    region: 'Punjabi',
    look: 'Padmavati Rani Haar & Polki Chandbali',
    image: '/images/prod-kundan-choker.jpg',
    href: '/jewellery?region=Punjabi',
  },
  {
    region: 'Maharashtrian',
    look: 'Kolhapuri Saaj & Peshwai Pearl Nath',
    image: '/images/hero-festive.jpg',
    href: '/jewellery?region=Maharashtrian',
  },
  {
    region: 'Gujarati',
    look: 'Patola Meenakari Kangans & Jadau Sets',
    image: '/images/prod-maang-tikka.jpg',
    href: '/jewellery?region=Gujarati',
  },
];

const PRICE_BUCKETS = [
  { label: 'Under ₹10,000', sub: 'Coins, Nose Pins & Silver', href: '/jewellery?maxPrice=10000' },
  { label: 'Under ₹25,000', sub: '14K & 925 Gifts', href: '/jewellery?maxPrice=25000' },
  { label: 'Under ₹50,000', sub: 'Daily Rings & Pendants', href: '/jewellery?maxPrice=50000' },
  { label: 'Under ₹1 Lakh', sub: 'Chains, Jhumkas & Mangalsutra', href: '/jewellery?maxPrice=100000' },
  { label: 'Premium Heirloom', sub: 'Above ₹1 Lakh Bridal', href: '/jewellery?minPrice=100001' },
];

const WHY_SWARNIKA = [
  {
    icon: Award,
    title: '100% BIS Hallmarked',
    desc: 'Every gold ornament carries a verifiable 6-digit HUID purity stamp.',
  },
  {
    icon: Sparkles,
    title: 'Transparent Pricing',
    desc: 'Live metal rate × net weight + clear making + 3% GST on every item.',
  },
  {
    icon: RefreshCw,
    title: 'Lifetime Exchange',
    desc: '100% prevailing gold rate value when you upgrade anytime.',
  },
  {
    icon: Home,
    title: 'Free Try-at-Home',
    desc: 'Choose up to 5 designs for a private stylist home visit.',
  },
  {
    icon: CreditCard,
    title: 'Easy No-Cost EMI',
    desc: 'Split bridal & festive purchases over 3 to 12 monthly instalments.',
  },
  {
    icon: Truck,
    title: '100% Insured Delivery',
    desc: 'Armoured courier with OTP + ID verification across India.',
  },
];

const GALLERY_PHOTOS = [
  { src: '/images/hero-bridal.jpg', alt: 'Swarnika Bride in Royal Kundan Haar' },
  { src: '/images/prod-temple-necklace.jpg', alt: '22K Lakshmi Temple Necklace' },
  { src: '/images/prod-jhumka-chandbali.jpg', alt: 'Polki Pearl Chandbali Earrings' },
  { src: '/images/prod-bangles-kadas.jpg', alt: 'Bengali Shakha Pola and Temple Kada' },
  { src: '/images/prod-silver-oxidised.jpg', alt: '925 Oxidised Silver Hasli Set' },
  { src: '/images/prod-rings.jpg', alt: 'Navratna and Solitaire Diamond Rings' },
];

export function HomeShowcase() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  const bestsellers = allProducts.filter((p) => p.isBestseller).slice(0, 10);
  const rozLightweight = allProducts.filter((p) => p.collection === 'roz').slice(0, 4);
  const silverShowcase = allProducts.filter((p) => p.metal === 'Silver').slice(0, 4);
  const guidePreviews = allArticles.slice(0, 3);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const delta = dir === 'left' ? -320 : 320;
    carouselRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const currentHero = HERO_SLIDES[slide];

  return (
    <div>
      {/* 1. HERO SLIDER */}
      <section
        aria-label="Featured Collections Hero Slider"
        className="relative h-[520px] sm:h-[600px] lg:h-[650px] overflow-hidden bg-maroon-dark"
      >
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === slide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%), linear-gradient(to right, rgba(20,10,8,0.72), rgba(20,10,8,0.28) 55%, transparent)',
              }}
            />

            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
              <div className="max-w-xl text-cream space-y-4 sm:space-y-5">
                <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
                  {s.eyebrow}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
                  {s.title}
                </h1>
                <p className="text-base text-cream/90 leading-relaxed">
                  {s.subtitle}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={s.ctaHref}
                    className="px-7 py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors shadow-gold"
                  >
                    {s.ctaLabel}
                  </Link>
                  <Link
                    href={s.secondaryHref}
                    className="px-6 py-3.5 rounded-full border border-gold text-cream text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-white/10 transition-colors"
                  >
                    {s.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute bottom-5 inset-x-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                className={`h-2 rounded-full transition-all ${
                  idx === slide ? 'w-8 bg-gold' : 'w-2.5 bg-cream/55 hover:bg-cream'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play hero slider' : 'Pause hero slider'}
              className="p-2 rounded-full bg-ink/70 text-cream hover:bg-maroon border border-gold/50 transition-colors"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous slide"
              className="p-2 rounded-full bg-ink/70 text-cream hover:bg-maroon border border-gold/50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="p-2 rounded-full bg-ink/70 text-cream hover:bg-maroon border border-gold/50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <span className="sr-only">Active slide: {currentHero.title}</span>
      </section>

      {/* 2. SHOP BY CATEGORY (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Curated Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Shop by Category
            </h2>
            <HeritageDivider />
          </div>

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6 mt-8">
            {SHOP_BY_CATEGORY.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-center text-center gap-2.5"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-gold group-hover:border-maroon p-0.5 bg-sand transition-all group-hover:scale-105 shadow-sm">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <span className="text-sm font-medium text-ink group-hover:text-maroon transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TODAY'S GOLD & SILVER RATE WIDGET (SAND) */}
      <section className="bg-sand py-14 sm:py-16 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GoldRateWidget />
        </div>
      </section>

      {/* 4. FEATURED COLLECTIONS (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Signature Houses
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Featured Collections
            </h2>
            <HeritageDivider />
            <p className="text-base text-muted">
              Four distinct worlds of Indian craft—from sacred temple gold to effortless everyday diamond links.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {allCollections.map((col) => (
              <CollectionTile key={col.id} collection={col} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. THE BRIDAL STORY (MAROON) */}
      <section className="bg-maroon text-cream py-16 sm:py-20 border-y border-gold/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold shadow-2xl">
              <Image
                src="/images/hero-bridal.jpg"
                alt="Swarnika Indian Bride wearing 22K Kundan Polki Bridal Set"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
                Vivaah • The Bridal Story
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight text-cream">
                Every Region of India, One Unbroken Thread of Gold
              </h2>
              <p className="text-base text-cream/90 leading-relaxed">
                Whether you step toward the Mandap in a Kanjeevaram silk draped with Lakshmi
                Kasumalas, a Bengali Sabeki Chik, or Rajasthani Jadau Polki, Swarnika crafts
                trousseaus calibrated to your family traditions and modern comfort.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/bridal"
                  className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  Explore Bridal Story
                </Link>
                <Link
                  href="/bridal#trousseau"
                  className="px-6 py-3 rounded-full border border-gold text-cream text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-white/10 transition-colors"
                >
                  Build Your Trousseau
                </Link>
              </div>
            </div>
          </div>

          {/* Regional Bridal Looks */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {REGIONAL_BRIDES.map((item) => (
              <Link
                key={item.region}
                href={item.href}
                className="group rounded-xl overflow-hidden bg-maroon-dark border border-gold/40 hover:border-gold transition-all"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.region} Bridal Jewellery`}
                    fill
                    sizes="(max-width: 640px) 50vw, 240px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%)',
                    }}
                  />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-serif text-xl font-medium text-gold-light">
                      {item.region}
                    </p>
                    <p className="text-[13px] text-cream line-clamp-2">{item.look}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BESTSELLERS CAROUSEL (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                Most Cherished
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
                Swarnika Bestsellers
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll bestsellers left"
                className="p-2.5 rounded-full border border-gold bg-sand text-ink hover:bg-gold transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll bestsellers right"
                className="p-2.5 rounded-full border border-gold bg-sand text-ink hover:bg-gold transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <Link
                href="/jewellery?sort=popular"
                className="ml-2 text-[13px] font-medium uppercase tracking-[0.12em] text-maroon hover:text-maroon-dark"
              >
                View All →
              </Link>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {bestsellers.map((p) => (
              <div key={p.id} className="w-[225px] sm:w-[270px] shrink-0 snap-start">
                <ProductCard product={p} onQuickView={setQuickViewProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SHOP BY PRICE (SAND) */}
      <section className="bg-sand py-16 sm:py-20 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Every Milestone
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Shop by Budget
            </h2>
            <HeritageDivider />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {PRICE_BUCKETS.map((b) => (
              <Link
                key={b.label}
                href={b.href}
                className="group rounded-2xl bg-cream border border-gold hover:bg-maroon hover:border-maroon p-5 text-center transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="font-serif text-2xl font-medium text-ink group-hover:text-gold-light">
                    {b.label}
                  </p>
                  <p className="text-[13px] text-muted group-hover:text-cream/90 mt-1">
                    {b.sub}
                  </p>
                </div>
                <span className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon group-hover:text-gold-light pt-2">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LIGHTWEIGHT GOLD FOR EVERYDAY (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                Roz Collection • Under 10g
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
                Lightweight Gold for Everyday
              </h2>
              <p className="text-base text-muted mt-1">
                Breathable 14K &amp; 18K diamond mangalsutras, chains, and minimalist bands made for workdays.
              </p>
            </div>
            <Link
              href="/jewellery?collection=roz"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors self-start sm:self-auto"
            >
              <span>Shop Roz Everyday</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {rozLightweight.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. SILVER CORNER (SILVER-BG) */}
      <section className="bg-silver-bg border-y border-silver py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-silver-ink text-cream text-[13px] uppercase tracking-[0.12em] font-medium">
                925 Sterling &amp; 999 Pure Silver
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink">
                The Silver Corner
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Step into Swarnika&apos;s Chandi studio—from lyrical ghungroo Payals and Bichiya toe
                rings to statement Rajasthani oxidised chokers and sacred 999 silver pooja thalis.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/silver"
                  className="px-6 py-3 rounded-full bg-silver-ink text-cream text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-ink transition-colors"
                >
                  Explore Silver Studio
                </Link>
                <Link
                  href="/jewellery?metal=Silver"
                  className="px-5 py-3 rounded-full border border-silver text-ink bg-cream text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-white transition-colors"
                >
                  Shop All Silver
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-silver shadow-md">
              <Image
                src="/images/hero-silver.jpg"
                alt="925 Sterling Silver Oxidised Necklace and Ghungroo Payal"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {silverShowcase.map((p) => (
              <ProductCard key={p.id} product={p} theme="silver" onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY SWARNIKA (SAND) */}
      <section className="bg-sand py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Six Pillars of Trust
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Why Families Trust Swarnika
            </h2>
            <HeritageDivider />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {WHY_SWARNIKA.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-cream border border-gold/40 p-5 sm:p-6 space-y-2.5 hover:border-gold transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-sand border border-gold/50 text-gold flex items-center justify-center">
                    <Icon className="w-5 h-5 text-maroon" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. VIRTUAL TRY-ON TEASER (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-r from-maroon to-maroon-dark text-cream p-8 sm:p-12 border border-gold grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden relative">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald border border-gold/50 text-cream text-[13px] uppercase tracking-[0.12em] font-medium">
                <Camera className="w-3.5 h-3.5 text-gold-light" />
                <span>Interactive Try-On Beta</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight text-cream">
                Try It On With Your Camera Before You Decide
              </h2>
              <p className="text-base text-cream/90 max-w-xl">
                Preview necklace lengths, choker drape, and jhumka proportions right from your phone
                or laptop camera—or book a complimentary Try-at-Home specialist visit.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTryOnOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  <span>Try it on with your camera</span>
                </button>
                <Link
                  href="/try-at-home"
                  className="px-6 py-3 rounded-full border border-gold text-cream text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-white/10 transition-colors"
                >
                  Book Try at Home
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold">
                <Image
                  src="/images/prod-kundan-choker.jpg"
                  alt="Polki Bridal Choker Try-On"
                  fill
                  sizes="250px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold translate-y-4">
                <Image
                  src="/images/prod-jhumka-chandbali.jpg"
                  alt="Chandbali Earrings Try-On"
                  fill
                  sizes="250px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER STORIES / REVIEWS (SAND) */}
      <section className="bg-sand py-16 sm:py-20 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Brides &amp; Collectors
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Cherished Stories Across India
            </h2>
            <HeritageDivider />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {allTestimonials.map((rev) => (
              <ReviewCard key={rev.id} review={rev} />
            ))}
          </div>
        </div>
      </section>

      {/* 13. INSTAGRAM-STYLE GALLERY GRID (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium flex items-center gap-1.5">
                <Instagram className="w-4 h-4 text-gold" />
                <span>@swarnikajewellers</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
                Styled in Swarnika
              </h2>
            </div>
            <Link
              href="/jewellery"
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-maroon hover:text-maroon-dark"
            >
              Shop Featured Looks →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {GALLERY_PHOTOS.map((g, idx) => (
              <Link
                key={idx}
                href="/jewellery"
                className="group relative aspect-square rounded-xl overflow-hidden border border-gold/40"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 220px"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3 text-cream text-[13px] uppercase tracking-[0.12em] font-medium"
                  style={{
                    background: 'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%)',
                  }}
                >
                  Explore Look
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. STORE LOCATOR CTA (SAND) */}
      <section className="bg-sand py-16 sm:py-20 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl overflow-hidden border border-gold bg-cream grid grid-cols-1 lg:grid-cols-12 luxury-card-shadow">
            <div className="lg:col-span-6 relative min-h-[280px]">
              <Image
                src="/images/showroom-interior.jpg"
                alt="Swarnika Jewellers Luxury Showroom Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-4">
              <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-gold" />
                <span>Mumbai • New Delhi • Bengaluru • Jaipur • Chennai • Kolkata</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                Visit Our Showroom or Book a Private Bridal Appointment
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Experience Swarnika hospitality with complimentary BIS Karatmeter purity checks,
                private trousseau lounges, and bespoke karigar sizing consultations.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/stores"
                  className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  Visit Our Showroom
                </Link>
                <Link
                  href="/stores#book-appointment"
                  className="px-6 py-3 rounded-full border border-gold text-ink text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-sand transition-colors"
                >
                  Book an Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15. JEWELLERY GUIDE BLOG PREVIEW (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                Editorial Knowledge
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
                The Swarnika Jewellery Guide
              </h2>
            </div>
            <Link
              href="/guide"
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-maroon hover:text-maroon-dark"
            >
              Read All Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guidePreviews.map((article) => (
              <Link
                key={article.slug}
                href={`/guide/${article.slug}`}
                className="group rounded-2xl overflow-hidden bg-sand/70 border border-gold/40 hover:border-gold transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cream/95 border border-gold/40 text-maroon text-[13px] font-medium uppercase tracking-[0.12em]">
                    {article.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3 bg-cream">
                  <div>
                    <p className="text-[13px] text-muted">{article.readTime}</p>
                    <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-maroon transition-colors mt-1 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted mt-2 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon inline-flex items-center gap-1">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      <TryOnModal open={tryOnOpen} onClose={() => setTryOnOpen(false)} />
    </div>
  );
}
