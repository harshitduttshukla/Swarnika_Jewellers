import productsJson from '@/data/products.json';
import collectionsJson from '@/data/collections.json';
import storesJson from '@/data/stores.json';
import articlesJson from '@/data/articles.json';
import testimonialsJson from '@/data/testimonials.json';
import faqJson from '@/data/faq.json';
import type {
  CollectionItem,
  GuideArticle,
  Product,
  StoreLocation,
  Testimonial,
} from './types';
import { getProductPrice } from './pricing';

export const allProducts: Product[] = productsJson as Product[];
export const allCollections: CollectionItem[] = collectionsJson as CollectionItem[];
export const allStores: StoreLocation[] = storesJson as StoreLocation[];
export const allArticles: GuideArticle[] = articlesJson as GuideArticle[];
export const allTestimonials: Testimonial[] = testimonialsJson as Testimonial[];
export const allFaqs: { category: string; question: string; answer: string }[] = faqJson;

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}

export interface ProductFilterState {
  q?: string;
  category?: string;
  subcategory?: string;
  collection?: string;
  metal?: string[];
  purity?: string[];
  minPrice?: number;
  maxPrice?: number;
  minWeight?: number;
  maxWeight?: number;
  occasion?: string[];
  style?: string[];
  gender?: string[];
  region?: string[];
  stone?: string[];
  availability?: string[]; // 'readyToShip' | 'tryAtHome'
  tag?: string;
  sort?: 'popular' | 'new' | 'price-asc' | 'price-desc' | 'weight-asc' | 'weight-desc';
}

export function filterAndSortProducts(
  filters: ProductFilterState,
  source: Product[] = allProducts
): Product[] {
  const query = filters.q?.trim().toLowerCase() || '';

  const filtered = source.filter((product) => {
    if (query) {
      const haystack = `${product.name} ${product.category} ${product.subcategory} ${product.metal} ${product.purity} ${product.style} ${product.region} ${product.tags.join(' ')}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (filters.category && filters.category !== 'All') {
      const catLower = filters.category.toLowerCase();
      if (
        product.category.toLowerCase() !== catLower &&
        product.subcategory.toLowerCase() !== catLower
      ) {
        return false;
      }
    }

    if (filters.subcategory) {
      if (product.subcategory.toLowerCase() !== filters.subcategory.toLowerCase()) {
        return false;
      }
    }

    if (filters.collection) {
      if (product.collection?.toLowerCase() !== filters.collection.toLowerCase()) {
        return false;
      }
    }

    if (filters.metal && filters.metal.length > 0) {
      if (!filters.metal.includes(product.metal)) return false;
    }

    if (filters.purity && filters.purity.length > 0) {
      if (!filters.purity.includes(product.purity)) return false;
    }

    const price = getProductPrice(product);
    if (filters.minPrice !== undefined && price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && price > filters.maxPrice) return false;

    if (filters.minWeight !== undefined && product.netWeight < filters.minWeight) return false;
    if (filters.maxWeight !== undefined && product.netWeight > filters.maxWeight) return false;

    if (filters.occasion && filters.occasion.length > 0) {
      if (!filters.occasion.some((o) => product.occasion.includes(o))) return false;
    }

    if (filters.style && filters.style.length > 0) {
      if (!filters.style.includes(product.style)) return false;
    }

    if (filters.gender && filters.gender.length > 0) {
      if (!filters.gender.includes(product.gender)) return false;
    }

    if (filters.region && filters.region.length > 0) {
      if (!filters.region.includes(product.region)) return false;
    }

    if (filters.stone && filters.stone.length > 0) {
      if (!filters.stone.includes(product.stone)) return false;
    }

    if (filters.availability && filters.availability.length > 0) {
      if (filters.availability.includes('readyToShip') && !product.readyToShip) return false;
      if (filters.availability.includes('tryAtHome') && !product.tryAtHome) return false;
    }

    if (filters.tag) {
      const t = filters.tag.toLowerCase();
      if (!product.tags.some((pt) => pt.toLowerCase() === t)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'new':
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.rating - a.rating);
      break;
    case 'price-asc':
      sorted.sort((a, b) => getProductPrice(a) - getProductPrice(b));
      break;
    case 'price-desc':
      sorted.sort((a, b) => getProductPrice(b) - getProductPrice(a));
      break;
    case 'weight-asc':
      sorted.sort((a, b) => a.netWeight - b.netWeight);
      break;
    case 'weight-desc':
      sorted.sort((a, b) => b.netWeight - a.netWeight);
      break;
    case 'popular':
    default:
      sorted.sort(
        (a, b) =>
          Number(b.isBestseller) - Number(a.isBestseller) ||
          b.reviewsCount - a.reviewsCount
      );
      break;
  }

  return sorted;
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const scoreA =
        (a.metal === product.metal ? 2 : 0) +
        (a.region === product.region ? 2 : 0) +
        (a.style === product.style ? 1 : 0) +
        (a.category === product.category ? 1 : 0);
      const scoreB =
        (b.metal === product.metal ? 2 : 0) +
        (b.region === product.region ? 2 : 0) +
        (b.style === product.style ? 1 : 0) +
        (b.category === product.category ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, count);
}

export function getCompleteTheLook(product: Product, count = 3): Product[] {
  return allProducts
    .filter(
      (p) =>
        p.id !== product.id &&
        p.category !== product.category &&
        p.metal === product.metal
    )
    .sort((a, b) => {
      const matchA =
        (a.style === product.style ? 3 : 0) +
        (a.region === product.region ? 2 : 0) +
        (a.collection === product.collection ? 2 : 0);
      const matchB =
        (b.style === product.style ? 3 : 0) +
        (b.region === product.region ? 2 : 0) +
        (b.collection === product.collection ? 2 : 0);
      return matchB - matchA;
    })
    .slice(0, count);
}
