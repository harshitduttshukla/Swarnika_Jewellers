'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Video, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { allProducts } from '@/lib/catalog';
import { useSwarnikaStore } from '@/lib/store';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { HeritageDivider } from '@/components/BrandLogo';
import type { Product } from '@/lib/types';

const TROUSSEAU_CHECKLIST = [
  { id: 'tr-1', title: 'Bridal Choker / Kundan Aad', note: 'Frames the neckline for Pheras & portraits', budget: '₹1.8L – ₹5.5L' },
  { id: 'tr-2', title: 'Long Rani Haar / Kasumala', note: 'Layered royal length beneath the choker', budget: '₹2.4L – ₹6.5L' },
  { id: 'tr-3', title: '22K Mangalsutra (Vati or Diamond)', note: 'Sacred marital thread crafted for daily comfort', budget: '₹55,000 – ₹1.4L' },
  { id: 'tr-4', title: 'Statement Jhumkas or Chandbalis', note: 'Matched to choker enamel or temple finish', budget: '₹90,000 – ₹1.8L' },
  { id: 'tr-5', title: 'Maang Tikka / Borla & Bridal Nath', note: 'Heirloom forehead & nose ornament', budget: '₹40,000 – ₹1.1L' },
  { id: 'tr-6', title: 'Bridal Bangles, Kadas or Shakha-Pola', note: 'Paired with Chooda or wedding silks', budget: '₹1.1L – ₹2.8L' },
  { id: 'tr-7', title: '925 Silver Ghungroo Bridal Payal & Bichiya', note: 'Auspicious sterling silver wedding anklets', budget: '₹6,500 – ₹12,000' },
];

const REGIONAL_STORIES = [
  {
    title: 'South Indian Muhurtham',
    subtitle: 'Kemp Rubies & Temple Nakshi',
    copy: 'Paired with molten Kanjeevaram borders, the South Indian bride layers an Ashtalakshmi Kasumala over a shorter Manga Mala, crowned with temple jhumkas and antique Oddiyanam.',
    image: '/images/prod-temple-necklace.jpg',
    href: '/jewellery?region=South%20Indian',
  },
  {
    title: 'Rajasthani & Punjabi Grandeur',
    subtitle: 'Syndicate Polki & Reverse Meenakari',
    copy: 'Bikaneri Jadau chokers with hand-strung Zambian emerald drops meet long Padmavati Rani Haars, emerald-fringed Maang Tikkas, and luminous Polki Chandbalis.',
    image: '/images/prod-kundan-choker.jpg',
    href: '/jewellery?style=Kundan',
  },
  {
    title: 'Bengali & Maharashtrian Grace',
    subtitle: 'Sabeki Filigree & Kolhapuri Saaj',
    copy: 'Delicate hand-woven gold lacework in Kolkata Chiks and red-white 22K Shakha-Pola pairs seamlessly with Pune’s 21-charm Kolhapuri Saaj and pearl-strung Peshwai Nath.',
    image: '/images/prod-bangles-kadas.jpg',
    href: '/jewellery?region=Bengali',
  },
];

