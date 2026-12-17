'use client';

import { useState } from 'react';
import { MessageCircle, X, ExternalLink } from 'lucide-react';

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const quickTopics = [
    'Enquire about Bridal Video Consultation',
    'Verify HUID & Today’s 22K Gold Rate',
    'Book Free Try-at-Home Appointment',
    'Custom Bangle / Ring Sizing Help',
  ];

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40">
      {open && (
        <div className="mb-3 w-72 sm:w-80 rounded-2xl bg-cream border border-gold shadow-2xl overflow-hidden">
          <div className="bg-maroon text-cream px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-serif text-lg font-medium leading-tight">
                Swarnika Jewellery Expert
              </p>
              <p className="text-[13px] text-gold-light">Typically replies in 2 mins</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-cream/85 hover:text-cream"
              aria-label="Close WhatsApp assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-2.5">
            <p className="text-[13px] text-muted">
              Namaste! How may our certified gemmologist assist you today?
            </p>
            {quickTopics.map((topic) => (
              <a
                key={topic}
                href={`https://wa.me/919820144550?text=${encodeURIComponent(`Namaste Swarnika! ${topic}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 text-[13px] text-ink bg-sand hover:bg-gold/20 border border-gold/40 rounded-lg px-3 py-2 transition-colors"
              >
                <span>{topic}</span>
                <ExternalLink className="w-3.5 h-3.5 text-maroon shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald hover:bg-maroon text-cream shadow-lg border border-gold/40 transition-all hover:scale-[1.02]"
        aria-label="Chat with Expert on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-[13px] uppercase tracking-[0.12em] font-medium hidden sm:inline">
          Chat with Expert
        </span>
      </button>
    </div>
  );
}
