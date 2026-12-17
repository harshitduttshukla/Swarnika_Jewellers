'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Heart,
  User,
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronDown,
  Globe,
} from 'lucide-react';
import { AnnouncementBar } from './AnnouncementBar';
import { BrandLogo } from './BrandLogo';
import { MegaMenu, MEGA_MENU_DATA } from './MegaMenu';
import { useSwarnikaStore } from '@/lib/store';
import { allProducts } from '@/lib/catalog';
import { getProductPrice } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { copyDictionary } from '@/lib/i18n';

const QUICK_CATEGORIES = [
  'Lakshmi Temple Necklace',
  'Mangalsutra',
  'Jhumka',
  'Silver Payal',
  '24K Gold Coin',
  'Navratna Ring',
];

export function Header() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const {
    cart,
    wishlist,
    locale,
    setLocale,
    setCartDrawerOpen,
  } = useSwarnikaStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const cartCount = mounted ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;
  const t = copyDictionary[mounted ? locale : 'en'];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allProducts
      .filter((p) =>
        `${p.name} ${p.category} ${p.subcategory} ${p.metal} ${p.purity} ${p.region} ${p.style}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/jewellery?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header
      className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-gold/40"
      onMouseLeave={() => setActiveMenu(null)}
    >
      <AnnouncementBar />

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-20 flex items-center justify-between gap-4 relative">
        {/* Left: Mobile hamburger + Desktop Search */}
        <div className="flex items-center gap-2 lg:gap-4 flex-1">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 -ml-2 text-ink hover:text-maroon"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Search Box */}
          <div ref={searchRef} className="relative hidden lg:block w-full max-w-xs">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder={t.searchPlaceholder}
                aria-label="Search jewellery"
                className="w-full pl-9 pr-3 py-2 text-[13px] rounded-full bg-sand/70 border border-gold/50 focus:border-maroon focus:outline-none text-ink placeholder:text-muted"
              />
            </form>

            {searchOpen && (
              <div className="absolute left-0 top-full mt-2 w-96 bg-cream border border-gold rounded-xl shadow-luxury p-4 z-50">
                {searchQuery.trim() ? (
                  searchResults.length > 0 ? (
                    <div>
                      <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium mb-2">
                        Matching Designs
                      </p>
                      <div className="space-y-2">
                        {searchResults.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-sand transition-colors"
                          >
                            <div className="relative w-11 h-11 rounded-md overflow-hidden shrink-0 border border-gold/30">
                              <Image
                                src={p.images[0]}
                                alt={p.name}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium text-ink truncate">{p.name}</p>
                              <p className="text-[13px] text-muted">
                                {p.purity} {p.metal} • {formatINR(getProductPrice(p))}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href={`/jewellery?q=${encodeURIComponent(searchQuery.trim())}`}
                        onClick={() => setSearchOpen(false)}
                        className="mt-3 block text-center text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline"
                      >
                        View all results for &ldquo;{searchQuery}&rdquo; →
                      </Link>
                    </div>
                  ) : (
                    <p className="text-[13px] text-muted py-2">
                      No exact designs found for &ldquo;{searchQuery}&rdquo;. Try searching &ldquo;Temple&rdquo;, &ldquo;Kundan&rdquo;, or &ldquo;Payal&rdquo;.
                    </p>
                  )
                ) : (
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium mb-2">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_CATEGORIES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => {
                            setSearchQuery(term);
                            setSearchOpen(false);
                            router.push(`/jewellery?q=${encodeURIComponent(term)}`);
                          }}
                          className="text-[13px] px-3 py-1 rounded-full bg-sand border border-gold/50 text-ink hover:border-maroon hover:text-maroon transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Center (Desktop) / Left-Center (Mobile): Brand Logo */}
        <div className="shrink-0">
          <BrandLogo showHindi={mounted && locale === 'hi'} subtitle={t.brandSubtitle} />
        </div>

        {/* Right: Language toggle + Utility Icons */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-3 flex-1">
          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold text-[13px] uppercase tracking-[0.12em] font-medium text-ink hover:bg-sand transition-colors"
            title="Switch English / हिंदी (i18n Stub)"
            aria-label="Toggle language between English and Hindi"
          >
            <Globe className="w-3.5 h-3.5 text-gold" />
            <span>{mounted && locale === 'hi' ? 'हिं | EN' : 'EN | हिं'}</span>
          </button>

          <Link
            href="/stores"
            className="p-2 text-ink hover:text-maroon transition-colors hidden sm:inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] font-medium"
            aria-label="Store Locator"
            title="Find a Showroom"
          >
            <MapPin className="w-5 h-5 text-gold" />
            <span className="hidden xl:inline">Stores</span>
          </Link>

          <Link
            href="/wishlist"
            className="relative p-2 text-ink hover:text-maroon transition-colors"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-maroon text-cream text-[13px] font-medium flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            className="p-2 text-ink hover:text-maroon transition-colors hidden sm:inline-flex"
            aria-label="Account"
            title="My Account"
          >
            <User className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="relative p-2 text-ink hover:text-maroon transition-colors"
            aria-label="Open Shopping Bag"
            title="Shopping Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-gold text-ink text-[13px] font-medium flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden px-4 pb-2.5">
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label="Search jewellery on mobile"
            className="w-full pl-9 pr-3 py-2 text-[13px] rounded-full bg-sand/70 border border-gold/50 focus:border-maroon focus:outline-none text-ink placeholder:text-muted"
          />
        </form>
      </div>

      {/* Desktop Navigation Strip */}
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:block border-t border-gold/30 bg-sand/50"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-7 h-12 text-[13px] font-medium tracking-[0.12em] uppercase">
          {MEGA_MENU_DATA.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setActiveMenu(item.id)}
              className="h-full flex items-center"
            >
              <Link
                href={item.href}
                onClick={() => setActiveMenu(null)}
                className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors ${
                  activeMenu === item.id
                    ? 'border-maroon text-maroon'
                    : 'border-transparent text-ink hover:text-maroon'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gold" />
              </Link>
            </div>
          ))}

          <Link
            href="/coins"
            onMouseEnter={() => setActiveMenu(null)}
            className="text-ink hover:text-maroon transition-colors"
          >
            Gold Coins &amp; Bars
          </Link>
          <Link
            href="/jewellery?occasion=Gifting"
            onMouseEnter={() => setActiveMenu(null)}
            className="text-ink hover:text-maroon transition-colors"
          >
            Gifting
          </Link>
          <Link
            href="/try-at-home"
            onMouseEnter={() => setActiveMenu(null)}
            className="text-maroon hover:text-maroon-dark transition-colors"
          >
            Try at Home
          </Link>
          <Link
            href="/savings-scheme"
            onMouseEnter={() => setActiveMenu(null)}
            className="text-emerald hover:text-maroon transition-colors"
          >
            11+1 Plan
          </Link>
        </div>
      </nav>

      {/* Desktop MegaMenu Dropdown */}
      <MegaMenu activeMenu={activeMenu} onClose={() => setActiveMenu(null)} />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[148px] bottom-0 bg-cream z-50 overflow-y-auto border-t border-gold/40 p-5 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-gold/30">
            <span className="font-serif text-xl font-medium text-maroon">Browse Swarnika</span>
            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
              className="px-3.5 py-1.5 rounded-full border border-gold text-[13px] uppercase tracking-[0.12em] font-medium text-ink"
            >
              {locale === 'hi' ? 'English' : 'हिंदी'}
            </button>
          </div>

          <div className="space-y-4">
            {MEGA_MENU_DATA.map((cat) => (
              <div key={cat.id} className="border-b border-gold/25 pb-3">
                <Link
                  href={cat.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-xl font-medium text-ink flex items-center justify-between"
                >
                  <span>{cat.label}</span>
                  <span className="text-[13px] text-maroon uppercase tracking-[0.12em] font-medium">
                    View All
                  </span>
                </Link>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {cat.columns
                    .flatMap((c) => c.items)
                    .slice(0, 6)
                    .map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-[14px] text-muted hover:text-maroon py-1"
                      >
                        {sub.label}
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1 text-[13px] uppercase tracking-[0.12em] font-medium">
            <Link
              href="/coins"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-sand border border-gold text-ink text-center"
            >
              Gold Coins &amp; Bars
            </Link>
            <Link
              href="/jewellery?occasion=Gifting"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-sand border border-gold text-ink text-center"
            >
              Gifting
            </Link>
            <Link
              href="/try-at-home"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-maroon text-cream text-center"
            >
              Try at Home
            </Link>
            <Link
              href="/savings-scheme"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-gold text-ink hover:bg-[#9A7733] text-center"
            >
              11 + 1 Plan
            </Link>
            <Link
              href="/gold-rate"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-sand border border-gold text-ink text-center"
            >
              Gold Rate Today
            </Link>
            <Link
              href="/stores"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-sand border border-gold text-ink text-center"
            >
              Store Locator
            </Link>
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="p-3 rounded-lg bg-sand border border-gold text-ink text-center col-span-2"
            >
              My Account &amp; Orders
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
