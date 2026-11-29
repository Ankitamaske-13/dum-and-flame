import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, MessageCircle, XCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

// Local calendar date; toISOString() alone gives the UTC date, which is yesterday
// in India until 5:30 AM
const todayISO = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().split('T')[0];
};

const reservationSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(8, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  date: z.string().refine((val) => val >= todayISO(), 'Past dates cannot be selected'),
  timeSlot: z.string().min(1, 'Please select an available time slot'),
  guests: z.coerce.number().min(1, 'Minimum 1 guest').max(12, 'For parties over 12, please contact us directly'),
  occasion: z.string().optional(),
  specialRequests: z.string().max(400).optional(),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

interface SlotAvailability {
  time: string;
  remainingSeats: number;
  available: boolean;
}

interface ConfirmedBooking {
  reference: string;
  fullName: string;
  date: string;
  timeSlot: string;
  guests: number;
}

const BOOKING_FAILED =
  'Your table is not booked: we could not reach our booking system. Please call or WhatsApp us.';

const DEFAULT_SLOTS: SlotAvailability[] = [
  { time: '12:30 PM', remainingSeats: 18, available: true },
  { time: '1:30 PM', remainingSeats: 14, available: true },
  { time: '7:00 PM', remainingSeats: 16, available: true },
  { time: '8:00 PM', remainingSeats: 10, available: true },
  { time: '9:00 PM', remainingSeats: 12, available: true },
  { time: '10:00 PM', remainingSeats: 18, available: true },
];

export const ReservationSection: React.FC = () => {
  const [slots, setSlots] = useState<SlotAvailability[]>(DEFAULT_SLOTS);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [apiConnected, setApiConnected] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [cancelStatus, setCancelStatus] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      date: todayISO(),
      guests: 2,
      timeSlot: '8:00 PM',
      occasion: 'None',
    },
  });

  const watchedDate = watch('date');
  const watchedGuests = watch('guests');

  useEffect(() => {
    let active = true;
    const fetchAvailability = async () => {
      if (!watchedDate) return;
      setLoadingSlots(true);
      setServerError(null);
      try {
        const res = await fetch(`/api/availability?date=${encodeURIComponent(watchedDate)}`);
        if (!res.ok) throw new Error('Availability service unavailable');
        const data = await res.json();
        if (active && Array.isArray(data.slots)) {
          setSlots(data.slots);
          setApiConnected(true);
        }
      } catch {
        if (active) {
          setSlots(DEFAULT_SLOTS);
          setApiConnected(false);
        }
      } finally {
        if (active) setLoadingSlots(false);
      }
    };
    fetchAvailability();
    return () => {
      active = false;
    };
  }, [watchedDate]);

  const onSubmit = async (values: ReservationFormValues) => {
    setServerError(null);
    setCancelStatus(null);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      // A proxy or hosting error page is not JSON, so tolerate that
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.reservation) {
        setServerError(data?.error || BOOKING_FAILED);
        return;
      }
      setConfirmed({
        reference: data.reservation.reference,
        fullName: data.reservation.fullName,
        date: data.reservation.date,
        timeSlot: data.reservation.timeSlot,
        guests: data.reservation.guests,
      });
    } catch {
      // Never show a confirmation unless the server saved the booking
      setServerError(BOOKING_FAILED);
    }
  };

  const handleCancelBooking = async () => {
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(confirmed.reference)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Cancellation failed');
      setCancelStatus(`Reservation ${confirmed.reference} has been cancelled.`);
      setConfirmed(null);
    } catch {
      setServerError('Unable to cancel online right now. Please call the restaurant.');
    }
  };

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello DUM & FLAME, I would like to request a table for ${watchedGuests || 2} guests on ${watchedDate || todayISO()}.`
  )}`;

  return (
    <section
      id="reservation"
      className="relative bg-[#151310] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#D4A64A]/15"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Left Warm Dining Image */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
              09 / RESERVATIONS
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#F5E8D0]">
              Your table{' '}
              <span className="font-italicSerif italic font-normal text-[#D4A64A]">
                is waiting.
              </span>
            </h2>
            <p className="mt-4 text-sm text-[#C2BAAC] leading-relaxed">
              {RESTAURANT_CONFIG.reservationPolicy}
            </p>
          </div>

          <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden border border-[#D4A64A]/25">
            <img
              src="/assets/images/restaurant-interior.jpg"
              alt="Prepared dining table at DUM & FLAME"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent" />
          </div>
        </div>

        {/* Right Reservation Form */}
        <div className="lg:col-span-7 border border-[#D4A64A]/25 bg-[#080808]/90 p-6 sm:p-10">
          {cancelStatus && (
            <div className="mb-6 flex items-center gap-2 border border-[#D4A64A]/40 bg-[#151310] p-4 text-sm text-[#D4A64A]">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>{cancelStatus}</span>
            </div>
          )}

          {confirmed ? (
            <div className="space-y-6 py-6">
              <div className="flex items-center gap-3 text-[#D4A64A]">
                <CheckCircle2 className="h-7 w-7" />
                <h3 className="font-display text-3xl text-[#F5E8D0]">
                  Table Reserved
                </h3>
              </div>

              <div className="border border-[#D4A64A]/25 bg-[#151310] p-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#C2BAAC]">Booking Reference</span>
                  <span className="font-mono font-semibold text-[#D4A64A]">
                    {confirmed.reference}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C2BAAC]">Guest Name</span>
                  <span className="text-[#F5E8D0]">{confirmed.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C2BAAC]">Date &amp; Time</span>
                  <span className="text-[#F5E8D0]">
                    {confirmed.date} at {confirmed.timeSlot}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C2BAAC]">Party Size</span>
                  <span className="text-[#F5E8D0]">{confirmed.guests} Guests</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="bg-[#D4A64A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#080808]"
                >
                  Make Another Booking
                </button>
                <button
                  type="button"
                  onClick={handleCancelBooking}
                  className="border border-[#8D3024] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5E8D0] hover:bg-[#8D3024]/30"
                >
                  Cancel This Reservation
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-name" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    {...register('fullName')}
                    placeholder="e.g. Aarav Mehta"
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] placeholder:text-[#C2BAAC]/50 focus:border-[#D4A64A] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#F39432]">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-phone" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] placeholder:text-[#C2BAAC]/50 focus:border-[#D4A64A] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#F39432]">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="res-email" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    {...register('email')}
                    placeholder="guest@example.com"
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] placeholder:text-[#C2BAAC]/50 focus:border-[#D4A64A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#F39432]">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-date" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={todayISO()}
                    {...register('date')}
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] focus:border-[#D4A64A] focus:outline-none"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-[#F39432]">{errors.date.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-guests" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Guests *
                  </label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    max={12}
                    {...register('guests')}
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] focus:border-[#D4A64A] focus:outline-none"
                  />
                  {errors.guests && (
                    <p className="mt-1 text-xs text-[#F39432]">{errors.guests.message}</p>
                  )}
                </div>
              </div>

              {/* Time Slot Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#C2BAAC]">
                    Available Time Slots *
                  </span>
                  {loadingSlots && (
                    <span className="text-[11px] text-[#D4A64A] inline-flex items-center gap-1">
                      <Loader2 className="h-3 w-3 animate-spin" /> Checking availability
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {slots.map((slot) => {
                    const selected = watch('timeSlot') === slot.time;
                    const disabled = !slot.available || slot.remainingSeats < (watchedGuests || 1);
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={disabled}
                        onClick={() => setValue('timeSlot', slot.time, { shouldValidate: true })}
                        className={`py-2.5 px-2 text-xs border transition-colors ${
                          disabled
                            ? 'border-[#F5E8D0]/10 text-[#C2BAAC]/40 cursor-not-allowed line-through'
                            : selected
                            ? 'border-[#D4A64A] bg-[#D4A64A] text-[#080808] font-semibold'
                            : 'border-[#D4A64A]/25 bg-[#151310] text-[#F5E8D0] hover:border-[#D4A64A]'
                        }`}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
                {errors.timeSlot && (
                  <p className="mt-1 text-xs text-[#F39432]">{errors.timeSlot.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-occasion" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Special Occasion
                  </label>
                  <select
                    id="res-occasion"
                    {...register('occasion')}
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] focus:border-[#D4A64A] focus:outline-none"
                  >
                    <option value="None">None</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Business Dinner">Business Dinner</option>
                    <option value="Family Celebration">Family Celebration</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="res-requests" className="block text-xs uppercase tracking-[0.18em] text-[#C2BAAC] mb-2">
                    Special Requests / Allergies
                  </label>
                  <input
                    id="res-requests"
                    type="text"
                    {...register('specialRequests')}
                    placeholder="Window table, dietary notes..."
                    className="w-full border border-[#D4A64A]/25 bg-[#151310] px-4 py-3 text-sm text-[#F5E8D0] placeholder:text-[#C2BAAC]/50 focus:border-[#D4A64A] focus:outline-none"
                  />
                </div>
              </div>

              {serverError && (
                <div role="alert" className="border border-[#8D3024] bg-[#8D3024]/20 p-3 text-xs text-[#F5E8D0]">
                  <p>{serverError}</p>
                  <div className="mt-2 flex flex-wrap gap-5 font-semibold text-[#D4A64A] underline underline-offset-4">
                    <a href={RESTAURANT_CONFIG.contact.phoneHref}>
                      Call {RESTAURANT_CONFIG.contact.phoneDisplay}
                    </a>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      WhatsApp us
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#D4A64A] py-4 px-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#080808] hover:bg-[#F39432] disabled:opacity-60 transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Processing...
                    </>
                  ) : apiConnected ? (
                    'Reserve My Table'
                  ) : (
                    'Request a Reservation'
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#D4A64A]/45 px-5 py-4 text-xs uppercase tracking-[0.18em] text-[#F5E8D0] hover:border-[#D4A64A] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4A64A]" />
                  WhatsApp Concierge
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
