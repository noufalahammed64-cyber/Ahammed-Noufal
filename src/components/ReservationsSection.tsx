import {Calendar, CheckCircle2, Clock, Users} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {useRestaurant} from '../context/RestaurantContext';
import {BLUEPRINT_LIMITS} from '../lib/firebase';

const TIME_SLOTS = [
  '12:30 PM',
  '01:30 PM',
  '02:30 PM',
  '06:30 PM',
  '07:30 PM',
  '08:30 PM',
  '09:30 PM',
  '10:30 PM',
];

export function ReservationsSection() {
  const {createReservation} = useRestaurant();

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState('07:30 PM');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    referenceCode: string;
    customerName: string;
    date: string;
    timeSlot: string;
    guests: number;
  } | null>(null);

  const validateForm = (): string | null => {
    if (customerName.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!BLUEPRINT_LIMITS.phoneRegex.test(phone.trim())) {
      return 'Please enter a valid contact phone number (digits, spaces, +, -).';
    }
    if (!BLUEPRINT_LIMITS.dateRegex.test(date) || date < todayIso) {
      return 'Please choose today or an upcoming reservation date.';
    }
    if (guests < 1 || guests > 30) {
      return 'Party size must be between 1 and 30 guests.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const referenceCode = await createReservation({
        customerName: customerName.trim(),
        phone: phone.trim(),
        date,
        timeSlot,
        guests,
        specialRequests: specialRequests.trim(),
      });

      setConfirmedBooking({
        referenceCode,
        customerName: customerName.trim(),
        date,
        timeSlot,
        guests,
      });

      setCustomerName('');
      setPhone('');
      setSpecialRequests('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'We could not complete your reservation at this moment. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reservations"
      className="bg-[#10251F] py-20 lg:py-28 text-[#F5F0E6] arabian-lattice-dark"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Reservation Intro */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
              <span>Table Reservations</span>
              <span aria-hidden="true">·</span>
              <span lang="ar" dir="rtl" className="font-arabic text-base">
                احجز طاولتك
              </span>
            </div>

            <h2 className="font-display mt-4 text-4xl font-medium leading-tight text-[#F5F0E6] sm:text-5xl">
              Reserve Your Evening at LAYALI.
            </h2>

            <div className="mt-6 h-px w-20 bg-[#C6A46B]" />

            <p className="mt-6 text-base leading-relaxed text-[#D8C8A9]">
              Whether planning an intimate dinner, a celebratory family feast, or private majlis
              hospitality, reserve your preferred seating in advance. Confirmation is recorded
              immediately upon submission.
            </p>

            <dl className="mt-8 space-y-4 border-t border-[#C6A46B]/20 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#F5F0E6]">Family &amp; Majlis Tables</dt>
                  <dd className="text-[#D8C8A9]/80">
                    Accommodating parties from 1 up to 30 guests with advance seating requests.
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#F5F0E6]">Lunch &amp; Evening Seatings</dt>
                  <dd className="text-[#D8C8A9]/80">
                    Seamless reservations recorded directly to our host desk.
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46B]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#F5F0E6]">Dietary &amp; Occasion Notes</dt>
                  <dd className="text-[#D8C8A9]/80">
                    Share allergies, high-chair needs, or celebratory arrangements in your request.
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Reservation Form / Confirmation Panel */}
          <div className="lg:col-span-7">
            <div className="border border-[#C6A46B]/35 bg-[#151614]/90 p-6 sm:p-10">
              {confirmedBooking ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-11 w-11 text-[#C6A46B]"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
                    Reservation Received
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-medium text-[#F5F0E6] sm:text-4xl">
                    We Look Forward to Welcoming You
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm text-[#D8C8A9]">
                    Your table request has been saved to our host desk. Keep your reference code
                    for seamless arrival.
                  </p>

                  <div className="mx-auto mt-8 max-w-md border border-[#C6A46B]/30 bg-[#10251F]/60 p-6 text-left">
                    <div className="flex items-center justify-between border-b border-[#C6A46B]/20 pb-3">
                      <span className="text-xs uppercase tracking-[0.18em] text-[#D8C8A9]/75">
                        Reference
                      </span>
                      <span className="font-mono text-sm font-semibold tracking-wider text-[#C6A46B] tabular-nums">
                        {confirmedBooking.referenceCode}
                      </span>
                    </div>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-[#D8C8A9]/75">Guest</dt>
                        <dd className="font-medium text-[#F5F0E6]">
                          {confirmedBooking.customerName}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#D8C8A9]/75">Date</dt>
                        <dd className="font-medium text-[#F5F0E6] tabular-nums">
                          {confirmedBooking.date}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#D8C8A9]/75">Time</dt>
                        <dd className="font-medium text-[#F5F0E6] tabular-nums">
                          {confirmedBooking.timeSlot}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#D8C8A9]/75">Party Size</dt>
                        <dd className="font-medium text-[#F5F0E6] tabular-nums">
                          {confirmedBooking.guests}{' '}
                          {confirmedBooking.guests === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="mt-8 inline-flex min-h-[44px] items-center justify-center border border-[#C6A46B]/60 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:border-[#C6A46B] hover:bg-[#C6A46B] hover:text-[#151614]"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#C6A46B]/20 pb-4">
                    <h3 className="font-display text-2xl font-medium text-[#F5F0E6]">
                      Request a Table
                    </h3>
                    <p className="mt-1 text-xs text-[#D8C8A9]/80">
                      All fields marked with * are required to confirm your reservation.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="border border-red-400/50 bg-red-950/50 px-4 py-3 text-xs text-red-200"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        maxLength={100}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 min-h-[46px] w-full border border-[#C6A46B]/30 bg-[#10251F]/40 px-3.5 text-sm text-[#F5F0E6] placeholder:text-[#D8C8A9]/40 focus:border-[#C6A46B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        maxLength={30}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 000 0000"
                        className="mt-1.5 min-h-[46px] w-full border border-[#C6A46B]/30 bg-[#10251F]/40 px-3.5 text-sm text-[#F5F0E6] placeholder:text-[#D8C8A9]/40 focus:border-[#C6A46B] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                      >
                        Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={todayIso}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 min-h-[46px] w-full border border-[#C6A46B]/30 bg-[#10251F]/40 px-3.5 text-sm text-[#F5F0E6] focus:border-[#C6A46B] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="res-time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="mt-1.5 min-h-[46px] w-full border border-[#C6A46B]/30 bg-[#10251F] px-3.5 text-sm text-[#F5F0E6] focus:border-[#C6A46B] focus:outline-none tabular-nums"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                    >
                      Number of Guests *
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-1.5 min-h-[46px] w-full border border-[#C6A46B]/30 bg-[#10251F] px-3.5 text-sm text-[#F5F0E6] focus:border-[#C6A46B] focus:outline-none tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-requests"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                    >
                      Special Requests
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      maxLength={500}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Family majlis seating, allergies, anniversary, or dietary notes..."
                      className="mt-1.5 w-full border border-[#C6A46B]/30 bg-[#10251F]/40 p-3.5 text-sm text-[#F5F0E6] placeholder:text-[#D8C8A9]/40 focus:border-[#C6A46B] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[50px] w-full items-center justify-center bg-[#C6A46B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] transition-colors duration-200 hover:bg-[#D8C8A9] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                  >
                    {submitting ? 'Confirming Table...' : 'Confirm Reservation'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
