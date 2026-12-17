'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Package, Heart, MapPin, PiggyBank, Plus } from 'lucide-react';
import { useSwarnikaStore } from '@/lib/store';
import { getProductById } from '@/lib/catalog';
import { formatINR } from '@/lib/format';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/lib/types';

export default function AccountPage() {
  const { orders, wishlist, addresses, addAddress } = useSwarnikaStore();
  const [tab, setTab] = useState<'orders' | 'wishlist' | 'addresses' | 'savings'>('orders');
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [newLabel, setNewLabel] = useState('Parents Home');
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newLine1, setNewLine1] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');

  const wishlistProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  const handleAddAddr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newLine1.trim()) return;
    addAddress({
      label: newLabel,
      fullName: newName,
      phone: newPhone,
      line1: newLine1,
      city: newCity,
      state: newState,
      pincode: newPincode,
    });
    setShowAddrForm(false);
    setNewName('');
    setNewLine1('');
  };

  return (
    <div className="bg-cream max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-20 space-y-8">
      <div className="bg-maroon text-cream rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gold">
        <div>
          <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            Swarnika Privé Member
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.01em] leading-[1.1] text-cream mt-1">
            Namaste, Ananya Sharma
          </h1>
          <p className="text-[13px] text-cream/85 mt-1">
            ananya.sharma@example.in • Member ID: SWN-2026-4410
          </p>
        </div>
        <Link
          href="/try-at-home"
          className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium self-start sm:self-auto transition-colors"
        >
          Book Try at Home
        </Link>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gold/30 pb-4">
        {[
          { id: 'orders' as const, label: `My Orders (${orders.length})`, icon: Package },
          { id: 'wishlist' as const, label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
          { id: 'addresses' as const, label: `Addresses (${addresses.length})`, icon: MapPin },
          { id: 'savings' as const, label: '11+1 Savings Passbook', icon: PiggyBank },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                tab === item.id
                  ? 'bg-maroon text-cream border-maroon'
                  : 'bg-sand border-gold text-ink hover:bg-cream'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-sand border border-gold/45 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/25 pb-3 text-[13px]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-medium text-maroon text-sm">{order.id}</span>
                  <span className="text-muted">Placed: {order.date}</span>
                  <span className="px-3 py-0.5 rounded-full bg-emerald text-cream font-medium">
                    {order.status}
                  </span>
                </div>
                <span className="font-medium text-base text-ink tabular-nums">
                  {formatINR(order.totalAmount)}
                </span>
              </div>

              <div className="space-y-1.5 text-sm">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      {item.name} ({item.purity}) × {item.quantity}
                    </span>
                    <span className="font-medium">{formatINR(item.price)}</span>
                  </div>
                ))}
              </div>

              <p className="text-[13px] text-muted pt-1">
                Payment: {order.paymentMethod} • Ship to: {order.address}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === 'wishlist' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {wishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {tab === 'addresses' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="rounded-2xl bg-sand border border-gold/45 p-5 space-y-1.5 text-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-0.5 rounded-full bg-cream border border-gold text-maroon text-[13px] font-medium">
                    {addr.label}
                  </span>
                  {addr.isDefault && (
                    <span className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                      Default
                    </span>
                  )}
                </div>
                <p className="font-medium text-base text-ink pt-1">{addr.fullName}</p>
                <p className="text-muted">{addr.line1}</p>
                <p className="text-muted">
                  {addr.city}, {addr.state} — {addr.pincode}
                </p>
                <p className="text-muted">Phone: {addr.phone}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAddrForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-gold text-ink text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-sand"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Address</span>
          </button>

          {showAddrForm && (
            <form
              onSubmit={handleAddAddr}
              className="max-w-xl rounded-2xl bg-sand border border-gold/45 p-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <input
                type="text"
                required
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="Label (Home / Work)"
                className="px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Recipient Name"
                className="px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <input
                type="tel"
                required
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Mobile Number"
                className="px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <input
                type="text"
                required
                maxLength={6}
                value={newPincode}
                onChange={(e) => setNewPincode(e.target.value)}
                placeholder="Pincode"
                className="px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <input
                type="text"
                required
                value={newLine1}
                onChange={(e) => setNewLine1(e.target.value)}
                placeholder="Address Line"
                className="sm:col-span-2 px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <input
                type="text"
                required
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="City"
                className="px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <input
                type="text"
                required
                value={newState}
                onChange={(e) => setNewState(e.target.value)}
                placeholder="State"
                className="px-3.5 py-2 rounded-lg bg-cream border border-gold text-sm text-ink"
              />
              <button
                type="submit"
                className="sm:col-span-2 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium"
              >
                Save Address
              </button>
            </form>
          )}
        </div>
      )}

      {tab === 'savings' && (
        <div className="max-w-2xl rounded-2xl bg-sand border border-gold/50 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                Active Passbook • Sample Status
              </span>
              <h2 className="font-serif text-2xl font-medium text-ink">
                Swarna Vriddhi 11 + 1 Plan (₹10,000/month)
              </h2>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-emerald text-cream text-[13px] font-medium">
              7 / 11 Paid
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-cream overflow-hidden border border-gold/35">
            <div className="h-full bg-maroon w-[63.6%]" />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-[13px] pt-2">
            <div className="p-3 rounded-xl bg-cream border border-gold/30">
              <p className="text-muted">Paid So Far</p>
              <p className="font-medium text-ink text-base mt-0.5">{formatINR(70000)}</p>
            </div>
            <div className="p-3 rounded-xl bg-cream border border-gold/30">
              <p className="text-muted">Swarnika Bonus</p>
              <p className="font-medium text-emerald text-base mt-0.5">{formatINR(10000)}</p>
            </div>
            <div className="p-3 rounded-xl bg-cream border border-gold/30">
              <p className="text-muted">Maturity Value</p>
              <p className="font-medium text-maroon text-base mt-0.5">{formatINR(120000)}</p>
            </div>
          </div>

          <Link
            href="/savings-scheme"
            className="inline-block text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline"
          >
            Start another 11+1 Gold Savings Plan →
          </Link>
        </div>
      )}
    </div>
  );
}
