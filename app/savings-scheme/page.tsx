'use client';

import { useState } from 'react';
import Link from 'next/link';
import { calculateSavingsScheme, liveRates } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { Calculator, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SavingsSchemePage() {
  const [monthlyAmount, setMonthlyAmount] = useState(10000);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [submitted, setSubmitted] = useState(false);

  const calc = calculateSavingsScheme(monthlyAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-cream pb-20 space-y-16">
      {/* Header */}
      <section className="bg-maroon text-cream py-14 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald border border-gold/50 text-cream text-[13px] uppercase tracking-[0.12em] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-gold-light" />
            <span>SWARNA VRIDDHI • 11 + 1 PLAN</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
            Pay 11 Monthly Instalments, Swarnika Pays the 12th
          </h1>
          <p className="text-base text-cream/90 max-w-2xl mx-auto">
            Plan weddings, Dhanteras, or milestone heirloom gifts effortlessly with an assured
            100% 12th-month bonus instalment redeemable on 22K &amp; 18K jewellery.
          </p>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-sand border border-gold/50 p-6 sm:p-10 luxury-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.12em] text-maroon">
              <Calculator className="w-4 h-4 text-gold" />
              <span>Maturity Value Calculator</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <label htmlFor="monthly-slider" className="text-base font-medium text-ink">
                  Monthly Instalment
                </label>
                <span className="font-serif text-4xl font-medium text-maroon tabular-nums">
                  {formatINR(monthlyAmount)}
                </span>
              </div>

              <input
                id="monthly-slider"
                type="range"
                min={2000}
                max={100000}
                step={1000}
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                className="w-full swarnika-range"
              />

              <div className="flex justify-between text-[13px] text-muted">
                <span>₹2,000/mo</span>
                <span>₹25,000/mo</span>
                <span>₹1,00,000/mo</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[5000, 10000, 20000, 50000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMonthlyAmount(preset)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium border transition-colors ${
                    monthlyAmount === preset
                      ? 'bg-maroon text-cream border-maroon'
                      : 'bg-cream border-gold text-ink hover:bg-sand'
                  }`}
                >
                  {formatINR(preset)}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-maroon text-cream p-6 sm:p-8 space-y-4">
            <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
              12-Month Redemption Summary
            </p>
            <div className="space-y-3 text-base">
              <div className="flex justify-between border-b border-cream/20 pb-2.5">
                <span className="text-cream/85">Your 11 Instalments</span>
                <span className="font-medium tabular-nums">{formatINR(calc.customerPaid)}</span>
              </div>
              <div className="flex justify-between border-b border-cream/20 pb-2.5 text-gold-light">
                <span>Swarnika 12th Month Bonus (100%)</span>
                <span className="font-medium tabular-nums">+ {formatINR(calc.swarnikaBonus)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-1">
                <span className="font-medium">Total Jewellery Value</span>
                <span className="font-serif text-3xl sm:text-4xl font-medium text-gold-light tabular-nums">
                  {formatINR(calc.totalMaturityValue)}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-maroon-dark border border-gold/40 text-sm text-cream/90">
              At today&apos;s 22K rate ({formatINR(liveRates.gold22k)}/g), your maturity value equals
              approximately <strong className="text-gold-light">{calc.approxGold22kGrams} g</strong>{' '}
              of 22K hallmarked gold jewellery.
            </div>
          </div>
        </div>
      </section>

      {/* How It Works + Enquiry Form */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-serif text-3xl font-medium text-ink">
            How Swarna Vriddhi Works
          </h2>
          <div className="space-y-4">
            {[
              {
                step: '01',
                title: 'Choose Your Fixed Monthly Plan',
                desc: 'Start from ₹2,000/month upwards and pay 11 equal monthly instalments.',
              },
              {
                step: '02',
                title: 'Receive 100% 12th-Month Bonus',
                desc: 'In Month 12, Swarnika contributes an amount equal to one full monthly instalment.',
              },
              {
                step: '03',
                title: 'Redeem Online or In Any Showroom',
                desc: 'Apply the maturity value towards 22K, 18K gold or diamond jewellery at prevailing rates.',
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-4 p-4 rounded-2xl bg-sand border border-gold/35">
                <span className="font-serif text-3xl font-medium text-maroon shrink-0">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink">{s.title}</h3>
                  <p className="text-sm text-muted mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-muted flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
            <span>
              Note: Online enrolment uses an enquiry callback — our branch officer assists with KYC
              &amp; standing instructions (no automated gateway deduction on this preview site).
            </span>
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-sand border border-gold/45 p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              Enrol / Request Plan Callback
            </h2>
            {submitted ? (
              <div className="p-5 rounded-xl bg-cream border border-emerald space-y-2 text-ink">
                <div className="flex items-center gap-2 font-medium text-sm text-emerald">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Enquiry Registered for {formatINR(monthlyAmount)}/month Plan</span>
                </div>
                <p className="text-sm text-muted">
                  Thank you, {name}. Our {city} Savings Desk will contact you on {phone} with your
                  KYC passbook setup. You can also view sample passbook status in{' '}
                  <Link href="/account" className="underline font-medium text-maroon">
                    My Account
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name (as per PAN / Aadhaar)"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile Number"
                    className="px-4 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="px-4 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                  />
                </div>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-label="Preferred showroom city"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink focus:border-maroon focus:outline-none"
                >
                  <option>Mumbai</option>
                  <option>New Delhi</option>
                  <option>Bengaluru</option>
                  <option>Jaipur</option>
                  <option>Chennai</option>
                  <option>Kolkata</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  Request Enrolment ({formatINR(monthlyAmount)}/mo)
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
