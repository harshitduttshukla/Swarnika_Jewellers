import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { allArticles } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Jewellery Guide & Editorial Journal',
  description:
    'Expert guides on checking BIS Hallmark & HUID, 22K vs 18K gold, ring & bangle sizing at home, cleaning 925 silver, and Indian regional bridal jewellery.',
};

export default function GuideListPage() {
  return (
    <div className="bg-cream pb-20 space-y-12">
      <section className="bg-maroon text-cream py-14 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            <BookOpen className="w-4 h-4" />
            <span>SWARNIKA KNOWLEDGE DESK</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
            The Indian Jewellery Guide
          </h1>
          <p className="text-base text-cream/90 max-w-2xl mx-auto">
            Transparent education on BIS hallmarking, karat purity, home ring sizing, silver care,
            and regional bridal traditions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allArticles.map((article) => (
          <Link
            key={article.slug}
            href={`/guide/${article.slug}`}
            className="group rounded-2xl overflow-hidden bg-sand border border-gold/45 hover:border-gold hover:luxury-card-shadow transition-all flex flex-col"
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cream/95 border border-gold/40 text-maroon text-[13px] font-medium uppercase tracking-[0.12em]">
                {article.category}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4 bg-cream">
              <div>
                <p className="text-[13px] text-muted">
                  {article.readTime} • {article.author}
                </p>
                <h2 className="font-serif text-2xl font-medium text-ink group-hover:text-maroon transition-colors mt-1.5 leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.12em] text-maroon">
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
