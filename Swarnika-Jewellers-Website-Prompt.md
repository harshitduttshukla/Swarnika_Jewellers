# Prompt: Build "Swarnika Jewellers" – Indian Gold & Silver Jewellery Website

Copy everything below this line and give it to your agent.

---

## Role & Goal

You are a senior full-stack developer and luxury e-commerce designer. Build a complete, production-quality, responsive website for **Swarnika Jewellers** — an Indian jewellery brand focused on **gold (22K, 18K, 14K) and silver (925 sterling)** jewellery. The site must feel premium, traditional-yet-modern, and trustworthy, and must convert visitors into buyers and store visitors.

Take inspiration from the *patterns* of leading Indian jewellery sites (bridal storytelling, virtual try-on, transparent price breakup, heritage editorial look, strong filters) but create a fully **original** brand, design, copy and imagery. Do not copy any logos, text, photos or exact layouts from other brands.

## Tech Stack

- **Next.js (App Router) + TypeScript + Tailwind CSS**
- Framer Motion for subtle animations
- Product data from local JSON files (`/data/products.json`, `/data/collections.json`) so it can later move to a CMS / Shopify
- Cart state with Zustand (persisted in localStorage)
- Fully responsive (mobile-first — most Indian buyers shop on phone)
- SEO: metadata per page, Open Graph, JSON-LD (`Organization`, `JewelryStore`, `Product`, `BreadcrumbList`), sitemap.xml, robots.txt
- Accessible (WCAG AA contrast, keyboard navigation, alt text)
- Use high-quality placeholder images (Unsplash) with descriptive alt text; keep them easy to replace

## Brand Identity

- **Name:** Swarnika Jewellers (Swarnika = "golden" in Sanskrit)
- **Tagline:** "Crafted in Gold. Cherished for Generations."
- **Colour palette:**
  - Deep maroon `#5A0F1C` (primary, heritage)
  - Rich gold `#C9A24A` (accents, buttons, borders)
  - Ivory / cream `#FBF6EE` (backgrounds)
  - Charcoal `#1F1A17` (text)
  - Silver grey `#BFC3C7` (silver collection accents)
- **Fonts:** Headings – *Cormorant Garamond* or *Playfair Display*; Body – *Inter* or *Poppins*; optional Devanagari accent – *Tiro Devanagari Hindi*
- **Mood:** Royal Indian heritage + clean modern luxury. Subtle mandala / paisley line patterns as dividers, thin gold borders, lots of white space, large close-up product photography.
- **Logo:** Text logo "SWARNIKA" in serif with a small lotus or kalash line icon (create as SVG).

## Global Elements

### Top Announcement Bar
Rotating messages: "Today's Gold Rate: 22K ₹X/g | 24K ₹Y/g" (from a JSON value, easy to update), "BIS Hallmarked • HUID Certified", "Free Insured Shipping Across India", "Lifetime Exchange & Buyback".

### Header
- Logo centre (desktop) / left (mobile)
- Search with suggestions (products, categories)
- Icons: Store locator, Wishlist, Account, Cart (with count)
- **Mega menu:**
  - **Gold:** Necklaces, Mangalsutra, Earrings (Jhumka, Studs, Chandbali), Bangles & Kadas, Rings, Chains, Pendants, Nose Pins, Anklets
  - **Silver:** Payal/Anklets, Toe Rings, Oxidised Jewellery, Silver Rings, Bracelets, Silver Pooja Items & Coins, Kids' Silver
  - **Bridal:** Bridal Sets, Temple Jewellery, Kundan & Polki, Haar & Rani Haar, Maang Tikka, Bridal Bangles
  - **Shop By:** Occasion (Wedding, Festive, Daily Wear, Office), Region (South Indian, Bengali, Rajasthani, Maharashtrian, Punjabi), Price, Purity (24K/22K/18K/14K/925), Gender (Women, Men, Kids)
  - **Gold Coins & Bars**
  - **Gifting**
- Each mega menu column shows one featured image card.

