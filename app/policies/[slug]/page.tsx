import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const POLICY_DOCS: Record<
  string,
  { title: string; subtitle: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  shipping: {
    title: 'Free 100% Insured Shipping Policy',
    subtitle: 'Armoured courier delivery across 18,000+ Indian pin codes.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Zero Shipping Charges & Full Transit Insurance',
        body: 'Every Swarnika order—whether a ₹3,200 925 silver jhumka or a ₹6,00,000 bridal Polki haar—is shipped completely free of delivery charges and 100% insured by Swarnika Jewellers until signed over to you.',
      },
      {
        heading: 'OTP & Government Photo ID Verification',
        body: 'Shipments travel in tamper-evident sealed boxes via Sequel Logistics or BlueDart Precious Cargo. Our courier partner requires an SMS OTP and government photo ID from the recipient before handover.',
      },
      {
        heading: 'Dispatch Timelines',
        body: 'Ready-to-ship pieces dispatch within 24–48 business hours. Made-to-order sizing or custom engraved designs require 7–12 business days for assay hallmarking and quality checks.',
      },
    ],
  },
  returns: {
    title: '15-Day Hassle-Free Return Policy',
    subtitle: 'Shop online with total confidence and doorstep insured pickup.',
    updated: 'December 2026',
    sections: [
      {
        heading: '100% Refund Within 15 Days',
        body: 'If you are not delighted with an online purchase, initiate a return within 15 days of delivery. Pieces must be unworn, unaltered, with original HUID tags, IGI/SGL certificates, and velvet box intact.',
      },
      {
        heading: 'Exceptions',
        body: 'Custom-engraved rings/bangles, 24K bullion coins/bars, and bespoke made-to-order bridal sets are excluded from cash returns, though they remain eligible under our Lifetime Exchange program.',
      },
    ],
  },
  exchange: {
    title: 'Lifetime Exchange Policy',
    subtitle: '100% prevailing metal value whenever you wish to refresh your collection.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Full Value on Gold & Solitaires',
        body: 'Bring any Swarnika hallmarked gold ornament along with its original invoice to any flagship showroom or initiate online pickup. You receive 100% of the prevailing gold rate on the net gold weight, plus 100% of prevailing diamond value.',
      },
      {
        heading: 'Instant Upgrade Flexibility',
        body: 'Exchange value applies immediately toward any new 22K, 18K, or diamond creation across all Swarnika boutiques.',
      },
    ],
  },
  buyback: {
    title: 'Transparent Cash Buyback Policy',
    subtitle: 'Fair, instant liquidity backed by our HUID certification.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Gold Jewellery & 24K Bullion Buyback',
        body: 'Swarnika offers transparent cash buyback via bank NEFT/RTGS on all Swarnika-hallmarked gold jewellery at 100% prevailing gold rate less a nominal 2% processing deduction (with original invoice). 24K CertiCard bullion coins qualify at 99% prevailing 24K rate.',
      },
      {
        heading: 'Settlement Timeline',
        body: 'After Karatmeter & HUID verification at our showroom, funds settle directly to your verified bank account within 3 working days.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Swarnika protects your personal and order information.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Data Collection & Security',
        body: 'We collect only necessary contact, address, and KYC details (where mandated for high-value bullion transactions under Indian tax regulations). Your cart and preferences stored in local browser storage never leave your device unless you submit an enquiry or order.',
      },
      {
        heading: 'No Unsolicited Sharing',
        body: 'Swarnika never sells or rents customer data to third-party marketers. Logistics partners receive only delivery coordinates required for armoured courier handover.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Governing online pricing, hallmarking, and service usage.',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Live Bullion Pricing & GST',
        body: 'Displayed prices reflect our daily Bullion Desk rates plus making charges and statutory 3% GST. Final invoice weights are verified to 0.01 grams prior to dispatch.',
      },
      {
        heading: 'Jurisdiction',
        body: 'All transactions and showroom services across India are subject to Mumbai jurisdiction and applicable Bureau of Indian Standards guidelines.',
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(POLICY_DOCS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = POLICY_DOCS[slug];
  if (!doc) return { title: 'Policy Not Found' };
  return { title: doc.title, description: doc.subtitle };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = POLICY_DOCS[slug];
  if (!doc) notFound();

  return (
    <div className="bg-cream max-w-4xl mx-auto px-4 sm:px-6 py-12 pb-20 space-y-8">
      <div className="border-b border-gold/40 pb-6 space-y-2">
        <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium">
          Swarnika Assurances • Updated {doc.updated}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-ink">
          {doc.title}
        </h1>
        <p className="text-base text-muted">{doc.subtitle}</p>
      </div>

      <div className="space-y-6">
        {doc.sections.map((s) => (
          <section key={s.heading} className="rounded-2xl bg-sand border border-gold/40 p-6 space-y-2">
            <h2 className="font-serif text-2xl font-medium text-maroon">{s.heading}</h2>
            <p className="text-base text-muted leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-2 text-[13px]">
        {Object.entries(POLICY_DOCS).map(([key, item]) => (
          <Link
            key={key}
            href={`/policies/${key}`}
            className={`px-4 py-1.5 rounded-full border uppercase tracking-[0.12em] font-medium ${
              key === slug
                ? 'bg-maroon text-cream border-maroon'
                : 'bg-sand border-gold text-ink hover:bg-cream'
            }`}
          >
            {item.title.replace(' Policy', '')}
          </Link>
        ))}
      </div>
    </div>
  );
}
