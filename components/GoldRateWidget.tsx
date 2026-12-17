import Link from 'next/link';
import { liveRates } from '@/lib/pricing';
import { formatDateTimeIN, formatINR } from '@/lib/format';
import { TrendingUp, ArrowRight, RefreshCw } from 'lucide-react';

interface GoldRateWidgetProps {
  compact?: boolean;
}

export function GoldRateWidget({ compact = false }: GoldRateWidgetProps) {
  const rateCards = [
    { label: '24K Pure Gold', purity: '999.9', rate: liveRates.gold24k, accent: 'border-l-gold' },
    { label: '22K Standard Gold', purity: '916 BIS', rate: liveRates.gold22k, accent: 'border-l-maroon' },
    { label: '18K Fine Gold', purity: '750 BIS', rate: liveRates.gold18k, accent: 'border-l-gold' },
    { label: '925 Sterling Silver', purity: '925 Hallmarked', rate: liveRates.silver, accent: 'border-l-silver' },
  ];

  return (
    <section
      aria-label="Today's Gold and Silver Rates"
      className={`rounded-2xl border border-gold/50 bg-cream shadow-luxury ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
            <TrendingUp className="w-4 h-4 text-gold" />
            <span>Live Bullion Desk • Mumbai Reference</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
            Today&apos;s Gold &amp; Silver Rate
          </h2>
        </div>

        <div className="flex flex-col sm:items-end gap-1.5">
          <p className="text-[13px] text-muted flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 text-gold" />
            <span>Last updated: {formatDateTimeIN(liveRates.updatedAt)}</span>
          </p>
          <Link
            href="/gold-rate"
            className="inline-flex items-center gap-1 text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:text-maroon-dark transition-colors"
          >
            <span>30-Day Trend &amp; City Rates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {rateCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-xl bg-sand border-l-4 ${card.accent} border border-gold/30 p-4 flex flex-col justify-between`}
          >
            <div>
              <p className="text-[13px] uppercase tracking-[0.12em] text-muted font-medium">
                {card.purity}
              </p>
              <p className="font-serif text-xl font-medium text-ink mt-0.5">
                {card.label}
              </p>
            </div>
            <p className="mt-3 text-xl sm:text-2xl font-medium text-maroon tabular-nums">
              {formatINR(card.rate)}
              <span className="text-[13px] font-normal text-muted"> / gram</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
