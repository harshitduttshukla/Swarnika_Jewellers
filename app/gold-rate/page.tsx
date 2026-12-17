'use client';

import { useState } from 'react';
import Link from 'next/link';
import { liveRates } from '@/lib/pricing';
import { formatDateTimeIN, formatINR } from '@/lib/format';
import { TrendingUp, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

export default function GoldRatePage() {
  const [selectedCity, setSelectedCity] = useState(liveRates.cities[0].city);
  const [chartSeries, setChartSeries] = useState<'gold22k' | 'gold24k' | 'silver'>('gold22k');
  const [hoveredIdx, setHoveredIdx] = useState<number>(liveRates.history30d.length - 1);

  const cityOffset =
    liveRates.cities.find((c) => c.city === selectedCity) || liveRates.cities[0];

  const city24k = liveRates.gold24k + cityOffset.delta24k;
  const city22k = Math.round(city24k * (22 / 24));
  const city18k = Math.round(city24k * (18 / 24));
  const city14k = Math.round(city24k * (14 / 24));
  const citySilver = liveRates.silver + cityOffset.deltaSilver;

  const history = liveRates.history30d;
  const values = history.map((h) => h[chartSeries]);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(maxVal - minVal, 1);

  const width = 760;
  const height = 230;
  const padX = 32;
  const padY = 26;

  const points = history.map((h, i) => {
    const x = padX + (i / (history.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((h[chartSeries] - minVal) / span) * (height - padY * 2);
    return { x, y, item: h };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const activePoint = points[hoveredIdx] || points[points.length - 1];

  return (
    <div className="bg-cream pb-20 space-y-14">
      {/* Header */}
      <section className="bg-maroon text-cream py-12 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
              Live Bullion Desk • Updated {formatDateTimeIN(liveRates.updatedAt)}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
              Today&apos;s Gold &amp; Silver Rate in {selectedCity}
            </h1>
            <p className="text-base text-cream/90 max-w-2xl">
              Every product price on Swarnika Jewellers is calculated live from this rate table.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-maroon-dark px-4 py-2.5 rounded-full border border-gold">
            <MapPin className="w-4 h-4 text-gold-light" />
            <label htmlFor="city-rate-select" className="text-[13px] uppercase tracking-[0.12em] text-cream/90">
              City:
            </label>
            <select
              id="city-rate-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-[13px] font-medium text-gold-light focus:outline-none"
            >
              {liveRates.cities.map((c) => (
                <option key={c.city} value={c.city} className="text-ink bg-cream">
                  {c.city}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Today's Rate Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-sand border border-gold/50 overflow-hidden shadow-luxury">
          <table className="w-full text-sm text-left">
            <thead className="bg-sand text-[13px] uppercase tracking-[0.12em] text-muted border-b border-gold/35">
              <tr>
                <th className="py-3.5 px-5 font-medium">Metal &amp; Purity</th>
                <th className="py-3.5 px-5 font-medium">BIS Fineness</th>
                <th className="py-3.5 px-5 font-medium">1 Gram</th>
                <th className="py-3.5 px-5 font-medium">8 Grams (1 Sovereign)</th>
                <th className="py-3.5 px-5 text-right font-medium">10 Grams</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/25 bg-cream">
              {[
                { name: '24K Pure Gold', code: '999.9', rate: city24k },
                { name: '22K Standard Gold', code: '916', rate: city22k },
                { name: '18K Fine Gold', code: '750', rate: city18k },
                { name: '14K Daily Gold', code: '585', rate: city14k },
                { name: '925 Sterling Silver', code: '925', rate: citySilver },
              ].map((row) => (
                <tr key={row.name} className="hover:bg-sand/60">
                  <td className="py-3.5 px-5 font-medium text-ink">{row.name}</td>
                  <td className="py-3.5 px-5 text-muted">{row.code}</td>
                  <td className="py-3.5 px-5 font-medium text-maroon tabular-nums">
                    {formatINR(row.rate)}
                  </td>
                  <td className="py-3.5 px-5 tabular-nums">{formatINR(row.rate * 8)}</td>
                  <td className="py-3.5 px-5 text-right font-medium tabular-nums">
                    {formatINR(row.rate * 10)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 30-Day Trend Interactive Chart */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-sand border border-gold/50 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
                <TrendingUp className="w-4 h-4 text-gold" />
                <span>30-Day Historical Movement</span>
              </div>
              <h2 className="font-serif text-3xl font-medium text-ink mt-1">
                {activePoint.item.date}: {formatINR(activePoint.item[chartSeries])}/g
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'gold22k', label: '22K Gold' },
                  { key: 'gold24k', label: '24K Gold' },
                  { key: 'silver', label: '925 Silver' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setChartSeries(tab.key)}
                  className={`px-4 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                    chartSeries === tab.key
                      ? 'bg-maroon text-cream border-maroon'
                      : 'bg-cream border-gold text-ink hover:bg-sand'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-cream rounded-xl p-4 border border-gold/30">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-56 min-w-[540px]"
              role="img"
              aria-label="30 day metal rate trend chart"
            >
              <defs>
                <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B08A3E" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#B08A3E" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <polygon
                points={`${points[0].x},${height - padY} ${polyline} ${points[points.length - 1].x},${height - padY}`}
                fill="url(#goldArea)"
              />

              <polyline
                fill="none"
                stroke="#6E1423"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polyline}
              />

              {points.map((p, idx) => (
                <g key={p.item.date}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hoveredIdx === idx ? 6 : 3.5}
                    fill={hoveredIdx === idx ? '#B08A3E' : '#6E1423'}
                    stroke="#FAF6F0"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                  />
                  {idx % 3 === 0 || idx === points.length - 1 ? (
                    <text
                      x={p.x}
                      y={height - 4}
                      textAnchor="middle"
                      fontSize="13"
                      fill="#6B5B4E"
                    >
                      {p.item.date}
                    </text>
                  ) : null}
                </g>
              ))}
            </svg>
          </div>
          <p className="text-[13px] text-muted">
            Hover or tap any point along the curve to inspect historical per-gram rates. {liveRates.sourceNote}
          </p>
        </div>
      </section>

      {/* Purity & Hallmarking Explainer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-sand border border-gold/40 space-y-2">
          <ShieldCheck className="w-6 h-6 text-maroon" />
          <h3 className="font-serif text-2xl font-medium text-ink">24K (999.9) vs 22K (916)</h3>
          <p className="text-sm text-muted leading-relaxed">
            24K is 99.9% pure investment gold used for coins and bars. 22K contains 91.6% gold
            alloyed for strength in bridal necklaces, temple kadas, and heirloom bangles.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-sand border border-gold/40 space-y-2">
          <ShieldCheck className="w-6 h-6 text-maroon" />
          <h3 className="font-serif text-2xl font-medium text-ink">18K (750) &amp; 14K (585)</h3>
          <p className="text-sm text-muted leading-relaxed">
            Ideal for prong-set diamonds, rose gold, and daily office wear. Higher tensile strength
            holds solitaires securely through decades of everyday motion.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-sand border border-gold/40 space-y-3">
          <ShieldCheck className="w-6 h-6 text-maroon" />
          <h3 className="font-serif text-2xl font-medium text-ink">6-Digit HUID Assurance</h3>
          <p className="text-sm text-muted leading-relaxed">
            Every hallmarked Swarnika ornament features a unique 6-character alphanumeric HUID code
            verifiable instantly in the BIS Care App.
          </p>
          <Link
            href="/guide/how-to-check-bis-hallmark-and-huid"
            className="inline-flex items-center gap-1 text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline"
          >
            Read HUID Verification Guide <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