### Footer
- About, Our Craft, Store Locator, Gold Rate, Digital Gold Savings Scheme, Blog/Jewellery Guide, Careers, Contact
- Policies: Shipping, Returns, Lifetime Exchange, Buyback, Privacy, Terms
- Trust badges: BIS Hallmark, HUID, Certified Diamonds, Secure Payments (UPI, cards, net banking, EMI)
- Newsletter signup, social icons, WhatsApp chat button
- Floating **WhatsApp "Chat with Expert"** button on every page

## Pages

### 1. Home Page
1. **Hero slider** (full width, 3 slides, auto-play with pause): Bridal Collection, Festive Gold, Silver Elegance — each with headline, short line, CTA.
2. **Shop by Category** – circular image icons (Necklaces, Earrings, Bangles, Rings, Mangalsutra, Chains, Silver Payal, Coins).
3. **Today's Gold & Silver Rate widget** – 24K, 22K, 18K, Silver per gram, "last updated" time.
4. **Featured Collections** – large editorial tiles with story copy (e.g., "Mandir – Temple Jewellery", "Vivaah – Bridal", "Roz – Lightweight Daily Gold", "Chandi – Silver Heritage").
5. **The Bridal Story** – full-width editorial section with a bride image, regional bridal looks (South Indian, Bengali, Punjabi, Marathi, Gujarati) as clickable cards.
6. **Bestsellers carousel** – product cards.
7. **Shop by Price** – Under ₹10,000 / ₹25,000 / ₹50,000 / ₹1 Lakh / Premium.
8. **Lightweight Gold for Everyday** strip.
9. **Silver Corner** – distinct silver-themed section (cool grey tones).
10. **Why Swarnika** – BIS Hallmarked, Transparent Pricing, Lifetime Exchange, Free Try-at-Home, Easy EMI, 100% Insured Delivery.
11. **Virtual Try-On teaser** – "Try it on with your camera" CTA.
12. **Customer stories / reviews** with photos and star ratings.
13. **Instagram-style gallery** grid.
14. **Store locator CTA** – "Visit our showroom / Book an appointment".
15. **Jewellery Guide** blog preview (How to check gold purity, Ring size guide, Caring for silver).

### 2. Category / Listing Page
- Banner with category name and short description
- **Left filter sidebar** (bottom-sheet drawer on mobile):
  Metal (Gold/Silver/Rose Gold/White Gold), Purity (24K/22K/18K/14K/925), Price range slider, Weight range (grams), Occasion, Style (Temple, Kundan, Antique, Modern, Oxidised), Gender, Region, Stone (Plain, Diamond, Ruby, Emerald, Polki), Availability (Ready to ship, Try at home)
- Sort: Popular, New, Price low–high, high–low, Weight
- Active filter chips with "clear all"
- Product grid (2 cols mobile, 4 desktop), infinite scroll or "Load more"
- **Product card:** image with second image on hover, wishlist heart, name, purity + weight (e.g., "22K • 12.4 g"), price, "Try at Home" tag, "New"/"Bestseller" badge, quick view

### 3. Product Detail Page (most important)
- Image gallery with zoom, thumbnails, product video, **360° view** placeholder, "View on model" image
- **Virtual Try-On** button (opens camera modal; can be a stub/placeholder UI with "coming soon" logic, structured for later AR integration)
- Title, SKU, rating, price
- **Transparent Price Breakup table** (key trust feature):
  | Component | Rate | Weight | Value |
  |---|---|---|---|
  | Gold (22K) | ₹X/g | 12.4 g | ₹… |
  | Stones | — | — | ₹… |
  | Making Charges | X% | — | ₹… |
  | GST (3%) | — | — | ₹… |
  | **Total** | | | **₹…** |
  Price must be **calculated** from the live gold/silver rate JSON × weight + making + stones + GST.
- Options: Size selector (ring/bangle size) with **size guide modal**, purity choice where applicable, engraving option
- Pincode check for delivery date & COD availability
- Buttons: **Add to Cart**, **Buy Now**, **Book Try at Home**, **Chat on WhatsApp**, **Find in Store**
- Product details: metal, purity, gross weight, net weight, dimensions, stone details, HUID/hallmark info, certification
- Trust row: BIS Hallmark, Lifetime Exchange, 15-day Return, Insured Shipping
- EMI options display
- "Complete the Look" (matching set), "Similar Designs", "Recently Viewed"
- Reviews with photos

