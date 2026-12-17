'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface MegaMenuColumn {
  heading: string;
  items: { label: string; href: string }[];
}

export interface MegaMenuCategory {
  id: string;
  label: string;
  href: string;
  columns: MegaMenuColumn[];
  featured: {
    title: string;
    subtitle: string;
    image: string;
    href: string;
  };
}

export const MEGA_MENU_DATA: MegaMenuCategory[] = [
  {
    id: 'gold',
    label: 'Gold',
    href: '/jewellery?metal=Gold',
    columns: [
      {
        heading: 'By Category',
        items: [
          { label: 'Necklaces', href: '/jewellery?metal=Gold&category=Necklaces' },
          { label: 'Mangalsutra', href: '/jewellery?category=Mangalsutra' },
          { label: 'Bangles & Kadas', href: '/jewellery?metal=Gold&category=Bangles%20%26%20Kadas' },
          { label: 'Rings', href: '/jewellery?metal=Gold&category=Rings' },
          { label: 'Chains', href: '/jewellery?category=Chains' },
        ],
      },
      {
        heading: 'Earrings & Accents',
        items: [
          { label: 'Jhumka', href: '/jewellery?subcategory=Jhumka' },
          { label: 'Studs', href: '/jewellery?subcategory=Studs' },
          { label: 'Chandbali', href: '/jewellery?subcategory=Chandbali' },
          { label: 'Pendants', href: '/jewellery?category=Pendants' },
          { label: 'Nose Pins', href: '/jewellery?category=Nose%20Pins' },
          { label: 'Anklets', href: '/jewellery?category=Anklets' },
        ],
      },
    ],
    featured: {
      title: 'Mandir Temple Gold',
      subtitle: '22K Antique Nakshi & Kempu Craft',
      image: '/images/prod-temple-necklace.jpg',
      href: '/jewellery?collection=mandir',
    },
  },
  {
    id: 'silver',
    label: 'Silver',
    href: '/silver',
    columns: [
      {
        heading: '925 Sterling Silver',
        items: [
          { label: 'Payal / Anklets', href: '/jewellery?metal=Silver&category=Payal%2FAnklets' },
          { label: 'Toe Rings (Bichiya)', href: '/jewellery?category=Toe%20Rings' },
          { label: 'Oxidised Jewellery', href: '/jewellery?category=Oxidised%20Jewellery' },
          { label: 'Silver Rings', href: '/jewellery?category=Silver%20Rings' },
        ],
      },
      {
        heading: 'Silver Heritage & Gifting',
        items: [
          { label: 'Bracelets & Men’s Kada', href: '/jewellery?metal=Silver&category=Bracelets' },
          { label: 'Silver Pooja Items & Coins', href: '/jewellery?category=Silver%20Pooja%20Items%20%26%20Coins' },
          { label: "Kids' Silver", href: "/jewellery?category=Kids'%20Silver" },
          { label: 'Visit Silver Corner', href: '/silver' },
        ],
      },
    ],
    featured: {
      title: 'Chandi Heritage',
      subtitle: 'Handcrafted 925 Oxidised & 999 Pooja Silver',
      image: '/images/prod-silver-oxidised.jpg',
      href: '/silver',
    },
  },
  {
    id: 'bridal',
    label: 'Bridal',
    href: '/bridal',
    columns: [
      {
        heading: 'Trousseau Essentials',
        items: [
          { label: 'Bridal Sets', href: '/jewellery?subcategory=Bridal%20Sets' },
          { label: 'Temple Jewellery', href: '/jewellery?style=Temple' },
          { label: 'Kundan & Polki', href: '/jewellery?style=Kundan' },
          { label: 'Haar & Rani Haar', href: '/jewellery?subcategory=Haar%20%26%20Rani%20Haar' },
          { label: 'Maang Tikka', href: '/jewellery?subcategory=Maang%20Tikka' },
          { label: 'Bridal Bangles', href: '/jewellery?subcategory=Bridal%20Bangles' },
        ],
      },
      {
        heading: 'Bridal Experiences',
        items: [
          { label: 'Vivaah Editorial Story', href: '/bridal' },
          { label: 'Build Your Trousseau Checklist', href: '/bridal#trousseau' },
          { label: 'Book Bridal Video Consultation', href: '/bridal#consultation' },
        ],
      },
    ],
    featured: {
      title: 'Vivaah Bridal Lounge',
      subtitle: 'Regional Indian bridal looks & bespoke trousseaus',
      image: '/images/prod-kundan-choker.jpg',
      href: '/bridal',
    },
  },
  {
    id: 'shop-by',
    label: 'Shop By',
    href: '/jewellery',
    columns: [
      {
        heading: 'Occasion & Gender',
        items: [
          { label: 'Wedding', href: '/jewellery?occasion=Wedding' },
          { label: 'Festive', href: '/jewellery?occasion=Festive' },
          { label: 'Daily Wear', href: '/jewellery?occasion=Daily%20Wear' },
          { label: 'Office Wear', href: '/jewellery?occasion=Office' },
          { label: 'Women • Men • Kids', href: '/jewellery?gender=Men' },
        ],
      },
      {
        heading: 'Region & Purity',
        items: [
          { label: 'South Indian • Bengali', href: '/jewellery?region=South%20Indian' },
          { label: 'Rajasthani • Maharashtrian • Punjabi', href: '/jewellery?region=Rajasthani' },
          { label: '22K & 24K Pure Gold', href: '/jewellery?purity=22K' },
          { label: '18K & 14K Diamond Gold', href: '/jewellery?purity=18K' },
          { label: 'Under ₹25,000', href: '/jewellery?maxPrice=25000' },
        ],
      },
    ],
    featured: {
      title: 'Roz Everyday Gold',
      subtitle: 'Featherlight 18K & 22K designs from ₹8,200',
      image: '/images/prod-chains-pendants.jpg',
      href: '/jewellery?collection=roz',
    },
  },
];

interface MegaMenuProps {
  activeMenu: string | null;
  onClose: () => void;
}

export function MegaMenu({ activeMenu, onClose }: MegaMenuProps) {
  const category = MEGA_MENU_DATA.find((m) => m.id === activeMenu);
  if (!category) return null;

  return (
    <div
      className="hidden lg:block absolute left-0 right-0 top-full bg-cream border-b border-gold/40 shadow-luxury z-50"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-12 gap-8">
        <div className="col-span-8 grid grid-cols-2 gap-8">
          {category.columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[13px] font-medium uppercase tracking-[0.12em] text-maroon mb-4 pb-2 border-b border-gold/30">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="text-sm text-ink hover:text-maroon transition-colors flex items-center justify-between group"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Featured Image Card per Mega Menu */}
        <div className="col-span-4">
          <Link
            href={category.featured.href}
            onClick={onClose}
            className="block group rounded-xl overflow-hidden border border-gold bg-sand hover:shadow-gold transition-all"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={category.featured.image}
                alt={category.featured.title}
                fill
                sizes="340px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(20,10,8,0.75), transparent 60%)',
                }}
              />
              <div className="absolute bottom-3 left-4 right-4 text-cream">
                <p className="font-serif text-xl font-medium text-cream">
                  {category.featured.title}
                </p>
                <p className="text-[13px] text-gold-light mt-0.5">
                  {category.featured.subtitle}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
