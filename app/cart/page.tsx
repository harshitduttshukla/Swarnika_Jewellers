'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Gift,
  Tag,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useSwarnikaStore } from '@/lib/store';
import { getProductById } from '@/lib/catalog';
import { calculatePriceBreakup } from '@/lib/pricing';
import { formatINR } from '@/lib/format';

export default function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    giftWrap,
    giftMessage,
    setGiftWrap,
    couponCode,
    setCouponCode,
  } = useSwarnikaStore();

  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);

  const items = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      const breakup = calculatePriceBreakup(product, item.purity);
      return { ...item, product, breakup };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const totalMetal = items.reduce((s, i) => s + i.breakup.metalValue * i.quantity, 0);
  const totalStones = items.reduce((s, i) => s + i.breakup.stoneValue * i.quantity, 0);
  const totalMaking = items.reduce((s, i) => s + i.breakup.makingCharges * i.quantity, 0);
  const totalGst = items.reduce((s, i) => s + i.breakup.gst * i.quantity, 0);
  const grossTotal = items.reduce((s, i) => s + i.breakup.total * i.quantity, 0);

  const discountRate =
    couponCode === 'BRIDAL10' ? 0.1 : couponCode === 'SWARNA5' || couponCode === 'FIRSTGOLD' ? 0.05 : 0;
  const discountAmount = Math.round(totalMaking * discountRate);
  const finalTotal = Math.max(0, grossTotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponCode('');
      setCouponFeedback(null);
      return;
    }
    if (['SWARNA5', 'FIRSTGOLD', 'BRIDAL10'].includes(code)) {
      setCouponCode(code);
      setCouponFeedback(
        `Applied ${code}: ${code === 'BRIDAL10' ? '10%' : '5%'} off making charges!`
      );
    } else {
      setCouponFeedback('Try coupon SWARNA5 (5% off making) or BRIDAL10 (10% off making).');
    }
  };

  return (
    <div className="bg-cream max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20">
      <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink mb-8">
        Your Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)})
      </h1>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-sand border border-gold/45 p-12 text-center space-y-4">
          <ShoppingBag className="w-10 h-10 text-maroon mx-auto" />
          <p className="font-serif text-3xl font-medium text-ink">Your jewellery bag is empty</p>
          <p className="text-base text-muted max-w-md mx-auto">
            Browse 22K temple classics, 18K diamond daily wear, or 925 sterling silver pieces.
          </p>
          <Link
            href="/jewellery"
            className="inline-block px-7 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="rounded-2xl bg-sand border border-gold/45 p-4 sm:p-5 flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  className="relative w-28 h-28 rounded-xl overflow-hidden border border-gold/35 shrink-0"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="font-serif text-2xl font-medium text-ink hover:text-maroon"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-[13px] text-muted">
                        {item.purity} {item.product.metal} • Net {item.product.netWeight} g
                        {item.size ? ` • Size ${item.size}` : ''} • HUID {item.product.huid}
                      </p>
                      {item.engraving && (
                        <p className="text-[13px] text-maroon mt-0.5">
                          Custom Engraving: &ldquo;{item.engraving}&rdquo;
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="text-muted hover:text-maroon p-1"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-[13px] text-muted flex flex-wrap gap-x-4 gap-y-1 bg-cream px-3 py-2 rounded-lg border border-gold/25">
                    <span>Metal: {formatINR(item.breakup.metalValue)}</span>
                    {item.breakup.stoneValue > 0 && (
                      <span>Stones: {formatINR(item.breakup.stoneValue)}</span>
                    )}
                    <span>Making: {formatINR(item.breakup.makingCharges)}</span>
                    <span>GST (3%): {formatINR(item.breakup.gst)}</span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center border border-gold rounded-full bg-cream">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, item.quantity - 1)}
                        className="p-2 text-ink hover:text-maroon"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-[13px] font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, item.quantity + 1)}
                        className="p-2 text-ink hover:text-maroon"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xl font-medium text-maroon tabular-nums">
                      {formatINR(item.breakup.total * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Gift Wrap Option */}
            <div className="rounded-2xl bg-sand border border-gold/45 p-5 space-y-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Gift className="w-5 h-5 text-maroon" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      Complimentary Swarnika Velvet Gift Wrap &amp; Wax-Sealed Card
                    </p>
                    <p className="text-[13px] text-muted">
                      Hand-tied Banarasi ribbon pouch &amp; handwritten greeting note (Free)
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="w-4 h-4 accent-maroon"
                />
              </label>

              {giftWrap && (
                <textarea
                  rows={2}
                  value={giftMessage}
                  onChange={(e) => setGiftWrap(true, e.target.value)}
                  placeholder="Write your personalized blessing or gift message..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl bg-sand border border-gold/50 p-6 space-y-5 sticky top-28 luxury-card-shadow">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Order Price Summary
              </h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label htmlFor="coupon-input" className="text-[13px] font-medium text-muted flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-maroon" />
                  <span>Promo Code (Try SWARNA5 or BRIDAL10)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 px-3 py-2 rounded-lg bg-cream border border-gold text-[13px] uppercase text-ink focus:border-maroon focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg border border-gold bg-cream text-ink text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-gold transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p className="text-[13px] text-emerald font-medium">{couponFeedback}</p>
                )}
              </form>

              <div className="space-y-2 text-[13px] border-t border-gold/35 pt-4">
                <div className="flex justify-between">
                  <span className="text-muted">Metal Value</span>
                  <span className="font-medium tabular-nums">{formatINR(totalMetal)}</span>
                </div>
                {totalStones > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted">Stone Value</span>
                    <span className="font-medium tabular-nums">{formatINR(totalStones)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted">Making Charges</span>
                  <span className="font-medium tabular-nums">{formatINR(totalMaking)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">GST (3%)</span>
                  <span className="font-medium tabular-nums">{formatINR(totalGst)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald font-medium">
                    <span>Coupon Savings ({couponCode})</span>
                    <span>- {formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted">Insured Armoured Shipping</span>
                  <span className="font-medium text-emerald">FREE</span>
                </div>
              </div>

              <div className="border-t border-gold/35 pt-3 flex items-baseline justify-between">
                <span className="font-medium text-sm text-ink">Total Payable</span>
                <span className="font-serif text-3xl font-medium text-maroon tabular-nums">
                  {formatINR(finalTotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="block w-full py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-center text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Proceed to Secure Checkout
              </Link>

              <div className="text-[13px] text-muted space-y-1.5 pt-1">
                <p className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-maroon shrink-0" />
                  <span>Estimated insured delivery: 2–4 business days</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
                  <span>BIS HUID &amp; Lifetime Exchange Certificate inside box</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
