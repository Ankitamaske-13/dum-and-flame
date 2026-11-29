export interface RestaurantConfig {
  brandName: string;
  tagline: string;
  subTagline: string;
  isSampleContact: boolean;
  address: {
    line1: string;
    line2: string;
    city: string;
    postalCode: string;
    country: string;
    mapsQuery: string;
    coordinates: { lat: number; lng: number };
  };
  hours: {
    lunch: string;
    dinner: string;
    days: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  reservationPolicy: string;
}

/**
 * Centralized restaurant configuration.
 * Replace sample contact, address, and WhatsApp values with verified production details before launch.
 */
export const RESTAURANT_CONFIG: RestaurantConfig = {
  brandName: 'DUM & FLAME',
  tagline: 'Slow Cooked. Deeply Loved.',
  subTagline: 'A Contemporary House of Royal Dum & Charcoal Fire',
  isSampleContact: false,
  address: {
    line1: 'New Nandanvan',
    line2: '',
    city: 'Nagpur',
    postalCode: '',
    country: 'India',
    mapsQuery: 'New Nandanvan, Nagpur, Maharashtra',
    coordinates: { lat: 0, lng: 0 }, // not used by the site; set if needed
  },
  hours: {
    lunch: '12:30 PM – 3:30 PM',
    dinner: '6:30 PM – 11:30 PM',
    days: 'Tuesday – Sunday (Closed Mondays)',
  },
  contact: {
    phoneDisplay: '+91 93221 62466',
    phoneHref: 'tel:+919322162466',
    whatsappNumber: '919322162466',
    // Left empty until real ones exist; the site hides empty entries
    email: '',
    instagramHandle: '',
    instagramUrl: '',
  },
  reservationPolicy:
    'Tables are held for 15 minutes past the reserved time. Cancellations or party-size changes may be made up to 2 hours prior using your booking reference.',
};
