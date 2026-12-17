import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { HeritageDivider } from '@/components/BrandLogo';

export const metadata: Metadata = {
  title: 'About Swarnika & Our Karigar Craft',
  description:
    'Discover the heritage of Swarnika Jewellers—named after golden Sanskrit craftsmanship—and our 5-stage process from sketch to BIS HUID hallmarking.',
};

const PROCESS_TIMELINE = [
  {
    step: '01',
    title: 'Design & Heritage Sketching',
    desc: 'Our studio researchers draw inspiration from temple reliefs, Patola textiles, and royal Rajput architecture before drafting balanced ergonomic proportions.',
  },
  {
    step: '02',
    title: 'Precision Alloying & Wax Casting',
    desc: '24K bullion is refined and alloyed strictly to 91.6% (22K) or 75% (18K) specs, then cast into crisp foundational forms.',
  },
  {
    step: '03',
    title: 'Master Karigar Handcrafting',
    desc: 'Third-generation artisans in Jaipur, Kolkata, Coimbatore, and Kolhapur hand-engrave nakshi details, apply reverse meenakari, and foil-set Polki stones.',
  },
  {
    step: '04',
    title: 'BIS Assay & Laser HUID Hallmarking',
    desc: 'Every finished piece undergoes XRF spectroscopy and independent BIS Assaying Centre testing to receive its unique 6-character HUID code.',
  },
  {
    step: '05',
    title: '28-Point Quality & Comfort Check',
    desc: 'Clasp security, hinge smoothness, snag-free undersides, and exact weight verification down to 0.01 grams before insured dispatch.',
  },
];

export default function AboutCraftPage() {
  return (
    <div className="bg-cream">
      <section className="bg-maroon text-cream py-16 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            स्वर्णिका • NAMED AFTER GOLD IN SANSKRIT
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
            Crafted in Gold. Cherished for Generations.
          </h1>
          <p className="text-base text-cream/90 leading-relaxed">
            Swarnika Jewellers bridges India&apos;s timeless regional ateliers with radical modern
            transparency—uniting sacred 22K nakshi, uncut Polki, and 925 silver heritage under one
            trusted hallmark.
          </p>
        </div>
      </section>

      {/* Karigar Craftsmanship Spotlight (CREAM) */}
      <section id="craft" className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border border-gold shadow-luxury">
            <Image
              src="/images/craft-karigar.jpg"
              alt="Macro detail of hand-sculpted 22K gold Lakshmi Nakshi craftsmanship"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              Our Craft &amp; Artisans
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              Preserving Four Distinct Karigar Lineages
            </h2>
            <p className="text-base text-muted leading-relaxed">
              True Indian jewellery cannot be stamped solely by machines. Each Swarnika heirloom passes
              through specialized regional guilds: Coimbatore for deep temple Nakshi embossing, Jaipur
              for Bikaneri Kundan &amp; Meenakari, Kolkata for Sabeki gold lace filigree, and Kolhapur
              for traditional Saaj granulation.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Every artisan studio partnering with Swarnika follows fair karigar remuneration,
              ventilated workshop standards, and full traceability from bullion bar to bridal box.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/jewellery"
                className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
              >
                Explore Our Creations
              </Link>
              <Link
                href="/stores"
                className="px-6 py-3 rounded-full border border-gold text-ink text-[13px] uppercase tracking-[0.12em] font-medium hover:bg-sand transition-colors"
              >
                Visit an Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Process Timeline (SAND) */}
      <section className="bg-sand py-16 sm:py-20 border-t border-gold/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
              From Sketch to Jewel Box
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Our 5-Stage Craftsmanship Timeline
            </h2>
            <HeritageDivider />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_TIMELINE.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative rounded-2xl bg-cream border border-gold/40 p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif text-3xl font-medium text-maroon">{stage.step}</span>
                    {idx < PROCESS_TIMELINE.length - 1 && (
                      <span className="hidden md:inline text-gold font-medium">→</span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-ink leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
