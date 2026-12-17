import Image from 'next/image';
import Link from 'next/link';
import { Star, CheckCircle2 } from 'lucide-react';
import type { Testimonial } from '@/lib/types';

interface ReviewCardProps {
  review: Testimonial;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-2xl bg-cream border border-gold/40 p-5 flex flex-col justify-between gap-4 hover:border-gold transition-colors">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-gold/40 shrink-0">
              <Image
                src={review.photo}
                alt={review.productName}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-lg font-medium text-ink leading-tight">
                {review.customerName}
              </p>
              <p className="text-[13px] text-muted">{review.city}</p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 text-gold" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star key={idx} className="w-3.5 h-3.5 fill-gold" />
            ))}
          </div>
        </div>

        <blockquote className="text-sm text-ink leading-relaxed">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <div className="pt-3 border-t border-gold/25 flex items-center justify-between text-[13px]">
        <Link
          href={`/product/${review.productSlug}`}
          className="font-medium text-maroon hover:underline truncate max-w-[60%]"
        >
          {review.productName}
        </Link>
        {review.verified && (
          <span className="inline-flex items-center gap-1 text-[13px] text-emerald font-medium shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Verified</span>
          </span>
        )}
      </div>
    </article>
  );
}
