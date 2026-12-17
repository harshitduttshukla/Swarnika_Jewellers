'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useSwarnikaStore } from '@/lib/store';
import { getProductById } from '@/lib/catalog';
import { calculatePriceBreakup } from '@/lib/pricing';
import { formatINR } from '@/lib/format';

export function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
  } = useSwarnikaStore();

  if (!isCartDrawerOpen) return null;

  const detailedItems = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      const breakup = calculatePriceBreakup(product, item.purity);
      return { ...item, product, unitPrice: breakup.total };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const subtotal = detailedItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside
        className="relative w-full max-w-md bg-cream h-full shadow-2xl border-l border-gold/40 flex flex-col z-10"
        aria-label="Shopping Bag"
      >
        <div className="p-5 border-b border-gold/30 flex items-center justify-between bg-sand">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-maroon" />
            <h2 className="font-serif text-2xl font-medium text-ink">
              Your Jewellery Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="p-1.5 rounded-full hover:bg-gold/15 text-ink"
            aria-label="Close bag drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {detailedItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-sand mx-auto flex items-center justify-center text-maroon border border-gold/40">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="font-serif text-2xl font-medium text-ink">Your bag is currently empty</p>
              <p className="text-sm text-muted max-w-xs mx-auto">
                Explore hallmarked 22K gold heirlooms, bridal Polki sets, and 925 sterling silver treasures.
              </p>
              <Link
                href="/jewellery"
                onClick={() => setCartDrawerOpen(false)}
                className="inline-block px-6 py-2.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Explore Jewellery
              </Link>
            </div>
          ) : (
            detailedItems.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3.5 rounded-xl bg-sand border border-gold/35"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  onClick={() => setCartDrawerOpen(false)}
                  className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gold/30"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="text-[15px] font-medium text-ink hover:text-maroon truncate"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="text-muted hover:text-maroon p-0.5"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[13px] text-muted mt-0.5">
                    {item.purity} • {item.product.netWeight} g
                    {item.size ? ` • Size ${item.size}` : ''}
                  </p>
                  {item.engraving && (
                    <p className="text-[13px] text-maroon mt-0.5">
                      Engraving: &ldquo;{item.engraving}&rdquo;
                    </p>
                  )}

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-gold rounded-full bg-cream">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, item.quantity - 1)}
                        className="p-1.5 text-ink hover:text-maroon"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-[13px] font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, item.quantity + 1)}
                        className="p-1.5 text-ink hover:text-maroon"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[15px] font-medium text-ink tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="p-5 border-t border-gold/40 bg-sand space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Estimated Total (incl. 3% GST)</span>
              <span className="font-serif text-2xl font-medium text-maroon tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="text-[13px] text-muted flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
              Complimentary 100% insured delivery &amp; BIS HUID certificate included.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="py-3 rounded-full border border-gold text-ink text-center text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-cream transition-colors"
              >
                View Full Bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-center text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