export default function BridalPage() {
  const { trousseauChecked, toggleTrousseauItem } = useSwarnikaStore();
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [consultType, setConsultType] = useState<'Video' | 'In-Store'>('Video');
  const [consultName, setConsultName] = useState('');
  const [consultPhone, setConsultPhone] = useState('');
  const [consultCity, setConsultCity] = useState('Mumbai');
  const [consultDate, setConsultDate] = useState('2026-12-26');
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const bridalProducts = allProducts
    .filter((p) => p.occasion.includes('Wedding') && p.metal !== 'Silver')
    .slice(0, 8);

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultName.trim() || !consultPhone.trim()) return;
    setConsultSubmitted(true);
  };

  return (
    <div className="bg-cream">
      {/* Editorial Hero */}
      <section className="relative h-[480px] sm:h-[580px] bg-maroon-dark overflow-hidden">
        <Image
          src="/images/hero-bridal.jpg"
          alt="Swarnika Vivaah Royal Indian Bride"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%), linear-gradient(to right, rgba(20,10,8,0.72), rgba(20,10,8,0.28) 55%, transparent)',
          }}
        />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
          <div className="max-w-xl text-cream space-y-4">
            <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
              SWARNIKA VIVAAH • BRIDAL EDITION
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
              Crafted for Your Sacred Promises
            </h1>
            <p className="text-base text-cream/90 leading-relaxed">
              An editorial journey through India&apos;s bridal traditions—curated heirloom sets,
              transparent weight-to-rupee pricing, and dedicated bridal stylists.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#trousseau"
                className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Build Trousseau Checklist
              </a>
              <a
                href="#consultation"
                className="px-6 py-3 rounded-full border border-gold text-cream text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-white/10 transition-colors"
              >
                Book Bridal Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Bride Stories (CREAM) */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Regional Heritage
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink mt-1">
              Brides of India
            </h2>
            <HeritageDivider />
          </div>

          <div className="space-y-10">
            {REGIONAL_STORIES.map((story, idx) => (
              <div
                key={story.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-sand border border-gold/40 p-6 sm:p-8"
              >
                <div
                  className={`lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/40 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover"
                  />
                </div>
                <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                    {story.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-maroon">
                    {story.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed">
                    {story.copy}
                  </p>
                  <Link
                    href={story.href}
                    className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:text-maroon-dark"
                  >
                    <span>Shop {story.title} Looks</span>
                    <ArrowRight className="w-4 h-4 text-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Bridal Sets Showcase (SAND) */}
      <section className="bg-sand py-16 sm:py-20 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                BIS 22K Hallmarked
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
                Signature Bridal Sets &amp; Heirloom Haars
              </h2>
            </div>
            <Link
              href="/jewellery?occasion=Wedding"
              className="text-[13px] font-medium uppercase tracking-[0.12em] text-maroon hover:underline"
            >
              View All Wedding Pieces →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {bridalProducts.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
            ))}
          </div>
        </div>
      </section>

      {/* Build Your Bridal Trousseau Checklist (CREAM) */}
      <section id="trousseau" className="bg-cream py-16 sm:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-sand border border-gold/50 p-6 sm:p-10 luxury-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald text-cream text-[13px] font-medium uppercase tracking-[0.12em]">
                <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                <span>Interactive Planner</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                Build Your Bridal Trousseau
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Keep track of every essential ornament across Haldi, Mehendi, Sangeet, and Muhurtham.
                Your checklist saves automatically in this browser.
              </p>
              <div className="p-5 rounded-2xl bg-maroon text-cream space-y-1">
                <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
                  Trousseau Progress
                </p>
                <p className="font-serif text-3xl font-medium">
                  {trousseauChecked.length} of {TROUSSEAU_CHECKLIST.length} Selected
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {TROUSSEAU_CHECKLIST.map((item) => {
                const checked = trousseauChecked.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleTrousseauItem(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                      checked
                        ? 'bg-cream border-maroon'
                        : 'bg-cream/85 border-gold/40 hover:border-gold'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-maroon border-maroon text-cream'
                            : 'border-gold bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div>
                        <p className="font-medium text-sm text-ink">{item.title}</p>
                        <p className="text-[13px] text-muted mt-0.5">{item.note}</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-medium text-maroon shrink-0">{item.budget}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Book Bridal Consultation Form (SAND) */}
      <section id="consultation" className="bg-sand py-16 sm:py-20 border-t border-gold/25 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-maroon text-cream p-8 sm:p-10 border border-gold space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
                One-on-One Stylist
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cream">
                Book a Bridal Jewellery Consultation
              </h2>
              <p className="text-base text-cream/90">
                Meet our senior gemmologist over HD Video Call or reserve a private bridal lounge at
                our Bandra, South Ex, Jaipur, Chennai, or Kolkata flagship.
              </p>
            </div>

            {consultSubmitted ? (
              <div className="bg-maroon-dark border border-gold/50 rounded-2xl p-6 text-center space-y-2">
                <p className="font-serif text-2xl text-gold-light">
                  Consultation Confirmed for {consultName}
                </p>
                <p className="text-sm text-cream/90">
                  Format: {consultType} ({consultCity}) on {consultDate}. Our bridal concierge will
                  reach out on {consultPhone} within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-4">
                <div className="flex gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => setConsultType('Video')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                      consultType === 'Video'
                        ? 'bg-gold text-ink border-gold'
                        : 'border-gold text-cream hover:bg-white/10'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    <span>Video Call</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConsultType('In-Store')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                      consultType === 'In-Store'
                        ? 'bg-gold text-ink border-gold'
                        : 'border-gold text-cream hover:bg-white/10'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>In-Store Lounge</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={consultName}
                    onChange={(e) => setConsultName(e.target.value)}
                    placeholder="Bride / Family Name"
                    className="px-4 py-3 rounded-xl bg-maroon-dark border border-gold/50 text-sm text-cream placeholder:text-cream/75 focus:border-gold-light focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={consultPhone}
                    onChange={(e) => setConsultPhone(e.target.value)}
                    placeholder="WhatsApp / Mobile Number"
                    className="px-4 py-3 rounded-xl bg-maroon-dark border border-gold/50 text-sm text-cream placeholder:text-cream/75 focus:border-gold-light focus:outline-none"
                  />
                  <select
                    value={consultCity}
                    onChange={(e) => setConsultCity(e.target.value)}
                    aria-label="Preferred city"
                    className="px-4 py-3 rounded-xl bg-maroon-dark border border-gold/50 text-sm text-cream focus:border-gold-light focus:outline-none"
                  >
                    <option>Mumbai</option>
                    <option>New Delhi</option>
                    <option>Bengaluru</option>
                    <option>Jaipur</option>
                    <option>Chennai</option>
                    <option>Kolkata</option>
                  </select>
                  <input
                    type="date"
                    value={consultDate}
                    onChange={(e) => setConsultDate(e.target.value)}
                    aria-label="Preferred date"
                    className="px-4 py-3 rounded-xl bg-maroon-dark border border-gold/50 text-sm text-cream focus:border-gold-light focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  Reserve Private Bridal Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
