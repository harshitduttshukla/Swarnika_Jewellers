'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { liveRates } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export function AnnouncementBar() {
  const messages = [
    {
      text: `Today's Gold Rate: 22K ${formatINR(liveRates.gold22k)}/g | 24K ${formatINR(liveRates.gold24k)}/g | Silver ${formatINR(liveRates.silver)}/g`,
      href: '/gold-rate',
    },
    {
      text: 'BIS Hallmarked • 100% HUID Certified Jewellery',
      href: '/guide/how-to-check-bis-hallmark-and-huid',
    },
    {
      text: 'Free 100% Insured Armoured Shipping Across India',
      href: '/policies/shipping',
    },
    {
      text: 'Lifetime Exchange & Transparent Buyback Guarantee',
      href: '/policies/exchange',
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [messages.length]);

  const current = messages[index];

  return (
    <div className="bg-maroon text-cream text-[13px] py-2 px-4 border-b border-gold/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + messages.length) % messages.length)}
          className="p-0.5 text-gold-light hover:text-cream transition-colors hidden sm:inline-flex"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <Link
          href={current.href}
          className="flex-1 text-center flex items-center justify-center gap-1.5 font-medium tracking-wide hover:text-gold-light transition-colors truncate"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-light shrink-0 hidden sm:inline" />
          <span className="truncate">{current.text}</span>
        </Link>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % messages.length)}
          className="p-0.5 text-gold-light hover:text-cream transition-colors hidden sm:inline-flex"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
