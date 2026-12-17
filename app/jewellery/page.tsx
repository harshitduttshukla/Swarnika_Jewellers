import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CatalogueClient } from '@/components/CatalogueClient';
import { ProductSkeleton } from '@/components/ProductSkeleton';

export const metadata: Metadata = {
  title: 'Gold & Silver Jewellery Catalogue',
  description:
    'Filter BIS Hallmarked 22K, 18K & 14K gold necklaces, bangles, mangalsutras, rings, and 925 sterling silver by price, weight, region, occasion, and stone.',
};

export default function JewelleryCataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductSkeleton key={idx} />
          ))}
        </div>
      }
    >
      <CatalogueClient />
    </Suspense>
  );
}