### 4. Bridal Collection Page
Editorial, magazine-style long scroll: regional bride stories, full bridal sets, "Build your bridal trousseau" checklist, book a bridal consultation form (video or in-store).

### 5. Silver Collection Page
Separate cool-toned theme (silver/grey accents) while keeping the brand: payal, toe rings, oxidised, pooja silver, coins, gifting for kids.

### 6. Gold Rate Page
Today's rate table (24K/22K/18K/Silver), 30-day trend chart (dummy data from JSON), city selector, explainer on purity and hallmarking.

### 7. Gold Coins & Bars
Weights 1g–100g, 24K 999.9 purity, quick buy.

### 8. Digital Gold / Savings Scheme Page
Explain an "11 + 1 monthly plan" (pay 11 instalments, brand pays the 12th), calculator showing monthly amount → final value. Enquiry form only (no real payment).

### 9. Store Locator
City search, list of stores with address, timings, phone, map embed placeholder, "Book Appointment" form.

### 10. Try at Home Booking
Choose up to 5 designs, pincode, date/time slot, contact details form.

### 11. About / Our Craft
Brand story, karigar (artisan) craftsmanship section, process timeline (Design → Casting → Handcrafting → Hallmarking → Quality Check).

### 12. Jewellery Guide (Blog)
List + article template. Seed articles: "How to Check BIS Hallmark & HUID", "22K vs 18K Gold – Which to Buy?", "How to Find Your Ring Size at Home", "How to Clean Silver Jewellery", "Bridal Jewellery by Region".

### 13. Cart, Wishlist, Checkout, Account
- Cart with price breakup, coupon field, "Gift wrap" option, estimated delivery
- Checkout UI: address, delivery options, payment methods UI (UPI, cards, net banking, EMI, COD) — **UI only, no real payment integration**; leave clear TODOs for Razorpay
- Account: orders, wishlist, saved addresses, savings scheme status (dummy)

### 14. Policy & Contact Pages
Shipping, Returns, Lifetime Exchange & Buyback, Privacy, Terms, Contact form, FAQ accordion.

## Sample Data
Create at least **40 products** in `products.json` across gold and silver categories with realistic Indian names (e.g., "Lakshmi Temple Necklace", "Meenakari Jhumka", "Kolhapuri Saaj", "Bengali Shakha-Pola Bangle", "Oxidised Silver Payal", "Navratna Ring"), with fields:
`id, slug, name, metal, purity, category, subcategory, occasion[], style, region, gender, grossWeight, netWeight, stoneValue, makingChargePercent, images[], tags[], isBestseller, isNew, tryAtHome, rating, reviewsCount, description`.

`rates.json`: `{ "gold24k": 7800, "gold22k": 7150, "gold18k": 5850, "silver": 95, "updatedAt": "..." }` — every price on the site is calculated from this file.

## UX & Design Details
- Prices in Indian format (₹1,25,000) using `Intl.NumberFormat('en-IN')`
- Smooth hover zoom on product images, subtle fade/slide-in on scroll
- Sticky "Add to Cart" bar on mobile product page
- Skeleton loaders
- Hindi/English language toggle stub in header (English content now, structure ready for Hindi)
- Lighthouse target: 90+ performance, 100 accessibility, 100 SEO
- Lazy load images, use `next/image`

## Deliverables
1. Complete runnable project with `README.md` (setup: `npm install`, `npm run dev`)
2. Folder structure: `app/`, `components/`, `data/`, `lib/` (price calculator, formatters), `public/`
3. Reusable components: Header, MegaMenu, Footer, ProductCard, FilterSidebar, PriceBreakup, GoldRateWidget, SizeGuideModal, TryOnModal, WhatsAppButton, CollectionTile, ReviewCard
4. Clean, commented code, no console errors
5. A short list at the end of what is placeholder (payments, AR try-on, live gold-rate API) and how to connect real services

Build it step by step: set up the project and design system first, then global layout, then Home, Listing, Product Detail, then the remaining pages. Run the app and fix all errors before finishing.
