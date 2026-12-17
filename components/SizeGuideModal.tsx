'use client';

import { useState } from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: 'ring' | 'bangle';
}

const RING_SIZES = [
  { indian: '8', diameter: '15.2 mm', circumference: '47.8 mm' },
  { indian: '10', diameter: '15.9 mm', circumference: '50.0 mm' },
  { indian: '12', diameter: '16.5 mm', circumference: '51.9 mm' },
  { indian: '14', diameter: '17.2 mm', circumference: '54.0 mm' },
  { indian: '16', diameter: '17.8 mm', circumference: '56.0 mm' },
  { indian: '18', diameter: '18.5 mm', circumference: '58.1 mm' },
  { indian: '20', diameter: '19.1 mm', circumference: '60.0 mm' },
  { indian: '22', diameter: '19.8 mm', circumference: '62.2 mm' },
];

const BANGLE_SIZES = [
  { indian: '2-2', inches: '2.125 in', mm: '54.0 mm', circumference: '170 mm' },
  { indian: '2-4', inches: '2.250 in', mm: '57.2 mm', circumference: '180 mm' },
  { indian: '2-6', inches: '2.375 in', mm: '60.3 mm', circumference: '190 mm' },
  { indian: '2-8', inches: '2.500 in', mm: '63.5 mm', circumference: '200 mm' },
  { indian: '2-10', inches: '2.625 in', mm: '66.7 mm', circumference: '210 mm' },
];

export function SizeGuideModal({ open, onClose, defaultTab = 'ring' }: SizeGuideModalProps) {
  const [tab, setTab] = useState<'ring' | 'bangle'>(defaultTab);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-ink/60 backdrop-blur-xs" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        className="relative z-10 w-full max-w-lg rounded-2xl bg-cream border border-gold shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 bg-maroon text-cream flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-gold-light" />
            <h2 id="size-guide-title" className="font-serif text-2xl font-medium">
              Indian Ring &amp; Bangle Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10"
            aria-label="Close size guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex gap-2 p-1 rounded-full bg-sand border border-gold/40">
            <button
              type="button"
              onClick={() => setTab('ring')}
              className={`flex-1 py-2 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium transition-colors ${
                tab === 'ring' ? 'bg-maroon text-cream' : 'text-ink hover:text-maroon'
              }`}
            >
              Ring Sizes (8–22)
            </button>
            <button
              type="button"
              onClick={() => setTab('bangle')}
              className={`flex-1 py-2 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium transition-colors ${
                tab === 'bangle' ? 'bg-maroon text-cream' : 'text-ink hover:text-maroon'
              }`}
            >
              Bangles (2-2 to 2-10)
            </button>
          </div>

          {tab === 'ring' ? (
            <table className="w-full text-[13px] text-left border border-gold/40 rounded-lg overflow-hidden">
              <thead className="bg-sand text-muted">
                <tr>
                  <th className="py-2.5 px-4 font-medium">Indian Size</th>
                  <th className="py-2.5 px-4 font-medium">Inner Diameter</th>
                  <th className="py-2.5 px-4 font-medium">Circumference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/25">
                {RING_SIZES.map((row) => (
                  <tr key={row.indian}>
                    <td className="py-2 px-4 font-medium text-maroon">{row.indian}</td>
                    <td className="py-2 px-4">{row.diameter}</td>
                    <td className="py-2 px-4">{row.circumference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-[13px] text-left border border-gold/40 rounded-lg overflow-hidden">
              <thead className="bg-sand text-muted">
                <tr>
                  <th className="py-2.5 px-4 font-medium">Bangle Size</th>
                  <th className="py-2.5 px-4 font-medium">Diameter (in)</th>
                  <th className="py-2.5 px-4 font-medium">Diameter (mm)</th>
                  <th className="py-2.5 px-4 font-medium">Knuckle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/25">
                {BANGLE_SIZES.map((row) => (
                  <tr key={row.indian}>
                    <td className="py-2 px-4 font-medium text-maroon">{row.indian}</td>
                    <td className="py-2 px-4">{row.inches}</td>
                    <td className="py-2 px-4">{row.mm}</td>
                    <td className="py-2 px-4">{row.circumference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <p className="text-[13px] text-muted bg-sand p-3 rounded-lg border border-gold/30">
            <strong className="text-ink">Pro Tip:</strong> Measure at room temperature in the evening
            when fingers are naturally slightly fuller. Still unsure? Request our complimentary plastic
            sizer kit at checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
