'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, ShoppingBag, Heart, Star, ExternalLink } from 'lucide-react';
import type { Product } from '@/lib/types';
import { calculatePriceBreakup } from '@/lib/pricing';
import { formatINR, formatWeight } from '@/lib/format';
import { useSwarnikaStore } from '@/lib/store';
import { PriceBreakup } from './PriceBreakup';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart, wishlist, toggleWishlist } = useSwarnikaStore();

  if (!product) return null;

  const breakup = calculatePriceBreakup(product);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-ink/60 backdrop-blur-xs" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickview-title"
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-cream border border-gold shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-cream/95 text-ink hover:text-maroon border border-gold"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:col-span-5 relative aspect-square md:aspect-auto min-h-[280px] bg-sand">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 350px"
            className="object-cover"
          />
          {product.tryAtHome && (
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald text-cream text-[13px] font-medium uppercase tracking-[0.12em]">
              Try at Home
            </span>
          )}
        </div>

        <div className="md:col-span-7 p-6 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-[13px] text-muted">
              <span className="uppercase tracking-[0.12em] text-maroon font-medium">
                {product.metal} • {product.purity}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-ink">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                {product.rating} ({product.reviewsCount})
              </span>
            </div>
            <h2 id="quickview-title" className="font-serif text-2xl sm:text-3xl font-medium text-ink mt-1">
              {product.name}
            </h2>
            <p className="text-xl font-medium text-maroon mt-1">
              {formatINR(breakup.total)}
              <span className="text-[13px] font-normal text-muted ml-2">
                (Net {formatWeight(product.netWeight)} • HUID {product.huid})
              </span>
            </p>
          </div>

          <p className="text-sm text-muted leading-relaxed">{product.description}</p>

          <PriceBreakup product={product} />

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                addToCart({
                  productId: product.id,
                  purity: product.purity,
                  size: product.sizes?.[0],
                });
                onClose();
              }}
              className="flex-1 min-w-[160px] py-3 px-5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-full border transition-colors ${
                isWishlisted
                  ? 'border-maroon bg-maroon/10 text-maroon'
                  : 'border-gold text-ink hover:bg-sand'
              }`}
              aria-label="Toggle wishlist"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-maroon' : ''}`} />
            </button>

            <Link
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="py-3 px-4 rounded-full border border-gold text-ink hover:bg-sand text-[13px] uppercase tracking-[0.12em] font-medium inline-flex items-center gap-1.5"
            >
              <span>Full Details</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
