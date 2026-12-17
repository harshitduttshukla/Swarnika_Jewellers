# Swarnika Jewellers — Gold & Silver Jewellery E-Commerce

> *"Crafted in Gold. Cherished for Generations."*

A complete, luxury Indian gold (`24K`, `22K`, `18K`, `14K`) and `925` / `999` silver jewellery storefront built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For production verification:
```bash
npm run typecheck
npm run build
npm run start
```

---

## Project Architecture

```text
├── app/
│   ├── layout.tsx               # Fonts (Cormorant Garamond, Jost, Tiro Devanagari Hindi) & JewelryStore JSON-LD
│   ├── page.tsx                 # 15-section Home Showcase
│   ├── jewellery/page.tsx       # Multi-facet Catalogue with bottom-sheet mobile filters
│   ├── product/[slug]/page.tsx  # Product Detail Page (Live Price Breakup, 360°, Try-On, Pincode, Reviews)
│   ├── bridal/page.tsx          # Editorial Vivaah Bridal Page, Trousseau Checklist & Consultation
│   ├── silver/page.tsx          # Cool-toned 925 & 999 Silver Corner
│   ├── gold-rate/page.tsx       # City-wise Gold/Silver Rate Table + 30-day Interactive SVG Trend Chart
│   ├── coins/page.tsx           # 1g–100g 24K Bullion Coins & Bars
│   ├── savings-scheme/page.tsx  # 11 + 1 Swarna Vriddhi Calculator & Enrolment Enquiry
│   ├── stores/page.tsx          # 6 Flagship Indian Showrooms, City Search & Appointment Booking
│   ├── try-at-home/page.tsx     # Up to 5-design Try at Home Scheduler
│   ├── about/page.tsx           # Brand Story, Karigar Craftsmanship & 5-Stage Process Timeline
│   ├── guide/                   # Jewellery Guide Journal + 5 SEO Seed Articles
│   ├── cart/, wishlist/, checkout/, account/
│   ├── policies/[slug]/         # Shipping, Returns, Lifetime Exchange, Buyback, Privacy, Terms
│   ├── contact/page.tsx         # Concierge Form, FAQ Accordion & Careers
│   ├── sitemap.ts & robots.ts   # Dynamic XML Sitemap & Robots rules
├── components/                  # Header, MegaMenu, Footer, ProductCard, FilterSidebar, PriceBreakup, etc.
├── data/
│   ├── rates.json               # Central live metal rates (every site price is computed from this file)
│   ├── products.json            # 46 Indian gold & silver jewellery items + bullion coins/bars
│   ├── collections.json         # Mandir, Vivaah, Roz, Chandi editorial collections
│   ├── stores.json              # Flagship showroom directory
│   ├── articles.json            # Jewellery Guide seed articles
│   ├── testimonials.json        # Verified buyer reviews
│   └── faq.json                 # Concierge FAQ items
├── lib/
│   ├── pricing.ts               # Live price breakup engine (Metal + Stones + Making + 3% GST)
│   ├── catalog.ts               # Filtering, sorting, and recommendation helpers
│   ├── store.ts                 # Zustand persisted store (Cart, Wishlist, Trousseau, Account)
│   ├── format.ts                # Indian Rupee (`en-IN`) formatting & weights
│   └── i18n.ts                  # English / Hindi localization dictionary stub
└── public/images/               # Curated local high-resolution jewellery photography
```

---

## Placeholder Services & How to Connect Production Backends

1. **Live Gold & Silver Rate Feed (`data/rates.json` & `lib/pricing.ts`)**
   - *Current*: Static JSON reference rates (`24K ₹7,800/g`, `22K ₹7,150/g`, `18K ₹5,850/g`, `Silver ₹95/g`).
   - *Production*: Replace `liveRates` reads with a Next.js Route Handler (`/api/rates`) polling IBJA / Metals-API / MCX bullion feed with `revalidate: 300`.
2. **Checkout & Payments (`app/checkout/page.tsx`)**
   - *Current*: UI-only payment selection (UPI, Cards, Net Banking, EMI, COD) creating persisted demo orders.
   - *Production*: Integrate the **Razorpay Checkout SDK** (`window.Razorpay`) inside `handleCheckoutSubmit` and verify payment signatures server-side via `/api/orders/verify`.
3. **AR Virtual Try-On (`components/TryOnModal.tsx`)**
   - *Current*: Live `getUserMedia` camera preview with interactive overlay positioning & scale controls.
   - *Production*: Connect **Banuba Face AR SDK**, **DeepAR**, or **MediaPipe Face/Pose Landmarker** to anchor earring & necklace coordinates dynamically.
4. **Product 360° & Video (`components/ProductDetailClient.tsx`)**
   - *Current*: Interactive studio turntable angle slider & showcase reel preview.
   - *Production*: Supply 24-frame turntable image arrays or HLS/MP4 video URLs per SKU in `data/products.json`.
5. **Product & CMS Migration (`data/*.json`)**
   - *Current*: Local typed JSON datasets (`products.json`, `collections.json`) + local `/public/images/*.jpg` (configured in `next.config.ts` to also support `images.unsplash.com`).
   - *Production*: Swap `lib/catalog.ts` fetchers to pull from Shopify Storefront API, Sanity, or Strapi, and push `/public/images` to a CDN.
6. **Maps, Forms, Auth & WhatsApp**
   - Replace the showroom map preview in `app/stores/page.tsx` with Google Maps Embed / Mapbox GL JS.
   - Wire booking/contact/savings-scheme forms to a CRM webhook or email API (Resend / SendGrid) and connect `/account` to NextAuth / OTP SMS login (MSG91).
