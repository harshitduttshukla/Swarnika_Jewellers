'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { allProducts } from '@/lib/catalog';
import { liveRates } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import type { Product } from '@/lib/types';

const SILVER_TABS = [
  'All Silver',
  'Payal/Anklets',
  'Toe Rings',
  'Oxidised Jewellery',
  'Silver Rings',
  'Bracelets',
  'Silver Pooja Items & Coins',
  "Kids' Silver",
];

export default function SilverCollectionPage() {
  const [activeTab, setActiveTab] = useState('All Silver');
  const [quickView, setQuickView] = useState<Product | null>(null);

  const allSilver = allProducts.filter((p) => p.metal === 'Silver');
  const filteredSilver =
    activeTab === 'All Silver'
      ? allSilver
      : allSilver.filter((p) => p.category === activeTab);

  return (
    <div className="bg-silver-bg min-h-screen pb-20 text-ink">
      {/* Cool-toned Silver Hero */}
      <section className="relative bg-silver-ink text-cream overflow-hidden border-b border-silver">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-silver text-cream text-[13px] uppercase tracking-[0.12em] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-gold-light" />
              <span>CHANDI • 925 STERLING &amp; 999 PURE SILVER</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
              Swarnika Silver Studio
            </h1>
            <p className="text-base text-cream/90 leading-relaxed">
              From hand-antiqued Rajasthani oxidised chokers and musical ghungroo Payals to
              auspicious 999 pure silver pooja thalis and newborn Nazariya gifts.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-[13px]">
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-silver/50">
                <span className="text-cream/80 block text-[13px] uppercase tracking-[0.12em]">
                  925 Silver Rate
                </span>
                <strong className="text-lg font-medium text-cream">
                  {formatINR(liveRates.silver)}/g
                </strong>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-silver/50">
                <span className="text-cream/80 block text-[13px] uppercase tracking-[0.12em]">
                  999 Pure Pooja
                </span>
                <strong className="text-lg font-medium text-cream">
                  {formatINR(liveRates.silver999)}/g
                </strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-silver shadow-2xl">
            <Image
              src="/images/hero-silver.jpg"
              alt="Swarnika 925 Sterling Silver Collection"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Category Pills & Silver Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              Explore 925 &amp; 999 Silver Designs
            </h2>
            <p className="text-sm text-muted flex items-center gap-1.5 mt-1">
              <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
              <span>Every sterling piece carries a 925 purity mark and anti-tarnish pouch.</span>
            </p>
          </div>
          <Link
            href="/guide/how-to-clean-silver-jewellery"
            className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon underline hover:text-maroon-dark"
          >
            How to Care for 925 &amp; Oxidised Silver →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {SILVER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                activeTab === tab
                  ? 'bg-silver-ink text-cream border-silver-ink'
                  : 'bg-cream text-ink border-silver hover:border-ink'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredSilver.map((p) => (
            <ProductCard key={p.id} product={p} theme="silver" onQuickView={setQuickView} />
          ))}
        </div>
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
