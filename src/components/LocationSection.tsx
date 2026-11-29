import React, { useEffect, useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, Instagram, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

// Keep in step with RESTAURANT_CONFIG.hours (minutes after midnight, India time)
const SERVICE_WINDOWS = [
  [12 * 60 + 30, 15 * 60 + 30],
  [18 * 60 + 30, 23 * 60 + 30],
];

const isOpenNow = () => {
  // India has no daylight saving, so a fixed +5:30 shift is exact
  const ist = new Date(Date.now() + 330 * 60_000);
  const minutes = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  const closedMonday = ist.getUTCDay() === 1;
  return !closedMonday && SERVICE_WINDOWS.some(([from, to]) => minutes >= from && minutes < to);
};

export const LocationSection: React.FC = () => {
  const [open, setOpen] = useState(isOpenNow);
  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(timer);
  }, []);
  const { address, hours, contact, isSampleContact } = RESTAURANT_CONFIG;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address.mapsQuery
  )}`;

  return (
    <section className="relative bg-[#080808] py-24 px-5 sm:px-8 border-t border-[#D4A64A]/15">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
              10 / VISIT US
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#F5E8D0]">
              Find the{' '}
              <span className="font-italicSerif italic font-normal text-[#D4A64A]">
                hearth.
              </span>
            </h2>
            {isSampleContact && (
              <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[#F39432]">
                Configurable sample contact details — update in restaurant.config.ts before launch
              </p>
            )}
          </div>

          <div className="space-y-4 text-sm text-[#C2BAAC] border-t border-[#D4A64A]/15 pt-6">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#D4A64A] shrink-0 mt-1" />
              <div>
                <p className="text-[#F5E8D0]">{address.line1}</p>
                <p>
                  {[address.line2, `${address.city} ${address.postalCode}`.trim(), address.country]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-[#D4A64A] shrink-0 mt-1" />
              <div>
                <p
                  className={`mb-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] ${
                    open ? 'text-emerald-400' : 'text-[#F39432]'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-current" />
                  {open ? 'Open now' : 'Closed now'}
                </p>
                <p className="text-[#F5E8D0]">{hours.days}</p>
                <p>Lunch: {hours.lunch} · Dinner: {hours.dinner}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#D4A64A] shrink-0" />
              <a href={contact.phoneHref} className="hover:text-[#D4A64A] transition-colors">
                {contact.phoneDisplay}
              </a>
            </div>

            {contact.email && (
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#D4A64A] shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-[#D4A64A] transition-colors">
                  {contact.email}
                </a>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#D4A64A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#080808] hover:bg-[#F39432] transition-colors"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
            {contact.instagramUrl && (
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D4A64A]/40 px-4 py-3 text-xs uppercase tracking-[0.18em] text-[#F5E8D0] hover:border-[#D4A64A]"
              >
                <Instagram className="h-4 w-4 text-[#D4A64A]" />
                {contact.instagramHandle}
              </a>
            )}
            <a
              href={`https://wa.me/${contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#D4A64A]/40 px-4 py-3 text-xs uppercase tracking-[0.18em] text-[#F5E8D0] hover:border-[#D4A64A]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4A64A]" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Dark-Styled Map Container */}
        <div className="lg:col-span-7 h-80 sm:h-96 border border-[#D4A64A]/25 bg-[#151310] overflow-hidden relative">
          <iframe
            title="DUM & FLAME Location Map"
            loading="lazy"
            className="h-full w-full grayscale invert contrast-125 opacity-80"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              address.mapsQuery
            )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          />
          <div className="pointer-events-none absolute inset-0 border border-[#D4A64A]/20" />
        </div>
      </div>
    </section>
  );
};
