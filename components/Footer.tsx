'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { ShieldCheck, Award, CreditCard, Lock, Check, MessageCircle } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-maroon-dark text-cream border-t border-gold/40">
      {/* Trust Pillars Strip */}
      <div className="border-b border-gold/25 bg-maroon/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 text-[13px]">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-gold shrink-0" />
            <div>
              <p className="font-medium text-cream">100% BIS Hallmarked</p>
              <p className="text-cream/85">Unique 6-digit HUID verification</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-gold shrink-0" />
            <div>
              <p className="font-medium text-cream">Certified Natural Diamonds</p>
              <p className="text-cream/85">IGI &amp; SGL grading reports</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard className="w-6 h-6 text-gold shrink-0" />
            <div>
              <p className="font-medium text-cream">Flexible Indian Payments</p>
              <p className="text-cream/85">UPI, Cards, Net Banking &amp; Easy EMI</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-gold shrink-0" />
            <div>
              <p className="font-medium text-cream">100% Insured Delivery</p>
              <p className="text-cream/85">Armoured OTP courier pan-India</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand + Newsletter */}
        <div className="lg:col-span-4 space-y-5">
          <BrandLogo variant="light" />
          <p className="text-sm text-cream/85 leading-relaxed">
            Crafted in Gold. Cherished for Generations. Handcrafted 22K, 18K &amp; 14K hallmarked
            gold and 925 sterling silver celebrating India&apos;s finest regional karigari.
          </p>

          <div>
            <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium mb-2">
              Join the Swarnika Circle
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-[13px] text-gold-light bg-maroon border border-gold/40 rounded-lg px-3.5 py-2.5">
                <Check className="w-4 h-4 shrink-0" />
                <span>Thank you! Receive rate alerts &amp; festive previews soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Newsletter email"
                  className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-maroon border border-gold/50 text-[13px] text-cream placeholder:text-cream/70 focus:border-gold-light focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Column 1: Heritage & Services */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            Swarnika House
          </h3>
          <ul className="space-y-2 text-sm text-cream/85">
            <li><Link href="/about" className="hover:text-gold-light transition-colors">About Swarnika</Link></li>
            <li><Link href="/about#craft" className="hover:text-gold-light transition-colors">Our Craft &amp; Karigars</Link></li>
            <li><Link href="/stores" className="hover:text-gold-light transition-colors">Store Locator</Link></li>
            <li><Link href="/gold-rate" className="hover:text-gold-light transition-colors">Today&apos;s Gold &amp; Silver Rate</Link></li>
            <li><Link href="/savings-scheme" className="hover:text-gold-light transition-colors">11+1 Digital Gold Savings</Link></li>
            <li><Link href="/guide" className="hover:text-gold-light transition-colors">Jewellery Guide &amp; Blog</Link></li>
            <li><Link href="/contact#careers" className="hover:text-gold-light transition-colors">Careers</Link></li>
            <li><Link href="/contact" className="hover:text-gold-light transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 2: Policies */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            Buyer Assurances
          </h3>
          <ul className="space-y-2 text-sm text-cream/85">
            <li><Link href="/policies/shipping" className="hover:text-gold-light transition-colors">Insured Shipping Policy</Link></li>
            <li><Link href="/policies/returns" className="hover:text-gold-light transition-colors">15-Day Returns Policy</Link></li>
            <li><Link href="/policies/exchange" className="hover:text-gold-light transition-colors">Lifetime Exchange</Link></li>
            <li><Link href="/policies/buyback" className="hover:text-gold-light transition-colors">Transparent Buyback</Link></li>
            <li><Link href="/policies/privacy" className="hover:text-gold-light transition-colors">Privacy Policy</Link></li>
            <li><Link href="/policies/terms" className="hover:text-gold-light transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Column 3: Concierge & Social */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            Concierge
          </h3>
          <div className="text-sm text-cream/85 space-y-1.5">
            <p>Toll-Free: 1800-120-7927</p>
            <p className="text-[13px] text-cream/75">Mon–Sun • 10 AM – 8:30 PM IST</p>
            <p className="text-[13px] text-cream/85 pt-1">care@swarnikajewellers.in</p>
          </div>

          <a
            href="https://wa.me/919820144550?text=Namaste%20Swarnika%20Jewellers%2C%20I%20would%20like%20assistance%20with%20a%20design."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald hover:bg-maroon text-cream text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Expert</span>
          </a>

          <div className="flex items-center gap-3 pt-1 text-[13px] text-gold-light">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
            <span>•</span>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:underline">YouTube</a>
            <span>•</span>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Pinterest</a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gold/25 py-5 px-4 sm:px-6 text-center text-[13px] text-cream/80">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Swarnika Jewellers Pvt. Ltd. All rights reserved.</p>
          <p>
            Accepted Payments: UPI • RuPay • Visa • Mastercard • Net Banking • No-Cost EMI
          </p>
        </div>
      </div>
    </footer>
  );
}
