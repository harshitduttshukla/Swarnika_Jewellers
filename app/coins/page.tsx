'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, ShoppingBag, Award } from 'lucide-react';
import { allProducts } from '@/lib/catalog';
import { calculatePriceBreakup, liveRates } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { useSwarnikaStore } from '@/lib/store';

export default function GoldCoinsPage() {
  const { addToCart } = useSwarnikaStore();

  const bullionProducts = allProducts.filter(
    (p) => p.category === 'Gold Coins & Bars' || p.slug === 'shubh-ganesh-silver-coin-50g'
  );

  return (
    <div className="bg-cream pb-20 space-y-12">
      <section className="bg-maroon text-cream py-14 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
              24K 999.9 FINENESS • CERTICARD ASSURED
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
              24K Pure Gold Coins &amp; Bullion Bars
            </h1>
            <p className="text-base text-cream/90 max-w-xl leading-relaxed">
              Available from auspicious 1g Lakshmi coins to 100g investment bars, sealed in
              tamper-evident assay packaging with 100% lifetime value exchange.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maroon-dark border border-gold text-[13px] text-gold-light">
              <Award className="w-4 h-4 text-gold-light" />
              <span>Today&apos;s 24K Bullion Base Rate: {formatINR(liveRates.gold24k)}/g</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-64 rounded-2xl overflow-hidden border border-gold">
            <Image
              src="/images/prod-gold-coins.jpg"
              alt="24K 999.9 Pure Gold Coins and Bullion"
              fill
              priority
              sizes="500px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bullionProducts.map((coin) => {
          const breakup = calculatePriceBreakup(coin);
          return (
            <div
              key={coin.id}
              className="rounded-2xl bg-sand border border-gold/45 p-5 flex flex-col justify-between gap-4 hover:border-gold hover:luxury-card-shadow transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <Link
                    href={`/product/${coin.slug}`}
                    className="relative w-24 h-24 rounded-xl overflow-hidden border border-gold/40 shrink-0"
                  >
                    <Image
                      src={coin.images[0]}
                      alt={coin.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald text-cream text-[13px] font-medium uppercase tracking-[0.12em]">
                      {coin.purity} • {coin.netWeight} g
                    </span>
                    <Link href={`/product/${coin.slug}`}>
                      <h2 className="font-serif text-xl font-medium text-ink hover:text-maroon mt-1">
                        {coin.name}
                      </h2>
                    </Link>
                    <p className="text-xl font-medium text-maroon mt-1 tabular-nums">
                      {formatINR(breakup.total)}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed">{coin.description}</p>

                <div className="text-[13px] bg-cream rounded-lg p-3 border border-gold/30 space-y-1 text-muted">
                  <div className="flex justify-between">
                    <span>Metal ({coin.netWeight}g × {formatINR(breakup.ratePerGram)})</span>
                    <span className="font-medium text-ink">{formatINR(breakup.metalValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minting &amp; Assay ({coin.makingChargePercent}%)</span>
                    <span className="font-medium text-ink">{formatINR(breakup.makingCharges)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (3%)</span>
                    <span className="font-medium text-ink">{formatINR(breakup.gst)}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      productId: coin.id,
                      purity: coin.purity,
                      size: coin.sizes?.[0],
                    })
                  }
                  className="flex-1 py-2.5 px-4 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Quick Buy</span>
                </button>
                <Link
                  href={`/product/${coin.slug}`}
                  className="py-2.5 px-4 rounded-full border border-gold text-ink text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-cream transition-colors"
                >
                  Details
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-sm text-muted flex items-center justify-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald shrink-0" />
        <span>
          Every Swarnika 24K coin &amp; bar ships in tamper-evident sealed packaging with 100%
          value exchange towards future jewellery purchases.
        </span>
      </section>
    </div>
  );
}
