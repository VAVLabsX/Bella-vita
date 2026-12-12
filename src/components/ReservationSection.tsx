import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface ReservationFormState {
  guestName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

type FormErrors = Partial<Record<keyof ReservationFormState, string>>;

const TIME_SLOTS = [
  '12:00 PM',
  '12:45 PM',
  '1:30 PM',
  '5:30 PM',
  '6:15 PM',
  '7:00 PM',
  '7:45 PM',
  '8:30 PM',
  '9:15 PM',
];

const GUEST_COUNTS = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '8+ Private Table'];

export const ReservationSection: React.FC = () => {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<ReservationFormState>({
    guestName: '',
    email: '',
    phone: '',
    date: todayIso,
    time: '7:00 PM',
    guests: '2 Guests',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ReservationFormState | null>(null);

  const validate = (values: ReservationFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.guestName.trim() || values.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter the primary guest name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (!values.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    if (!values.date) {
      nextErrors.date = 'Please select a reservation date.';
    } else if (values.date < todayIso) {
      nextErrors.date = 'Reservation date cannot be in the past.';
    }

    if (!values.time) {
      nextErrors.time = 'Please choose a seating time.';
    }

    if (!values.guests) {
      nextErrors.guests = 'Please select party size.';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof ReservationFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ ...form });
  };

  const resetDemoForm = () => {
    setSubmittedRecord(null);
    setForm({
      guestName: '',
      email: '',
      phone: '',
      date: todayIso,
      time: '7:00 PM',
      guests: '2 Guests',
      specialRequests: '',
    });
  };

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-heading"
      className="border-b border-[#1F1A17]/8 bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              Table Reservations · Demo Preview
            </p>
            <h2
              id="reservations-heading"
              className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Reserve Your Table
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B5149]">
              Join us for candlelit evening service, weekend lunch, or intimate celebrations in our
              main dining room.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#1F1A17]/10 pt-6 text-sm text-[#5B5149]">
              <div>
                <p className="font-medium text-[#1F1A17]">Dining Room Etiquette</p>
                <p className="mt-1 leading-relaxed">
                  Tables are held for 15 minutes past the reserved time. Dietary accommodations and
                  wine pairings can be noted in advance.
                </p>
              </div>
              <div>
                <p className="font-medium text-[#1F1A17]">Demonstration Notice</p>
                <p className="mt-1 leading-relaxed">
                  This booking experience is an interactive portfolio demonstration. Submitting the
                  form displays a preview confirmation and does not book a live restaurant table.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#1F1A17]/12 bg-[#F3ECE1] p-6 sm:p-9">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3 border-b border-[#1F1A17]/10 pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#4A5D3F]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#4A5D3F]">
                        Demo Confirmation Only
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-[#1F1A17]">
                        Grazie, {submittedRecord.guestName}.
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5B5149]">
                        Your sample reservation request has been validated for this website demo. No
                        real reservation was created and no confirmation email was sent.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#5B5149]">Date</dt>
                      <dd className="mt-1 font-medium text-[#1F1A17] tabular-nums">
                        {submittedRecord.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#5B5149]">Seating Time</dt>
                      <dd className="mt-1 font-medium text-[#1F1A17] tabular-nums">
                        {submittedRecord.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#5B5149]">Party Size</dt>
                      <dd className="mt-1 font-medium text-[#1F1A17]">{submittedRecord.guests}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#5B5149]">Contact</dt>
                      <dd className="mt-1 font-medium text-[#1F1A17] break-all">
                        {submittedRecord.email} · {submittedRecord.phone}
                      </dd>
                    </div>
                    {submittedRecord.specialRequests.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs uppercase tracking-wider text-[#5B5149]">
                          Special Requests
                        </dt>
                        <dd className="mt-1 text-[#1F1A17]">
                          {submittedRecord.specialRequests}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={resetDemoForm}
                      className="min-h-[44px] rounded-sm bg-[#4A5D3F] px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF6F0] transition-colors hover:bg-[#38472F]"
                    >
                      Test Another Reservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Guest Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Guest Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Sofia Conti"
                        value={form.guestName}
                        onChange={(e) => handleChange('guestName', e.target.value)}
                        aria-invalid={Boolean(errors.guestName)}
                        aria-describedby={errors.guestName ? 'err-res-name' : undefined}
                        className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#5B5149]/60"
                      />
                      {errors.guestName && (
                        <p
                          id="err-res-name"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6E1D2A]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.guestName}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="res-email"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        autoComplete="email"
                        placeholder="guest@example.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-res-email' : undefined}
                        className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#5B5149]/60"
                      />
                      {errors.email && (
                        <p
                          id="err-res-email"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6E1D2A]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+1 (555) 019-2834"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-res-phone' : undefined}
                        className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17] tabular-nums placeholder:text-[#5B5149]/60"
                      />
                      {errors.phone && (
                        <p
                          id="err-res-phone"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6E1D2A]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Date */}
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Reservation Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={todayIso}
                        value={form.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'err-res-date' : undefined}
                        className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17] tabular-nums"
                      />
                      {errors.date && (
                        <p
                          id="err-res-date"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6E1D2A]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    {/* Time */}
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Time *
                      </label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17] tabular-nums"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Number of Guests */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-guests"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Number of Guests *
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17]"
                      >
                        {GUEST_COUNTS.map((count) => (
                          <option key={count} value={count}>
                            {count}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Special Requests */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-requests"
                        className="block text-xs font-medium tracking-wider uppercase text-[#1F1A17]"
                      >
                        Special Requests (Optional)
                      </label>
                      <textarea
                        id="res-requests"
                        rows={3}
                        placeholder="Allergies, anniversary table preference, high chair, or sommelier pairing notes..."
                        value={form.specialRequests}
                        onChange={(e) => handleChange('specialRequests', e.target.value)}
                        className="mt-1.5 block w-full rounded-sm border border-[#1F1A17]/20 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#5B5149]/60"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="min-h-[44px] w-full rounded-sm bg-[#6E1D2A] px-7 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF6F0] transition-colors duration-150 hover:bg-[#54141F]"
                    >
                      Request Table Reservation (Demo)
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
