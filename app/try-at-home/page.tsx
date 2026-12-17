'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Home, Check, CheckCircle2, ShieldCheck } from 'lucide-react';
import { allProducts } from '@/lib/catalog';
import { getProductPrice } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { useSwarnikaStore } from '@/lib/store';

const TIME_SLOTS = [
  '10:30 AM – 12:30 PM',
  '1:00 PM – 3:00 PM',
  '3:30 PM – 5:30 PM',
  '6:00 PM – 8:00 PM',
];

export default function TryAtHomePage() {
  const { tryAtHomeSelection, toggleTryAtHomeItem, clearTryAtHomeSelection } = useSwarnikaStore();
  const [pincode, setPincode] = useState('400050');
  const [date, setDate] = useState('2026-12-23');
  const [slot, setSlot] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [booked, setBooked] = useState(false);

  const eligibleProducts = allProducts.filter((p) => p.tryAtHome);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || tryAtHomeSelection.length === 0) return;
    setBooked(true);
  };

  return (
    <div className="bg-cream pb-20 space-y-12">
      <section className="bg-maroon text-cream py-12 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald border border-gold/50 text-cream text-[13px] uppercase tracking-[0.12em] font-medium">
            <Home className="w-3.5 h-3.5 text-gold-light" />
            <span>COMPLIMENTARY HOME SERVICE</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
            Free Try at Home Booking
          </h1>
          <p className="text-base text-cream/90 max-w-2xl">
            Pick up to 5 designs below. Our certified jewellery consultant arrives at your doorstep
            with live BIS HUID verification and zero obligation to purchase.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Design Picker */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              1. Choose up to 5 Designs ({tryAtHomeSelection.length}/5 selected)
            </h2>
            {tryAtHomeSelection.length > 0 && (
              <button
                type="button"
                onClick={clearTryAtHomeSelection}
                className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline"
              >
                Clear selection
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {eligibleProducts.map((p) => {
              const selected = tryAtHomeSelection.includes(p.id);
              const disabled = !selected && tryAtHomeSelection.length >= 5;
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleTryAtHomeItem(p.id)}
                  className={`text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
                    selected
                      ? 'bg-sand border-maroon shadow-xs'
                      : disabled
                      ? 'bg-sand/40 border-gold/20 opacity-55 cursor-not-allowed'
                      : 'bg-sand/65 border-gold/40 hover:border-gold'
                  }`}
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gold/35">
                    <Image src={p.images[0]} alt={p.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-ink truncate">{p.name}</p>
                    <p className="text-[13px] text-muted">
                      {p.purity} • {p.netWeight} g
                    </p>
                    <p className="text-[14px] font-medium text-maroon mt-0.5">
                      {formatINR(getProductPrice(p))}
                    </p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-maroon border-maroon text-cream'
                        : 'border-gold bg-cream'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Appointment Form */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-sand border border-gold/50 p-6 space-y-5 sticky top-28 luxury-card-shadow">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              2. Schedule Your Home Visit
            </h2>

            {booked ? (
              <div className="p-5 rounded-xl bg-cream border border-emerald text-ink space-y-2 text-sm">
                <p className="font-medium flex items-center gap-2 text-emerald">
                  <CheckCircle2 className="w-5 h-5" />
                  Try-at-Home Visit Confirmed!
                </p>
                <p className="text-muted">
                  Our stylist will visit <strong className="text-ink">{name}</strong> at pincode{' '}
                  <strong className="text-ink">{pincode}</strong> on{' '}
                  <strong className="text-ink">{date}</strong> ({slot}) with{' '}
                  {tryAtHomeSelection.length} selected designs.
                </p>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="text-maroon underline font-medium text-[13px] pt-1"
                >
                  Modify appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="tah-pin" className="text-[13px] font-medium text-ink block mb-1">
                      Pincode
                    </label>
                    <input
                      id="tah-pin"
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink focus:border-maroon focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="tah-date" className="text-[13px] font-medium text-ink block mb-1">
                      Preferred Date
                    </label>
                    <input
                      id="tah-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink focus:border-maroon focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-[13px] font-medium text-ink block mb-1.5">
                    Select 2-Hour Slot
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`py-2 px-2.5 rounded-lg text-[13px] font-medium border ${
                          slot === s
                            ? 'bg-maroon text-cream border-maroon'
                            : 'bg-cream border-gold text-ink'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number (for OTP verification)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat / House No, Building, Landmark"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={tryAtHomeSelection.length === 0}
                  className="w-full py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium disabled:opacity-50 transition-colors"
                >
                  Confirm Free Try at Home ({tryAtHomeSelection.length})
                </button>

                <p className="text-[13px] text-muted flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
                  <span>Zero fees • Insured specialist escort • No purchase obligation</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
