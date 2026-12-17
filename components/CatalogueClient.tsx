'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import {
  allCollections,
  allProducts,
  filterAndSortProducts,
  type ProductFilterState,
} from '@/lib/catalog';
import { formatINR } from '@/lib/format';
import type { Product } from '@/lib/types';
import { FilterSidebar } from './FilterSidebar';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import { ProductSkeleton } from './ProductSkeleton';

function parseSearchParams(sp: URLSearchParams): ProductFilterState {
  const getArr = (key: string) => {
    const val = sp.get(key);
    return val ? val.split(',').filter(Boolean) : [];
  };

  return {
    q: sp.get('q') || undefined,
    category: sp.get('category') || undefined,
    subcategory: sp.get('subcategory') || undefined,
    collection: sp.get('collection') || undefined,
    metal: getArr('metal'),
    purity: getArr('purity'),
    minPrice: sp.get('minPrice') ? Number(sp.get('minPrice')) : undefined,
    maxPrice: sp.get('maxPrice') ? Number(sp.get('maxPrice')) : undefined,
    minWeight: sp.get('minWeight') ? Number(sp.get('minWeight')) : undefined,
    maxWeight: sp.get('maxWeight') ? Number(sp.get('maxWeight')) : undefined,
    occasion: getArr('occasion'),
    style: getArr('style'),
    gender: getArr('gender'),
    region: getArr('region'),
    stone: getArr('stone'),
    availability: getArr('availability'),
    tag: sp.get('tag') || undefined,
    sort: (sp.get('sort') as ProductFilterState['sort']) || 'popular',
  };
}

