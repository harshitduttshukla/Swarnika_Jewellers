'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Phone, Clock, Search, Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { allStores } from '@/lib/catalog';

export default function StoresPage() {
  const [cityQuery, setCityQuery] = useState('');
  const [selectedStoreId, setSelectedStoreId] = useState(allStores[0].id);
  const [aptName, setAptName] = useState('');
  const [aptPhone, setAptPhone] = useState('');
  const [aptDate, setAptDate] = useState('2026-12-22');
  const [aptTime, setAptTime] = useState('12:30 PM');
  const [aptBooked, setAptBooked] = useState(false);

  const filteredStores = allStores.filter((s) =>
    `${s.city} ${s.state} ${s.name} ${s.address}`
      .toLowerCase()
      .includes(cityQuery.trim().toLowerCase())
  );

  const activeStore =
    allStores.find((s) => s.id === selectedStoreId) || filteredStores[0] || allStores[0];

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aptName.trim() || !aptPhone.trim()) return;
    setAptBooked(true);
  };

  return (
    <div className="bg-cream pb-20 space-y-12">
      <section className="bg-maroon text-cream py-12 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
              Flagship Boutiques Across India
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
              Visit a Swarnika Showroom
            </h1>
            <p className="text-base text-cream/90 max-w-xl">
              Experience complimentary Karatmeter purity checks, private bridal lounges, and bespoke
              craftsmanship in six heritage cities.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-cream/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Search city (Mumbai, Delhi, Jaipur...)"
              aria-label="Search store city"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-maroon-dark border border-gold/50 text-[13px] text-cream placeholder:text-cream/70 focus:border-gold-light focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* City Quick Pills */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCityQuery('')}
          className={`px-4 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border ${
            cityQuery === ''
              ? 'bg-maroon text-cream border-maroon'
              : 'bg-sand border-gold text-ink'
          }`}
        >
          All Cities ({allStores.length})
        </button>
        {allStores.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setCityQuery(s.city);
              setSelectedStoreId(s.id);
            }}
            className={`px-4 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border ${
              cityQuery.toLowerCase() === s.city.toLowerCase()
                ? 'bg-maroon text-cream border-maroon'
                : 'bg-sand border-gold text-ink hover:bg-cream'
            }`}
          >
            {s.city}
          </button>
        ))}
      </div>

      {/* Store List + Interactive Map Placeholder */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          {filteredStores.length === 0 ? (
            <div className="p-8 rounded-2xl bg-sand border border-gold/40 text-center space-y-2">
              <p className="font-serif text-2xl font-medium">No showroom found in &ldquo;{cityQuery}&rdquo;</p>
              <p className="text-sm text-muted">
                Don&apos;t worry — our Free Try-at-Home &amp; Insured Delivery covers 18,000+ pin codes.
              </p>
            </div>
          ) : (
            filteredStores.map((store) => {
              const isSelected = activeStore.id === store.id;
              return (
                <article
                  key={store.id}
                  onClick={() => setSelectedStoreId(store.id)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all space-y-3 ${
                    isSelected
                      ? 'bg-sand border-maroon shadow-luxury'
                      : 'bg-sand/60 border-gold/40 hover:border-gold'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                        {store.city}, {store.state}
                      </span>
                      <h2 className="font-serif text-2xl font-medium text-ink mt-0.5">
                        {store.name}
                      </h2>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[13px] font-medium uppercase tracking-[0.12em] ${
                        isSelected ? 'bg-maroon text-cream' : 'bg-cream border border-gold text-ink'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'View Map'}
                    </span>
                  </div>

                  <p className="text-sm text-muted flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </p>
                  <div className="flex flex-wrap gap-4 text-[13px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-gold" />
                      {store.timings}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gold" />
                      {store.phone}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {store.features.map((f) => (
                      <span
                        key={f}
                        className="px-3 py-0.5 rounded-full bg-cream border border-gold/35 text-[13px] text-muted"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Map Placeholder + Appointment Booking */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-gold bg-sand">
            <div className="relative h-64 bg-maroon-dark">
              <Image
                src={activeStore.image}
                alt={activeStore.name}
                fill
                sizes="(max-width: 1024px) 100vw, 550px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4 text-cream flex items-end justify-between gap-3">
                <div>
                  <span className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
                    Map Preview • {activeStore.coordinates.lat}° N, {activeStore.coordinates.lng}° E
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-cream">{activeStore.name}</h3>
                  <p className="text-[13px] text-cream/90">{activeStore.address}</p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(activeStore.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-4 py-2 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium"
                >
                  Open Maps
                </a>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between text-[13px] bg-cream border-t border-gold/30">
              <span>Showroom WhatsApp: {activeStore.whatsapp}</span>
              <a
                href={`https://wa.me/${activeStore.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-emerald hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                Message Store
              </a>
            </div>
          </div>

          {/* Book Appointment Form */}
          <div id="book-appointment" className="rounded-2xl bg-sand border border-gold/50 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-maroon" />
              <h2 className="font-serif text-2xl font-medium text-ink">
                Book Showroom Appointment
              </h2>
            </div>

            {aptBooked ? (
              <div className="p-4 rounded-xl bg-cream border border-emerald text-ink space-y-1 text-sm">
                <p className="font-medium flex items-center gap-1.5 text-emerald">
                  <CheckCircle2 className="w-4 h-4" />
                  Appointment Reserved!
                </p>
                <p>
                  We look forward to welcoming {aptName} at <strong>{activeStore.name}</strong> on{' '}
                  {aptDate} at {aptTime}. Confirmation sent to {aptPhone}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookAppointment} className="space-y-3">
                <p className="text-[13px] text-muted">
                  Booking for: <strong className="text-maroon">{activeStore.name}</strong>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={aptName}
                    onChange={(e) => setAptName(e.target.value)}
                    placeholder="Your Full Name"
                    className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={aptPhone}
                    onChange={(e) => setAptPhone(e.target.value)}
                    placeholder="Mobile Number"
                    className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                  />
                  <input
                    type="date"
                    value={aptDate}
                    onChange={(e) => setAptDate(e.target.value)}
                    aria-label="Appointment date"
                    className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink focus:border-maroon focus:outline-none"
                  />
                  <select
                    value={aptTime}
                    onChange={(e) => setAptTime(e.target.value)}
                    aria-label="Appointment time"
                    className="px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink focus:border-maroon focus:outline-none"
                  >
                    <option>11:00 AM</option>
                    <option>12:30 PM</option>
                    <option>3:00 PM</option>
                    <option>5:30 PM</option>
                    <option>7:00 PM</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  Confirm VIP Showroom Visit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
