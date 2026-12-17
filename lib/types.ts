export type MetalType = 'Gold' | 'Silver' | 'Rose Gold' | 'White Gold';
export type PurityType = '24K' | '22K' | '18K' | '14K' | '925' | '999';

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  metal: MetalType;
  purity: PurityType;
  purityOptions?: PurityType[];
  category: string;
  subcategory: string;
  collection?: 'mandir' | 'vivaah' | 'roz' | 'chandi';
  occasion: string[];
  style: string;
  region: string;
  gender: 'Women' | 'Men' | 'Kids' | 'Unisex';
  stone: string;
  grossWeight: number;
  netWeight: number;
  stoneValue: number;
  makingChargePercent: number;
  images: string[];
  modelImage?: string;
  tags: string[];
  isBestseller: boolean;
  isNew: boolean;
  tryAtHome: boolean;
  readyToShip: boolean;
  rating: number;
  reviewsCount: number;
  huid: string;
  dimensions: string;
  sizes?: string[];
  description: string;
}

export interface RatesData {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  gold14k: number;
  silver: number;
  silver999: number;
  currency: string;
  unit: string;
  updatedAt: string;
  sourceNote: string;
  cities: { city: string; delta24k: number; deltaSilver: number }[];
  history30d: {
    date: string;
    gold24k: number;
    gold22k: number;
    gold18k: number;
    silver: number;
  }[];
}

export interface CollectionItem {
  id: string;
  slug: string;
  name: string;
  hindiName: string;
  subtitle: string;
  tagline: string;
  description: string;
  image: string;
  filterQuery: string;
  theme: 'gold' | 'maroon' | 'ivory' | 'silver';
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  whatsapp: string;
  timings: string;
  features: string[];
  coordinates: { lat: number; lng: number };
  image: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  city: string;
  productSlug: string;
  productName: string;
  rating: number;
  date: string;
  verified: boolean;
  photo: string;
  quote: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  excerpt: string;
  relatedTags: string[];
  sections: { heading: string; body: string }[];
}

export interface PriceBreakupResult {
  purity: PurityType;
  ratePerGram: number;
  netWeight: number;
  metalValue: number;
  stoneValue: number;
  makingChargePercent: number;
  makingCharges: number;
  subtotal: number;
  gst: number;
  total: number;
}
