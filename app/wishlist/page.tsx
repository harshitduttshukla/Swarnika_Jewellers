'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useSwarnikaStore } from '@/lib/store';
import { getProductById } from '@/lib/catalog';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import type { Product } from '@/lib/types';

export default function WishlistPage() {
  const { wishlist } = useSwarnikaStore();
  const [quickView, setQuickView] = useState<Product | null>(null);

  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="bg-cream max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-gold/30 pb-5">
        <div>
          <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
            Saved Heirlooms
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink mt-1">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>
        <Link href="/jewellery" className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline">
          Explore More Designs →
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl bg-sand border border-gold/45 p-12 text-center space-y-4">
          <Heart className="w-10 h-10 text-maroon mx-auto" />
          <p className="font-serif text-2xl font-medium text-ink">No saved designs yet</p>
          <p className="text-base text-muted">
            Tap the heart icon on any necklace, jhumka, or silver payal to save it for later.
          </p>
          <Link
            href="/jewellery"
            className="inline-block px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
          >
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
          ))}
        </div>
      )}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
