'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Star,
  Heart,
  ShoppingBag,
  Sparkles,
  Home,
  MessageCircle,
  MapPin,
  ShieldCheck,
  RefreshCw,
  Award,
  Truck,
  Ruler,
  Rotate3d,
  PlayCircle,
  ZoomIn,
  Check,
} from 'lucide-react';
import type { Product, PurityType } from '@/lib/types';
import { calculatePriceBreakup } from '@/lib/pricing';
import { formatINR, formatWeight } from '@/lib/format';
import { useSwarnikaStore } from '@/lib/store';
import {
  getCompleteTheLook,
  getProductById,
  getRelatedProducts,
} from '@/lib/catalog';
import { PriceBreakup } from './PriceBreakup';
import { SizeGuideModal } from './SizeGuideModal';
import { TryOnModal } from './TryOnModal';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';

interface ProductDetailClientProps {
  product: Product;
}

const SAMPLE_REVIEWS = [
  {
    id: 'pr-1',
    name: 'Shruti Nair',
    city: 'Kochi',
    rating: 5,
    date: '2026-11-18',
    text: 'The craftsmanship and finish match the close-up studio photos seamlessly. Every rupee in the price breakup was crystal clear and HUID verified immediately on the BIS app.',
  },
  {
    id: 'pr-2',
    name: 'Priyanka Agarwal',
    city: 'New Delhi',
    rating: 5,
    date: '2026-10-29',
    text: 'Ordered with complimentary gift wrap for my sister. The insured delivery with OTP gave complete peace of mind.',
  },
];

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    recordView,
    recentlyViewed,
    tryAtHomeSelection,
    toggleTryAtHomeItem,
  } = useSwarnikaStore();

  const [selectedPurity, setSelectedPurity] = useState<PurityType>(product.purity);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || '');
  const [engraving, setEngraving] = useState('');
  const [viewMode, setViewMode] = useState<'photo' | 'model' | '360' | 'video'>('photo');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [angle360, setAngle360] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewerName, setNewReviewerName] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    recordView(product.id);
  }, [product.id, recordView]);

  const breakup = calculatePriceBreakup(product, selectedPurity);
  const isWishlisted = wishlist.includes(product.id);
  const completeLook = getCompleteTheLook(product, 3);
  const similarDesigns = getRelatedProducts(product, 4);
  const recentProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  const galleryImages = Array.from(
    new Set([
      ...product.images,
      ...(product.modelImage ? [product.modelImage] : []),
    ])
  );

  const currentImg =
    viewMode === 'model' && product.modelImage
      ? product.modelImage
      : galleryImages[activeImageIdx] || product.images[0];

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
      setPincodeStatus('Please enter a valid 6-digit Indian pincode (e.g. 400050).');
      return;
    }
    const metroPrefixes = ['11', '40', '56', '60', '70', '50', '30', '41'];
    const isMetro = metroPrefixes.some((p) => cleaned.startsWith(p));
    const days = isMetro ? '2–3 business days' : '4–5 business days';
    const codNote =
      breakup.total <= 50000
        ? 'Cash on Delivery & Insured Express available'
        : 'Armoured Insured Express (Prepaid/EMI only above ₹50,000)';
    setPincodeStatus(`Deliverable to ${cleaned} in ${days} • ${codNote}.`);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      purity: selectedPurity,
      size: selectedSize || undefined,
      engraving: engraving.trim() || undefined,
    });
    router.push('/checkout');
  };

  const handleBookTryAtHome = () => {
    if (!tryAtHomeSelection.includes(product.id)) {
      toggleTryAtHomeItem(product.id);
    }
    router.push('/try-at-home');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewerName.trim() || !newReviewText.trim()) return;
    setReviews([
      {
        id: `pr-${Date.now()}`,
        name: newReviewerName.trim(),
        city: 'India',
        rating: 5,
        date: new Date().toISOString().slice(0, 10),
        text: newReviewText.trim(),
      },
      ...reviews,
    ]);
    setNewReviewerName('');
    setNewReviewText('');
    setReviewSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Namaste Swarnika! I am interested in ${product.name} (SKU: ${product.sku}, ${selectedPurity}, ${formatINR(breakup.total)}). Could you assist me?`
  );

  return (
    <div className="pb-28 lg:pb-20 bg-cream">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-[13px] text-muted flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-maroon">Home</Link>
        <span>/</span>
        <Link href={`/jewellery?category=${encodeURIComponent(product.category)}`} className="hover:text-maroon">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-ink font-medium">{product.name}</span>
      </div>

      {/* Main Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* LEFT: GALLERY, 360°, VIDEO, TRY-ON */}
        <div className="lg:col-span-6 space-y-4">
          {/* Media Mode Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewMode('photo')}
              className={`px-3.5 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                viewMode === 'photo'
                  ? 'bg-maroon text-cream border-maroon'
                  : 'bg-sand text-ink border-gold hover:bg-cream'
              }`}
            >
              Studio Photos
            </button>
            {product.modelImage && (
              <button
                type="button"
                onClick={() => setViewMode('model')}
                className={`px-3.5 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                  viewMode === 'model'
                    ? 'bg-maroon text-cream border-maroon'
                    : 'bg-sand text-ink border-gold hover:bg-cream'
                }`}
              >
                View on Model
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode('360')}
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                viewMode === '360'
                  ? 'bg-maroon text-cream border-maroon'
                  : 'bg-sand text-ink border-gold hover:bg-cream'
              }`}
            >
              <Rotate3d className="w-3.5 h-3.5" />
              <span>360° View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('video')}
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                viewMode === 'video'
                  ? 'bg-maroon text-cream border-maroon'
                  : 'bg-sand text-ink border-gold hover:bg-cream'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Product Reel</span>
            </button>
          </div>

          {/* Primary Display Stage */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-sand border border-gold/50 shadow-sm">
            {viewMode === '360' ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-sand">
                <div
                  className="relative w-72 h-72 rounded-2xl overflow-hidden border border-gold shadow-lg transition-transform duration-150"
                  style={{
                    transform: `perspective(900px) rotateY(${angle360}deg) scale(${
                      1 + Math.abs(angle360) * 0.001
                    })`,
                  }}
                >
                  <Image
                    src={product.images[0]}
                    alt={`360 degree view of ${product.name}`}
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                </div>
                <div className="w-full max-w-xs mt-5 space-y-1.5 text-center">
                  <label htmlFor="turntable-slider" className="text-[13px] font-medium text-maroon block">
                    Drag to Rotate 360° Studio Turntable ({angle360}°)
                  </label>
                  <input
                    id="turntable-slider"
                    type="range"
                    min={-45}
                    max={45}
                    value={angle360}
                    onChange={(e) => setAngle360(Number(e.target.value))}
                    className="w-full swarnika-range"
                  />
                </div>
              </div>
            ) : viewMode === 'video' ? (
              <div className="w-full h-full relative bg-maroon-dark flex flex-col items-center justify-center text-cream overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={`${product.name} showcase preview`}
                  fill
                  sizes="600px"
                  className="object-cover opacity-55 scale-105 animate-pulse"
                />
                <div className="relative z-10 text-center p-6 bg-ink/80 backdrop-blur-sm rounded-2xl border border-gold max-w-xs space-y-2">
                  <PlayCircle className="w-10 h-10 text-gold-light mx-auto" />
                  <p className="font-serif text-2xl font-medium text-cream">Macro Karigar Showcase</p>
                  <p className="text-[13px] text-cream/90">
                    High-definition craftsmanship video reel preview. Full MP4 stream activates once connected to Swarnika CDN.
                  </p>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="relative w-full h-full block cursor-zoom-in"
                aria-label={zoomed ? 'Reset image zoom' : 'Zoom product photo'}
              >
                <Image
                  src={currentImg}
                  alt={`${product.name} — ${product.purity} ${product.metal}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className={`object-cover transition-transform duration-500 ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'hover:scale-105'
                  }`}
                />
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-cream/95 border border-gold text-[13px] font-medium text-ink inline-flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5 text-maroon" />
                  <span>{zoomed ? 'Click to Reset' : 'Click to Zoom'}</span>
                </span>
              </button>
            )}
          </div>

          {/* Thumbnail Strip + Virtual Try-On Trigger */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {galleryImages.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => {
                    setViewMode('photo');
                    setActiveImageIdx(idx);
                  }}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    viewMode === 'photo' && activeImageIdx === idx
                      ? 'border-maroon'
                      : 'border-gold/40 hover:border-gold'
                  }`}
                >
                  <Image src={img} alt={`${product.name} view ${idx + 1}`} fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTryOnOpen(true)}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Virtual Try-On</span>
            </button>
          </div>
        </div>

        {/* RIGHT: DETAILS, OPTIONS, LIVE BREAKUP, CTAS */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
              <span className="uppercase tracking-[0.12em] text-maroon font-medium">
                {product.metal} • {selectedPurity} • SKU {product.sku}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-ink">
                <Star className="w-4 h-4 fill-gold text-gold" />
                {product.rating.toFixed(1)} ({product.reviewsCount + reviews.length - SAMPLE_REVIEWS.length} reviews)
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink mt-2">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-medium text-maroon tabular-nums">
                {formatINR(breakup.total)}
              </span>
              <span className="text-[13px] text-muted">
                (Inclusive of 3% GST • Net {formatWeight(product.netWeight)})
              </span>
            </div>

            <p className="text-[13px] text-emerald font-medium mt-1">
              EMI starting {formatINR(Math.round(breakup.total / 12))}/month • BIS HUID: {product.huid}
            </p>
          </div>

          <p className="text-base text-muted leading-relaxed">{product.description}</p>

          {/* Purity Selector */}
          {product.purityOptions && product.purityOptions.length > 1 && (
            <div className="space-y-2">
              <span className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink block">
                Select Metal Purity (Price updates live)
              </span>
              <div className="flex flex-wrap gap-2">
                {product.purityOptions.map((pur) => (
                  <button
                    key={pur}
                    type="button"
                    onClick={() => setSelectedPurity(pur)}
                    className={`px-4 py-2 rounded-full text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                      selectedPurity === pur
                        ? 'bg-maroon text-cream border-maroon'
                        : 'bg-sand text-ink border-gold hover:bg-cream'
                    }`}
                  >
                    {pur}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector + Size Guide Modal Trigger */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
                  Select Size / Fit
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-[13px] uppercase tracking-[0.12em] font-medium text-maroon hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 rounded-lg text-[13px] uppercase tracking-[0.12em] font-medium border transition-colors ${
                      selectedSize === sz
                        ? 'bg-maroon text-cream border-maroon'
                        : 'bg-sand text-ink border-gold hover:bg-cream'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Complimentary Engraving Option */}
          {product.metal !== 'Silver' || product.category === 'Bracelets' ? (
            <div className="space-y-1.5">
              <label htmlFor="engraving-input" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink block">
                Complimentary Inner Engraving (Optional)
              </label>
              <input
                id="engraving-input"
                type="text"
                maxLength={15}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Initials or auspicious date (max 15 chars)"
                className="w-full sm:w-80 px-3.5 py-2.5 rounded-lg bg-sand/70 border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
              />
            </div>
          ) : null}

          {/* Primary Action Buttons */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    productId: product.id,
                    purity: selectedPurity,
                    size: selectedSize || undefined,
                    engraving: engraving.trim() || undefined,
                  })
                }
                className="flex-1 min-w-[180px] py-3.5 px-6 rounded-full bg-maroon hover:bg-maroon-dark text-cream text-[13px] uppercase tracking-[0.12em] font-medium transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="flex-1 min-w-[150px] py-3.5 px-6 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-full border transition-colors ${
                  isWishlisted
                    ? 'border-maroon bg-maroon/10 text-maroon'
                    : 'border-gold text-ink hover:bg-sand'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-maroon' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {product.tryAtHome && (
                <button
                  type="button"
                  onClick={handleBookTryAtHome}
                  className="py-2.5 px-3 rounded-xl border border-gold bg-sand hover:bg-cream text-[13px] uppercase tracking-[0.12em] font-medium text-ink inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Home className="w-3.5 h-3.5 text-maroon" />
                  <span>Try at Home</span>
                </button>
              )}
              <a
                href={`https://wa.me/919820144550?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl border border-emerald bg-emerald text-[13px] uppercase tracking-[0.12em] font-medium text-cream inline-flex items-center justify-center gap-1.5 hover:bg-maroon transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/stores"
                className="py-2.5 px-3 rounded-xl border border-gold bg-sand hover:bg-cream text-[13px] uppercase tracking-[0.12em] font-medium text-ink inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-maroon" />
                <span>In Store</span>
              </Link>
            </div>
          </div>

          {/* Pincode Delivery & COD Check */}
          <div className="p-4 rounded-xl bg-sand border border-gold/40 space-y-2.5">
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink">
              Check Insured Delivery Date &amp; COD Availability
            </p>
            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit Pincode (e.g. 400050)"
                aria-label="Delivery pincode"
                className="flex-1 px-3 py-2 rounded-lg bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Check
              </button>
            </form>
            {pincodeStatus && (
              <p className="text-[13px] text-emerald flex items-center gap-1.5 font-medium">
                <Check className="w-4 h-4 shrink-0" />
                <span>{pincodeStatus}</span>
              </p>
            )}
          </div>

          {/* Transparent Price Breakup Table */}
          <PriceBreakup product={product} selectedPurity={selectedPurity} />

          {/* Trust Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[13px] text-center">
            <div className="p-3 rounded-xl bg-sand border border-gold/40 space-y-1">
              <Award className="w-4 h-4 text-maroon mx-auto" />
              <p className="font-medium text-ink">BIS Hallmark</p>
            </div>
            <div className="p-3 rounded-xl bg-sand border border-gold/40 space-y-1">
              <RefreshCw className="w-4 h-4 text-maroon mx-auto" />
              <p className="font-medium text-ink">Lifetime Exchange</p>
            </div>
            <div className="p-3 rounded-xl bg-sand border border-gold/40 space-y-1">
              <ShieldCheck className="w-4 h-4 text-maroon mx-auto" />
              <p className="font-medium text-ink">15-Day Return</p>
            </div>
            <div className="p-3 rounded-xl bg-sand border border-gold/40 space-y-1">
              <Truck className="w-4 h-4 text-maroon mx-auto" />
              <p className="font-medium text-ink">Insured Shipping</p>
            </div>
          </div>

          {/* Product Details Specifications & EMI */}
          <div className="rounded-xl border border-gold/45 bg-sand/70 p-5 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-ink">
              Jewellery Specifications &amp; Hallmark Details
            </h2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              <div className="border-b border-gold/25 pb-1.5">
                <dt className="text-muted">Metal &amp; Purity</dt>
                <dd className="font-medium text-ink">{product.metal} ({selectedPurity})</dd>
              </div>
              <div className="border-b border-gold/25 pb-1.5">
                <dt className="text-muted">HUID / Certification</dt>
                <dd className="font-medium text-ink">BIS {product.huid}</dd>
              </div>
              <div className="border-b border-gold/25 pb-1.5">
                <dt className="text-muted">Gross Weight</dt>
                <dd className="font-medium text-ink">{formatWeight(product.grossWeight)}</dd>
              </div>
              <div className="border-b border-gold/25 pb-1.5">
                <dt className="text-muted">Net Metal Weight</dt>
                <dd className="font-medium text-ink">{formatWeight(product.netWeight)}</dd>
              </div>
              <div className="border-b border-gold/25 pb-1.5">
                <dt className="text-muted">Stone Details</dt>
                <dd className="font-medium text-ink">{product.stone}</dd>
              </div>
              <div className="border-b border-gold/25 pb-1.5">
                <dt className="text-muted">Style &amp; Heritage</dt>
                <dd className="font-medium text-ink">{product.style} • {product.region}</dd>
              </div>
              <div className="col-span-2 pt-1">
                <dt className="text-muted">Dimensions</dt>
                <dd className="font-medium text-ink">{product.dimensions}</dd>
              </div>
            </dl>

            <div className="pt-2 border-t border-gold/30">
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-maroon mb-2">
                Flexible EMI Options (Zero Down-Payment Eligible)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[13px]">
                {[3, 6, 9, 12].map((m) => (
                  <div key={m} className="p-2.5 rounded-lg bg-cream border border-gold/35 text-center">
                    <p className="font-medium text-ink">{formatINR(Math.round(breakup.total / m))}/mo</p>
                    <p className="text-muted">{m} months</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLETE THE LOOK */}
      {completeLook.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 space-y-6">
          <div>
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Curated Pairing
            </p>
            <h2 className="font-serif text-3xl font-medium text-ink">
              Complete the Look
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {completeLook.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </section>
      )}

      {/* SIMILAR DESIGNS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 space-y-6">
        <div>
          <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
            You May Also Love
          </p>
          <h2 className="font-serif text-3xl font-medium text-ink">
            Similar Designs
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {similarDesigns.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      </section>

      {/* RECENTLY VIEWED */}
      {recentProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 space-y-6">
          <h2 className="font-serif text-3xl font-medium text-ink">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </section>
      )}

      {/* CUSTOMER REVIEWS WITH PHOTOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-3xl font-medium text-ink">
              Verified Customer Reviews
            </h2>
            {reviews.map((rev) => (
              <div key={rev.id} className="p-5 rounded-2xl bg-sand border border-gold/40 flex gap-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-gold/35">
                  <Image src={product.images[0]} alt={product.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-sm text-ink">{rev.name}</p>
                    <span className="text-[13px] text-muted">• {rev.city}</span>
                    <div className="flex text-gold ml-1">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{rev.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleAddReview}
              className="p-6 rounded-2xl bg-sand border border-gold/45 space-y-4"
            >
              <h3 className="font-serif text-2xl font-medium text-ink">
                Share Your Swarnika Experience
              </h3>
              {reviewSubmitted && (
                <p className="text-[13px] text-emerald bg-cream border border-emerald/40 p-2.5 rounded-lg">
                  Thank you! Your review has been added below.
                </p>
              )}
              <input
                type="text"
                required
                value={newReviewerName}
                onChange={(e) => setNewReviewerName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full px-3.5 py-2.5 rounded-lg bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
              />
              <textarea
                required
                rows={3}
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                placeholder="Tell future brides & buyers about the finish, fit, and packaging..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Post Verified Review
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MOBILE STICKY ADD TO CART BAR */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-md border-t border-gold px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
        <div>
          <p className="text-[13px] text-muted">{selectedPurity} • {formatWeight(product.netWeight)}</p>
          <p className="text-lg font-medium text-maroon tabular-nums">{formatINR(breakup.total)}</p>
        </div>
        <button
          type="button"
          onClick={() =>
            addToCart({
              productId: product.id,
              purity: selectedPurity,
              size: selectedSize || undefined,
              engraving: engraving.trim() || undefined,
            })
          }
          className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium inline-flex items-center gap-1.5"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        defaultTab={product.category.includes('Bangle') ? 'bangle' : 'ring'}
      />
      <TryOnModal open={tryOnOpen} onClose={() => setTryOnOpen(false)} product={product} />
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
