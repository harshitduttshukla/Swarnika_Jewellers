import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost, Tiro_Devanagari_Hindi } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  subsets: ['devanagari', 'latin'],
  weight: ['400'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://swarnikajewellers.in'),
  title: {
    default: 'Swarnika Jewellers | BIS Hallmarked Gold & 925 Silver Jewellery',
    template: '%s | Swarnika Jewellers',
  },
  description:
    'Crafted in Gold. Cherished for Generations. Shop 22K & 18K hallmarked gold, bridal Polki & Temple sets, and 925 sterling silver with transparent live rate breakup.',
  openGraph: {
    title: 'Swarnika Jewellers — Crafted in Gold. Cherished for Generations.',
    description:
      'Authentic Indian gold (24K, 22K, 18K, 14K) and 925 sterling silver jewellery with HUID hallmarking, transparent pricing, and Try at Home.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Swarnika Jewellers',
    images: [{ url: '/images/hero-bridal.jpg', width: 1344, height: 756, alt: 'Swarnika Bridal Collection' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: 'Swarnika Jewellers',
    description:
      'Indian luxury gold (22K, 18K, 14K) and 925 sterling silver jewellery house with BIS Hallmarking & HUID certification.',
    url: 'https://swarnikajewellers.in',
    telephone: '+91-1800-120-7927',
    priceRange: '₹₹ - ₹₹₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14th Road, Linking Junction, Bandra West',
      addressLocality: 'Mumbai',
      addressRegion: 'MH',
      postalCode: '400050',
      addressCountry: 'IN',
    },
    sameAs: ['https://instagram.com', 'https://youtube.com'],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} ${tiroDevanagari.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-cream text-ink font-sans text-base antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
