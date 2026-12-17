import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CollectionItem } from '@/lib/types';

interface CollectionTileProps {
  collection: CollectionItem;
}

export function CollectionTile({ collection }: CollectionTileProps) {
  const isSilver = collection.theme === 'silver';

  return (
    <Link
      href={`/jewellery?${collection.filterQuery}`}
      className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col ${
        isSilver
          ? 'border-silver bg-silver-bg hover:shadow-lg'
          : 'border-gold/45 bg-sand hover:border-gold hover:luxury-card-shadow'
      }`}
    >
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <Image
          src={collection.image}
          alt={`${collection.name} — ${collection.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%)',
          }}
        />

        <div className="absolute bottom-4 left-5 right-5 text-cream">
          <div className="flex items-center gap-2">
            <span className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
              {collection.subtitle}
            </span>
            <span className="font-devanagari text-[13px] text-cream/90">
              • {collection.hindiName}
            </span>
          </div>
          <h3 className="font-serif text-3xl font-medium text-cream mt-0.5">
            {collection.name}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-maroon">
            {collection.tagline}
          </p>
          <p className="text-sm text-muted mt-1.5 leading-relaxed">
            {collection.description}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.12em] text-maroon group-hover:text-maroon-dark transition-colors">
          <span>Explore {collection.name}</span>
          <ArrowRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
