import React, { useState } from 'react';
import { ArrowUp, Flame, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../config/navigation.config';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

interface CinematicFooterProps {
  onNavigate: (href: string) => void;
}

export const CinematicFooter: React.FC<CinematicFooterProps> = ({ onNavigate }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="relative bg-[#080808] pt-24 pb-12 px-5 sm:px-8 overflow-hidden border-t border-[#D4A64A]/20">
      <img
        src="/assets/images/spices-table.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/75 to-[#080808]" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16">
        {/* Oversized Closing Statement */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight text-[#F5E8D0]">
            GOOD FOOD.
            <br />
            <span className="text-[#D4A64A]">GOOD COMPANY.</span>
            <br />
            GOOD LIFE.
          </h2>

          <button
            type="button"
            onClick={() => onNavigate('#hero')}
            className="self-start lg:self-end inline-flex items-center gap-3 border border-[#D4A64A]/50 bg-[#151310]/80 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#D4A64A]/20 pt-10 text-sm text-[#C2BAAC]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F5E8D0]">
              <Flame className="h-4 w-4 text-[#F39432]" />
              <span className="font-display tracking-[0.18em]">
                {RESTAURANT_CONFIG.brandName}
              </span>
            </div>
            <p className="font-italicSerif italic text-lg text-[#D4A64A]">
              {RESTAURANT_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A64A] mb-3">
              Navigation
            </h3>
            <ul className="space-y-2">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="hover:text-[#F5E8D0] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A64A] mb-3">
              Hours
            </h3>
            <p>{RESTAURANT_CONFIG.hours.days}</p>
            <p className="mt-1">Lunch: {RESTAURANT_CONFIG.hours.lunch}</p>
            <p>Dinner: {RESTAURANT_CONFIG.hours.dinner}</p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A64A] mb-3">
              Contact
            </h3>
            <p>
              <a href={RESTAURANT_CONFIG.contact.phoneHref} className="hover:text-[#F5E8D0]">
                {RESTAURANT_CONFIG.contact.phoneDisplay}
              </a>
            </p>
            <p className="mt-1">
              {RESTAURANT_CONFIG.address.line1}, {RESTAURANT_CONFIG.address.city}
            </p>
            {RESTAURANT_CONFIG.contact.email && (
              <p className="mt-1">{RESTAURANT_CONFIG.contact.email}</p>
            )}
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="mt-3 text-xs uppercase tracking-[0.18em] text-[#D4A64A] underline underline-offset-4"
            >
              Privacy Policy
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D4A64A]/15 pt-6 text-xs text-[#C2BAAC]">
          <span>© {new Date().getFullYear()} {RESTAURANT_CONFIG.brandName}. All rights reserved.</span>
          <span className="font-italicSerif italic text-base text-[#D4A64A]">
            {RESTAURANT_CONFIG.tagline}
          </span>
          <span className="uppercase tracking-[0.18em]">
            Product by <span className="text-[#D4A64A]">Frontsight Technology</span>
          </span>
        </div>
      </div>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="max-w-lg w-full border border-[#D4A64A]/35 bg-[#151310] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-[#F5E8D0]">Privacy Policy</h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="text-[#C2BAAC] hover:text-[#F5E8D0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-[#C2BAAC] leading-relaxed">
              Reservation details submitted on this website (name, phone number, email address, and dining preferences) are used solely to coordinate your table booking at DUM &amp; FLAME and are never sold to third parties.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