export function CatalogueClient() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ProductFilterState>(() =>
    parseSearchParams(searchParams)
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);
  const [isRefining, setIsRefining] = useState(false);

  useEffect(() => {
    setFilters(parseSearchParams(searchParams));
    setVisibleCount(12);
  }, [searchParams]);

  const handleFilterChange = (next: ProductFilterState) => {
    setIsRefining(true);
    setFilters(next);
    setVisibleCount(12);
    setTimeout(() => setIsRefining(false), 180);
  };

  const resetAll = () => {
    handleFilterChange({ sort: 'popular' });
  };

  const results = useMemo(() => filterAndSortProducts(filters, allProducts), [filters]);
  const displayed = results.slice(0, visibleCount);

  const activeCollection = filters.collection
    ? allCollections.find((c) => c.slug === filters.collection)
    : undefined;

  const bannerTitle = activeCollection
    ? `${activeCollection.name} — ${activeCollection.subtitle}`
    : filters.category
    ? filters.category
    : filters.subcategory
    ? filters.subcategory
    : filters.q
    ? `Search: "${filters.q}"`
    : filters.metal && filters.metal.length === 1
    ? `${filters.metal[0]} Jewellery Collection`
    : 'All Gold & Silver Jewellery';

  const bannerDescription = activeCollection
    ? activeCollection.description
    : 'Explore BIS Hallmarked 24K/22K/18K/14K gold and 925 sterling silver pieces with live metal rate pricing and Try-at-Home convenience.';

  const chips: { label: string; onRemove: () => void }[] = [];
  if (filters.q) {
    chips.push({
      label: `Search: ${filters.q}`,
      onRemove: () => handleFilterChange({ ...filters, q: undefined }),
    });
  }
  if (filters.category) {
    chips.push({
      label: `Category: ${filters.category}`,
      onRemove: () => handleFilterChange({ ...filters, category: undefined }),
    });
  }
  if (filters.subcategory) {
    chips.push({
      label: `Subcategory: ${filters.subcategory}`,
      onRemove: () => handleFilterChange({ ...filters, subcategory: undefined }),
    });
  }
  if (filters.collection) {
    chips.push({
      label: `Collection: ${filters.collection}`,
      onRemove: () => handleFilterChange({ ...filters, collection: undefined }),
    });
  }
  if (filters.minPrice) {
    chips.push({
      label: `Min: ${formatINR(filters.minPrice)}`,
      onRemove: () => handleFilterChange({ ...filters, minPrice: undefined }),
    });
  }
  if (filters.maxPrice) {
    chips.push({
      label: `Under ${formatINR(filters.maxPrice)}`,
      onRemove: () => handleFilterChange({ ...filters, maxPrice: undefined }),
    });
  }
  if (filters.maxWeight) {
    chips.push({
      label: `Max ${filters.maxWeight}g`,
      onRemove: () => handleFilterChange({ ...filters, maxWeight: undefined }),
    });
  }

  const arrayKeys: (keyof Pick<
    ProductFilterState,
    'metal' | 'purity' | 'occasion' | 'style' | 'gender' | 'region' | 'stone' | 'availability'
  >)[] = ['metal', 'purity', 'occasion', 'style', 'gender', 'region', 'stone', 'availability'];

  arrayKeys.forEach((key) => {
    (filters[key] || []).forEach((val) => {
      chips.push({
        label: val === 'readyToShip' ? 'Ready to Ship' : val === 'tryAtHome' ? 'Try at Home' : val,
        onRemove: () =>
          handleFilterChange({
            ...filters,
            [key]: (filters[key] || []).filter((x) => x !== val),
          }),
      });
    });
  });

  return (
    <div className="pb-20 bg-cream">
      {/* Category Header Banner */}
      <section className="bg-maroon text-cream border-b border-gold/40 py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-[13px] uppercase tracking-[0.12em] font-medium text-gold-light mb-3 flex items-center gap-2">
            <Link href="/" className="hover:text-cream">Home</Link>
            <span>/</span>
            <span className="text-cream">Jewellery</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
            {bannerTitle}
          </h1>
          <p className="text-base text-cream/90 max-w-2xl mt-2 leading-relaxed">
            {bannerDescription}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 flex flex-col lg:flex-row gap-8">
        <FilterSidebar
          filters={filters}
          onChange={handleFilterChange}
          onReset={resetAll}
          mobileOpen={mobileFilterOpen}
          onCloseMobile={() => setMobileFilterOpen(false)}
        />

        <div className="flex-1 min-w-0 space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gold/30">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand border border-gold text-[13px] uppercase tracking-[0.12em] font-medium text-ink"
              >
                <SlidersHorizontal className="w-4 h-4 text-maroon" />
                <span>Filters</span>
              </button>
              <p className="text-sm text-muted">
                Showing <strong className="text-ink font-medium">{results.length}</strong> certified{' '}
                {results.length === 1 ? 'design' : 'designs'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-gold" />
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={filters.sort || 'popular'}
                onChange={(e) =>
                  handleFilterChange({
                    ...filters,
                    sort: e.target.value as ProductFilterState['sort'],
                  })
                }
                className="px-4 py-2 rounded-full bg-sand border border-gold text-[13px] font-medium text-ink focus:border-maroon focus:outline-none"
              >
                <option value="popular">Sort: Popular</option>
                <option value="new">Sort: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="weight-asc">Weight: Light to Heavy</option>
                <option value="weight-desc">Weight: Heavy to Light</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips */}
          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sand border border-gold text-[13px] font-medium text-maroon hover:bg-gold/15"
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetAll}
                className="text-[13px] uppercase tracking-[0.12em] font-medium text-ink hover:text-maroon underline ml-1"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid */}
          {isRefining ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : displayed.length === 0 ? (
            <div className="rounded-2xl bg-sand border border-gold/40 p-12 text-center space-y-3">
              <p className="font-serif text-3xl font-medium text-ink">
                No jewellery matches those exact filters
              </p>
              <p className="text-base text-muted max-w-md mx-auto">
                Try removing a stone, region, or price cap to explore more handcrafted Swarnika pieces.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {displayed.map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>

              {visibleCount < results.length && (
                <div className="pt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="px-8 py-3 rounded-full border border-gold text-ink text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-sand transition-colors"
                  >
                    Load More Designs ({results.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
