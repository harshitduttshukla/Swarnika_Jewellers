'use client';

import { useState } from 'react';
import { Phone, Mail, MessageCircle, ChevronDown, CheckCircle2, Briefcase } from 'lucide-react';
import { allFaqs } from '@/lib/catalog';

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Custom Design / Bridal Enquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="bg-cream pb-20 space-y-16">
      <section className="bg-maroon text-cream py-14 px-4 sm:px-6 border-b border-gold/40">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <p className="text-[13px] uppercase tracking-[0.12em] text-gold-light font-medium">
            Swarnika Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.1] text-cream">
            Contact Us &amp; Frequently Asked Questions
          </h1>
          <p className="text-base text-cream/90 max-w-xl mx-auto">
            Have a question about HUID verification, sizing, insured delivery, or custom bridal
            craftsmanship? Our specialists respond promptly every day.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-sand border border-gold/45 p-6 space-y-4">
            <h2 className="font-serif text-3xl font-medium text-ink">
              Send a Concierge Note
            </h2>

            {sent ? (
              <div className="p-4 rounded-xl bg-cream border border-emerald text-ink text-sm space-y-1">
                <p className="font-medium flex items-center gap-1.5 text-emerald">
                  <CheckCircle2 className="w-4 h-4" />
                  Message Received!
                </p>
                <p className="text-muted">
                  Thank you, {name}. Our jewellery concierge will reply to {email || 'your contact'} within 4 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-label="Enquiry topic"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink focus:border-maroon focus:outline-none"
                >
                  <option>Custom Design / Bridal Enquiry</option>
                  <option>Order &amp; Delivery Assistance</option>
                  <option>11 + 1 Gold Savings Scheme</option>
                  <option>Corporate Gifting (Gold &amp; Silver Coins)</option>
                </select>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-gold text-sm text-ink placeholder:text-muted focus:border-maroon focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="rounded-2xl bg-sand border border-gold/40 p-6 space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-maroon" />
              <span>Toll-Free Concierge: <strong className="font-medium">1800-120-7927</strong> (10 AM – 8:30 PM IST)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-maroon" />
              <span>Email: <strong className="font-medium">care@swarnikajewellers.in</strong></span>
            </p>
            <p className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-emerald" />
              <span>WhatsApp Jewellery Desk: <strong className="font-medium">+91 98201 44550</strong></span>
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-3xl font-medium text-ink">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {allFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-sand border border-gold/40 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium block">
                        {faq.category}
                      </span>
                      <span className="font-medium text-base text-ink">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-maroon shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-muted leading-relaxed border-t border-gold/25 pt-3 bg-cream">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Careers Anchor Section */}
      <section id="careers" className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="rounded-2xl bg-sand border border-gold/45 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[13px] uppercase tracking-[0.12em] text-maroon font-medium flex items-center gap-1.5">
              <Briefcase className="w-4 h-4" />
              <span>Careers at Swarnika</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              Join Our Design Studios, Gemmology Labs &amp; Flagships
            </h2>
            <p className="text-sm text-muted">
              Hiring GIA/IGI Gemmologists, Bridal Stylists, CAD Jewellery Designers, and Karigar Guild Leads.
            </p>
          </div>
          <a
            href="mailto:careers@swarnikajewellers.in"
            className="px-6 py-3 rounded-full bg-gold hover:bg-[#9A7733] text-ink text-[13px] uppercase tracking-[0.12em] font-medium shrink-0 text-center transition-colors"
          >
            Email Portfolio / CV
          </a>
        </div>
      </section>
    </div>
  );
}
