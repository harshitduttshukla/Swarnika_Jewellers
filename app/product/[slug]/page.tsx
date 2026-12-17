import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allProducts, getProductBySlug } from '@/lib/catalog';
import { getProductPrice } from '@/lib/pricing';
import { ProductDetailClient } from '@/components/ProductDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }
  const price = getProductPrice(product);
  return {
    title: `${product.name} (${product.purity} ${product.metal})`,
    description: `${product.description} Live transparent price: ₹${price.toLocaleString('en-IN')}. BIS HUID ${product.huid}.`,
    openGraph: {
      title: `${product.name} | Swarnika Jewellers`,
      description: product.description,
      images: [{ url: product.images[0], alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const price = getProductPrice(product);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: 'Swarnika Jewellers',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price,
      availability: product.readyToShip
        ? 'https://schema.org/InStock'
        : 'https://schema.org/PreOrder',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewsCount,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://swarnikajewellers.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.category,
        item: `https://swarnikajewellers.in/jewellery?category=${encodeURIComponent(product.category)}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `https://swarnikajewellers.in/product/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
