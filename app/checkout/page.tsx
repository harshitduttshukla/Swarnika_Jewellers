'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useSwarnikaStore } from '@/lib/store';
import { getProductById } from '@/lib/catalog';
import { calculatePriceBreakup } from '@/lib/pricing';
import { formatINR } from '@/lib/format';

export default function CheckoutPage() {
  const {
    cart,
    addresses,
    giftWrap,
    couponCode,
    placeMockOrder,
    clearCart,
  } = useSwarnikaStore();

  const defaultAddr = addresses[0];
  const [fullName, setFullName] = useState(defaultAddr?.fullName || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || '');
  const [line1, setLine1] = useState(defaultAddr?.line1 || '');
  const [city, setCity] = useState(defaultAddr?.city || 'Mumbai');
  const [stateName, setStateName] = useState(defaultAddr?.state || 'Maharashtra');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '400050');
  const [deliveryMode, setDeliveryMode] = useState<'Insured Courier' | 'Showroom Pickup'>(
    'Insured Courier'
  );
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe / BHIM)');
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  const items = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      const breakup = calculatePriceBreakup(product, item.purity);
      return { ...item, product, breakup };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const totalMaking = items.reduce((s, i) => s + i.breakup.makingCharges * i.quantity, 0);
  const grossTotal = items.reduce((s, i) => s + i.breakup.total * i.quantity, 0);
  const discountRate =
    couponCode === 'BRIDAL10' ? 0.1 : couponCode === 'SWARNA5' || couponCode === 'FIRSTGOLD' ? 0.05 : 0;
  const finalTotal = Math.max(0, grossTotal - Math.round(totalMaking * discountRate));

  const codEligible = finalTotal <= 50000;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    // TODO: Integrate Razorpay Checkout SDK (`window.Razorpay`) + backend `/api/orders/verify` signature verification before finalizing live orders.
    const id = placeMockOrder({
      paymentMethod,
      totalAmount: finalTotal,
      giftWrap,
      address: `${line1}, ${city}, ${stateName} ${pincode}`,
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        purity: i.purity,
        quantity: i.quantity,
        price: i.breakup.total * i.quantity,
      })),
    });
    clearCart();
    setPlacedOrderId(id);
  };

  if (placedOrderId) {
    return (
      <div className="bg-cream max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald text-cream mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
          Demo Order Confirmed • No Payment Charged
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink">
          Thank You, {fullName || 'Guest'}!
        </h1>
        <p className="text-base text-muted">
          Your simulated Swarnika Order <strong className="text-ink">{placedOrderId}</strong> has been recorded in your
          Account history. Payment selected: <strong className="text-ink">{paymentMethod}</strong> ({deliveryMode}).
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/account"
            className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
          >
            View Order in My Account
          </Link>
          <Link
            href="/jewellery"
            className="px-6 py-3 rounded-full border border-gold text-ink hover:bg-sand text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-20 space-y-8">
      <div className="border-b border-gold/30 pb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink">
          Secure Checkout
        </h1>
        <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
          <Lock className="w-4 h-4 text-maroon" />
          <span>UI Preview Only • Razorpay Gateway Integration Ready</span>
        </span>
      </div>

      {items.length === 0 ? (
        <div className="p-10 rounded-2xl bg-sand border border-gold/45 text-center space-y-3">
          <p className="font-serif text-2xl font-medium text-ink">Your bag is empty</p>
          <Link href="/jewellery" className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon underline">
            Explore Swarnika Jewellery →
          </Link>
        </div>
      ) : (
        <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Address Section */}
            <section className="rounded-2xl bg-sand border border-gold/45 p-6 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-ink">
                1. Delivery &amp; Pan-India Insurance Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name (matches Government ID for OTP delivery)"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number"
                  className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="6-Digit Pincode"
                  className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="House / Flat / Street Address"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="State"
                  className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
              </div>
            </section>

            {/* Delivery Options */}
            <section className="rounded-2xl bg-sand border border-gold/45 p-6 space-y-3">
              <h2 className="font-serif text-2xl font-medium text-ink">
                2. Delivery Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      mode: 'Insured Courier' as const,
                      sub: 'Free Armoured Delivery • OTP + ID Verification',
                    },
                    {
                      mode: 'Showroom Pickup' as const,
                      sub: 'Collect from Mumbai, Delhi, Jaipur, Chennai, Bengaluru or Kolkata',
                    },
                  ]
                ).map((opt) => (
                  <button
                    key={opt.mode}
                    type="button"
                    onClick={() => setDeliveryMode(opt.mode)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      deliveryMode === opt.mode
                        ? 'border-maroon bg-cream'
                        : 'border-gold/45 bg-cream/70'
                    }`}
                  >
                    <p className="font-medium text-sm text-ink">{opt.mode}</p>
                    <p className="text-[13px] text-muted mt-1">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Payment Methods UI (Razorpay TODO Stub) */}
            <section className="rounded-2xl bg-sand border border-gold/45 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  3. Payment Mode (UI Preview)
                </h2>
                <span className="text-[13px] text-maroon font-medium">
                  Razorpay Ready
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: 'UPI (GPay / PhonePe / BHIM)', icon: Smartphone, disabled: false },
                  { label: 'Credit / Debit Cards (Visa, Mastercard, RuPay)', icon: CreditCard, disabled: false },
                  { label: 'Net Banking (HDFC, ICICI, SBI, Axis)', icon: Building2, disabled: false },
                  {
                    label: `No-Cost EMI (from ${formatINR(Math.round(finalTotal / 12))}/mo)`,
                    icon: CreditCard,
                    disabled: false,
                  },
                  {
                    label: codEligible
                      ? 'Cash on Delivery (Eligible up to ₹50,000)'
                      : 'Cash on Delivery (Unavailable for orders above ₹50,000)',
                    icon: Banknote,
                    disabled: !codEligible,
                  },
                ].map((pm) => {
                  const Icon = pm.icon;
                  return (
                    <label
                      key={pm.label}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        pm.disabled
                          ? 'opacity-50 cursor-not-allowed bg-cream border-gold/25'
                          : paymentMethod === pm.label
                          ? 'border-maroon bg-cream'
                          : 'border-gold/45 bg-cream/70 hover:border-gold'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        disabled={pm.disabled}
                        checked={paymentMethod === pm.label}
                        onChange={() => setPaymentMethod(pm.label)}
                        className="accent-maroon"
                      />
                      <Icon className="w-4 h-4 text-maroon shrink-0" />
                      <span className="text-sm font-medium text-ink">
                        {pm.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-sand border border-gold/50 p-6 space-y-4 sticky top-28 luxury-card-shadow">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Order Summary
              </h2>
              <div className="divide-y divide-gold/25 max-h-64 overflow-y-auto">
                {items.map((i) => (
                  <div key={i.key} className="py-2.5 flex justify-between gap-3 text-[13px]">
                    <div>
                      <p className="font-medium text-ink">
                        {i.product.name} × {i.quantity}
                      </p>
                      <p className="text-muted">
                        {i.purity} • {i.product.netWeight} g
                      </p>
                    </div>
                    <p className="font-medium tabular-nums">
                      {formatINR(i.breakup.total * i.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gold/35 pt-3 flex items-baseline justify-between">
                <span className="text-sm font-medium text-ink">Grand Total (incl. 3% GST)</span>
                <span className="font-serif text-3xl font-medium text-maroon tabular-nums">
                  {formatINR(finalTotal)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Place Demo Order ({formatINR(finalTotal)})
              </button>

              <p className="text-[13px] text-muted flex items-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                <span>
                  Note: Checkout is a frontend UI demonstration. No live transaction occurs until
                  Razorpay keys &amp; backend verification are configured.
                </span>
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
