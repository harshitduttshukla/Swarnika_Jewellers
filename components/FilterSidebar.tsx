'use client';

import { useState } from 'react';
import { ChevronDown, X, RotateCcw } from 'lucide-react';
import type { ProductFilterState } from '@/lib/catalog';
import { formatINR } from '@/lib/format';

export const FILTER_OPTIONS = {
  metal: ['Gold', 'Silver', 'Rose Gold', 'White Gold'],
  purity: ['24K', '22K', '18K', '14K', '925', '999'],
  occasion: ['Wedding', 'Festive', 'Daily Wear', 'Office', 'Gifting'],
  style: ['Temple', 'Kundan', 'Antique', 'Modern', 'Oxidised', 'Meenakari'],
  gender: ['Women', 'Men', 'Kids', 'Unisex'],
  region: [
    'South Indian',
    'Bengali',
    'Rajasthani',
    'Maharashtrian',
    'Punjabi',
    'Gujarati',
    'Pan-Indian',
  ],
  stone: ['Plain', 'Diamond', 'Ruby', 'Emerald', 'Polki', 'Pearl', 'Navratna'],
};

interface FilterSidebarProps {
  filters: ProductFilterState;
  onChange: (next: ProductFilterState) => void;
  onReset: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

type ArrayFilterKey = keyof typeof FILTER_OPTIONS;

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  mobileOpen = false,
  onCloseMobile,
}: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    metal: true,
    purity: true,
    price: true,
    weight: true,
    occasion: true,
    style: false,
    gender: false,
    region: false,
    stone: false,
    availability: true,
  });

  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleArrayValue = (key: ArrayFilterKey, value: string) => {
    const current = (filters[key] as string[] | undefined) || [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  const toggleAvailability = (value: string) => {
    const current = filters.availability || [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, availability: next });
  };

  const content = (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-gold/30">
        <h2 className="font-serif text-2xl font-medium text-ink">Refine Designs</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:text-maroon-dark"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Price Range Slider */}
      <div className="border-b border-gold/25 pb-4">
        <button
          type="button"
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.12em] text-ink"
        >
          <span>Max Price</span>
          <ChevronDown
            className={`w-4 h-4 text-gold transition-transform ${openSections.price ? 'rotate-180' : ''}`}
          />
        </button>
        {openSections.price && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between text-[13px] text-muted">
              <span>Up to</span>
              <span className="font-medium text-maroon">
                {filters.maxPrice ? formatINR(filters.maxPrice) : 'Any Price'}
              </span>
            </div>
            <input
              type="range"
              min={5000}
              max={900000}
              step={5000}
              value={filters.maxPrice || 900000}
              onChange={(e) => {
                const v = Number(e.target.value);
                onChange({ ...filters, maxPrice: v >= 900000 ? undefined : v });
              }}
              aria-label="Maximum price filter"
              className="w-full swarnika-range"
            />
            <div className="flex justify-between text-[13px] text-muted">
              <span>₹5,000</span>
              <span>₹1L</span>
              <span>₹9L+</span>
            </div>
          </div>
        )}
      </div>

      {/* Weight Range Slider */}
      <div className="border-b border-gold/25 pb-4">
        <button
          type="button"
          onClick={() => toggleSection('weight')}
          className="w-full flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.12em] text-ink"
        >
          <span>Weight (Grams)</span>
          <ChevronDown
            className={`w-4 h-4 text-gold transition-transform ${openSections.weight ? 'rotate-180' : ''}`}
          />
        </button>
        {openSections.weight && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between text-[13px] text-muted">
              <span>Max Net Weight</span>
              <span className="font-medium text-maroon">
                {filters.maxWeight ? `${filters.maxWeight} g` : 'All Weights'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              step={1}
              value={filters.maxWeight || 100}
              onChange={(e) => {
                const v = Number(e.target.value);
                onChange({ ...filters, maxWeight: v >= 100 ? undefined : v });
              }}
              aria-label="Maximum net weight filter"
              className="w-full swarnika-range"
            />
          </div>
        )}
      </div>

      {/* Checkbox Facets */}
      {(Object.keys(FILTER_OPTIONS) as ArrayFilterKey[]).map((key) => (
        <div key={key} className="border-b border-gold/25 pb-3.5">
          <button
            type="button"
            onClick={() => toggleSection(key)}
            className="w-full flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.12em] text-ink"
          >
            <span>{key}</span>
            <ChevronDown
              className={`w-4 h-4 text-gold transition-transform ${openSections[key] ? 'rotate-180' : ''}`}
            />
          </button>
          {openSections[key] && (
            <div className="mt-2.5 space-y-2">
              {FILTER_OPTIONS[key].map((opt) => {
                const checked = (filters[key] || []).includes(opt);
                return (
                  <label
                    key={opt}
                    className="flex items-center gap-2.5 text-[14px] text-ink cursor-pointer hover:text-maroon"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleArrayValue(key, opt)}
                      className="rounded border-gold text-maroon focus:ring-gold"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      ))}

      {/* Availability */}
      <div className="pb-2">
        <button
          type="button"
          onClick={() => toggleSection('availability')}
          className="w-full flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.12em] text-ink"
        >
          <span>Availability</span>
          <ChevronDown
            className={`w-4 h-4 text-gold transition-transform ${openSections.availability ? 'rotate-180' : ''}`}
          />
        </button>
        {openSections.availability && (
          <div className="mt-2.5 space-y-2">
            <label className="flex items-center gap-2.5 text-[14px] text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={(filters.availability || []).includes('readyToShip')}
                onChange={() => toggleAvailability('readyToShip')}
                className="rounded border-gold text-maroon"
              />
              <span>Ready to Ship</span>
            </label>
            <label className="flex items-center gap-2.5 text-[14px] text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={(filters.availability || []).includes('tryAtHome')}
                onChange={() => toggleAvailability('tryAtHome')}
                className="rounded border-gold text-maroon"
              />
              <span>Try at Home Eligible</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-sand/75 rounded-2xl border border-gold/40 p-5 h-fit sticky top-28">
        {content}
      </aside>

      {/* Mobile Bottom Sheet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div className="fixed inset-0 bg-ink/55" onClick={onCloseMobile} />
          <div className="relative z-10 bg-cream rounded-t-3xl border-t border-gold max-h-[82vh] flex flex-col shadow-2xl">
            <div className="px-5 py-3.5 border-b border-gold/30 flex items-center justify-between">
              <span className="font-serif text-xl font-medium text-maroon">Filters</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-full hover:bg-sand"
                aria-label="Close mobile filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1">{content}</div>
            <div className="p-4 border-t border-gold/30 bg-sand">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
