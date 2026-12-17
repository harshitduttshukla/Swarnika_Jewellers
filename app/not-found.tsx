import Link from 'next/link';
import { HeritageDivider } from '@/components/BrandLogo';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
      <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
        404 • Design Not Found
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink">
        This Ornament Has Left Our Showcase
      </h1>
      <HeritageDivider />
      <p className="text-base text-muted leading-relaxed">
        The design or page you are looking for may have been sold or moved into a seasonal vault.
        Explore our hallmarked gold and 925 silver collections instead.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
        >
          Return Home
        </Link>
        <Link
          href="/jewellery"
          className="px-6 py-3 rounded-full border border-gold text-ink hover:bg-sand text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
        >
          Browse Catalogue
        </Link>
      </div>
    </div>
  );
}
