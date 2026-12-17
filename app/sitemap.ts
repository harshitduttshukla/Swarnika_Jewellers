import type { MetadataRoute } from 'next';
import { allProducts, allArticles } from '@/lib/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://swarnikajewellers.in';

  const staticRoutes = [
    '',
    '/jewellery',
    '/bridal',
    '/silver',
    '/gold-rate',
    '/coins',
    '/savings-scheme',
    '/stores',
    '/try-at-home',
    '/about',
    '/guide',
    '/cart',
    '/wishlist',
    '/checkout',
    '/account',
    '/contact',
    '/policies/shipping',
    '/policies/returns',
    '/policies/exchange',
    '/policies/buyback',
    '/policies/privacy',
    '/policies/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const productRoutes = allProducts.map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const guideRoutes = allArticles.map((a) => ({
    url: `${baseUrl}/guide/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...guideRoutes];
}
