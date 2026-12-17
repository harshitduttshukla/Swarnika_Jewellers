'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Eye, Home, Star } from 'lucide-react';
import type { Product } from '@/lib/types';
import { getProductPrice } from '@/lib/pricing';
import { formatINR, formatWeight } from '@/lib/format';
import { useSwarnikaStore } from '@/lib/store';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  theme?: 'gold' | 'silver';
}

export function ProductCard({ product, onQuickView, theme = 'gold' }: ProductCardProps) {
  const { wishlist, toggleWishlist } = useSwarnikaStore();
  const [hovered, setHovered] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const price = getProductPrice(product);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const isSilverTheme = theme === 'silver' || product.metal === 'Silver';

  return (
    <article
      className={`group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col ${
        isSilverTheme
          ? 'bg-cream border-silver hover:border-ink/40 hover:shadow-md'
          : 'bg-sand/55 border-gold/40 hover:border-gold hover:luxury-card-shadow'
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container with 2nd Image Hover Swap & Smooth Zoom */}
      <div className="relative aspect-square overflow-hidden bg-cream">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={hovered && secondaryImage !== primaryImage ? secondaryImage : primaryImage}
            alt={`${product.name} — ${product.purity} ${product.metal}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 pointer-events-none">
          {product.isBestseller && (
            <span className="px-2.5 py-0.5 rounded-full bg-maroon text-cream text-[13px] font-medium uppercase tracking-[0.12em]">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald text-cream text-[13px] font-medium uppercase tracking-[0.12em]">
              New
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-cream/95 backdrop-blur-xs border border-gold flex items-center justify-center text-ink hover:text-maroon transition-colors"
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-maroon text-maroon' : ''}`} />
        </button>

        {/* Bottom-left Try at Home Tag */}
        {product.tryAtHome && (
          <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cream/95 border border-gold text-[13px] font-medium text-ink pointer-events-none">
            <Home className="w-3.5 h-3.5 text-emerald" />
            <span>Try at Home</span>
          </div>
        )}

        {/* Quick View Hover Button */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-ink/90 text-cream text-[13px] uppercase tracking-[0.12em] font-medium inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-maroon"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Product Info (14-15px product card text) */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2 bg-cream">
        <div>
          <div className="flex items-center justify-between gap-2 text-[14px] text-muted">
            <span className="font-medium">
              {product.purity} • {formatWeight(product.netWeight)}
            </span>
            <span className="inline-flex items-center gap-1 text-ink text-[14px]">
              <Star className="w-3.5 h-3.5 fill-gold text-gold" />
              <span>{product.rating.toFixed(1)}</span>
            </span>
          </div>

          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-[15px] font-medium text-ink hover:text-maroon transition-colors line-clamp-2 mt-1 leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="pt-1.5 flex items-baseline justify-between gap-2 border-t border-gold/25">
          <p className="text-[15px] font-medium text-maroon tabular-nums">
            {formatINR(price)}
          </p>
          <span className="text-[13px] text-muted hidden sm:inline">
            Incl. 3% GST
          </span>
        </div>
      </div>
    </article>
  );
}
