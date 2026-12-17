import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allArticles, allProducts } from '@/lib/catalog';
import { ProductCard } from '@/components/ProductCard';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = allArticles.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage, alt: article.title }],
    },
  };
}

export default async function GuideArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = allArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = allProducts.slice(0, 4);

  return (
    <div className="bg-cream pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 space-y-8">
        <div className="space-y-3">
          <nav className="text-[13px] text-muted flex items-center gap-2">
            <Link href="/" className="hover:text-maroon">Home</Link>
            <span>/</span>
            <Link href="/guide" className="hover:text-maroon">Jewellery Guide</Link>
            <span>/</span>
            <span className="text-ink truncate">{article.category}</span>
          </nav>

          <span className="inline-block px-3.5 py-1 rounded-full bg-sand border border-gold text-maroon text-[13px] font-medium uppercase tracking-[0.12em]">
            {article.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink">
            {article.title}
          </h1>
          <p className="text-[13px] text-muted">
            By <strong className="text-ink font-medium">{article.author}</strong> • {article.publishedAt} • {article.readTime}
          </p>
        </div>

        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-gold/45">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 850px"
            className="object-cover"
          />
        </div>

        <p className="text-base sm:text-lg text-ink font-medium leading-relaxed border-l-4 border-gold pl-4 bg-sand py-3.5 rounded-r-xl">
          {article.excerpt}
        </p>

        <div className="space-y-7">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-maroon">
                {sec.heading}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="pt-6 border-t border-gold/30 flex flex-wrap items-center justify-between gap-4">
          <Link href="/guide" className="text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline">
            ← Back to All Jewellery Guides
          </Link>
          <Link
            href="/jewellery"
            className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
          >
            Shop Certified Jewellery
          </Link>
        </div>
      </article>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 space-y-6">
        <h2 className="font-serif text-3xl font-medium text-ink">
          Featured Hallmarked Designs
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
