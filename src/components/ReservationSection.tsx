import { type ChangeEvent, type FormEvent, useState } from 'react';
import { CAFE_CONTACT, TIME_SLOTS } from '../data/cafeData';

interface FormState {
  fullName: string;
  mobile: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  mobile: '',
  date: '',
  time: '',
  guests: '',
  notes: '',
};

export function ReservationSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [whatsappHandoff, setWhatsappHandoff] = useState<{
    url: string;
    plainText: string;
  } | null>(null);
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    let digits = e.target.value.replace(/\D/g, '').slice(0, 8);
    if (digits.length >= 5) {
      digits = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length >= 3) {
      digits = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    setForm((prev) => ({ ...prev, date: digits }));
  };

  const isValidCalendarDate = (value: string): boolean => {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) return false;
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    if (year < 2024 || year > 2035 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const parsed = new Date(year, month - 1, day);
    return (
      parsed.getFullYear() === year &&
      parsed.getMonth() === month - 1 &&
      parsed.getDate() === day
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied('idle');

    const name = form.fullName.trim();
    const rawDigits = form.mobile.replace(/\D/g, '');
    const normalizedPhone =
      rawDigits.length === 12 && rawDigits.startsWith('91') ? rawDigits.slice(2) : rawDigits;
    const date = form.date.trim();
    const time = form.time.trim();
    const guests = form.guests.trim();
    const notes = form.notes.trim();

    if (!name || normalizedPhone.length !== 10 || !isValidCalendarDate(date) || !time || !guests) {
      setWhatsappHandoff(null);
      setErrorMessage(
        'Please complete all required fields, including a valid 10-digit mobile number and real DD/MM/YYYY date.',
      );
      return;
    }

    const guestCount = Number(guests);
    if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 30) {
      setWhatsappHandoff(null);
      setErrorMessage('Please enter a guest count between 1 and 30.');
      return;
    }

    const plainText = `Hello MB's Cafe Chakan! Table Inquiry:\nName: ${name}\nMobile: ${normalizedPhone}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}${
      notes ? `\nRequests: ${notes}` : ''
    }`;
    const url = `https://wa.me/${CAFE_CONTACT.whatsappNumber}?text=${encodeURIComponent(plainText)}`;

    setErrorMessage(null);
    setWhatsappHandoff({ url, plainText });
  };

  const handleCopyMessage = async () => {
    if (!whatsappHandoff) return;
    try {
      await navigator.clipboard.writeText(whatsappHandoff.plainText);
      setCopied('copied');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <section
      id="reserve"
      className="scroll-mt-16 py-16 lg:py-24 bg-surface-container-low/60 text-on-surface border-t border-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant/60 p-6 sm:p-8 shadow-sm">
            <span className="font-label text-label-lg text-cta-orange uppercase tracking-wider">
              Table Reservation
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface mt-1 mb-2">
              Plan Your Visit
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Fill in your details below to send a table inquiry directly to MB&#39;s Cafe Chakan
              via WhatsApp.
            </p>

            <form
              id="reservation-form"
              noValidate
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">Full Name *</span>
                <input
                  id="res-name"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Enter your full name"
                  className="w-full rounded-md bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 transition-colors duration-micro-hover focus:border-walnut-brown focus:ring-2 focus:ring-walnut-brown/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">Mobile Number *</span>
                <input
                  id="res-phone"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm((prev) => ({ ...prev, mobile: e.target.value }))}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-md bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 transition-colors duration-micro-hover focus:border-walnut-brown focus:ring-2 focus:ring-walnut-brown/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">
                  Date (DD/MM/YYYY) *
                </span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-lg pointer-events-none"
                    aria-hidden="true"
                  >
                    calendar_today
                  </span>
                  <input
                    id="res-date"
                    name="date"
                    type="text"
                    inputMode="numeric"
                    required
                    value={form.date}
                    onChange={handleDateChange}
                    placeholder="DD/MM/YYYY"
                    maxLength={10}
                    className="w-full rounded-md bg-surface border border-outline-variant pl-11 pr-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 transition-colors duration-micro-hover focus:border-walnut-brown focus:ring-2 focus:ring-walnut-brown/20 focus:outline-none tabular-nums"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">Preferred Time *</span>
                <select
                  id="res-time"
                  name="time"
                  required
                  value={form.time}
                  onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                  className="w-full rounded-md bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface transition-colors duration-micro-hover focus:border-walnut-brown focus:ring-2 focus:ring-walnut-brown/20 focus:outline-none"
                >
                  <option value="">Select time slot</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">
                  Number of Guests *
                </span>
                <input
                  id="res-guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={30}
                  required
                  value={form.guests}
                  onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                  placeholder="e.g. 4"
                  className="w-full rounded-md bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 transition-colors duration-micro-hover focus:border-walnut-brown focus:ring-2 focus:ring-walnut-brown/20 focus:outline-none tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-lg text-on-surface">Special Requests</span>
                <textarea
                  id="res-notes"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Birthday decoration, window table, or dietary notes..."
                  className="w-full rounded-md bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 transition-colors duration-micro-hover focus:border-walnut-brown focus:ring-2 focus:ring-walnut-brown/20 focus:outline-none"
                />
              </label>

              {errorMessage && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="sm:col-span-2 rounded-lg p-4 text-body-md font-body bg-error text-on-error"
                >
                  {errorMessage}
                </div>
              )}

              {whatsappHandoff && (
                <div
                  role="status"
                  aria-live="polite"
                  className="sm:col-span-2 rounded-lg p-4 text-body-md font-body bg-success text-on-success flex flex-col gap-3"
                >
                  <p>
                    Your inquiry is ready to send via WhatsApp. Our team will confirm availability
                    with you directly.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHandoff.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-espresso font-label text-label-lg font-semibold transition-transform duration-micro-hover hover:-translate-y-0.5"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        chat
                      </span>
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-on-success/15 text-on-success border border-on-success/30 font-label text-label-lg hover:bg-on-success/25 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {copied === 'copied' ? 'check' : 'content_copy'}
                      </span>
                      <span>
                        {copied === 'copied'
                          ? 'Copied'
                          : copied === 'failed'
                            ? 'Copy unavailable'
                            : 'Copy Details'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cta-orange text-on-cta-orange font-label text-label-lg shadow-sm transition-transform duration-micro-hover ease-micro-hover hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta-orange"
                >
                  <span>Send Inquiry on WhatsApp</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          </div>

          <div id="contact" className="scroll-mt-16 lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-xl bg-espresso text-on-espresso p-6 sm:p-8 flex flex-col gap-5 shadow-md">
              <span className="font-label text-label-lg text-golden-amber uppercase tracking-wider">
                Visit MB&#39;s Cafe
              </span>
              <h3 className="font-headline text-headline-md text-on-espresso">
                Contact &amp; Location
              </h3>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-golden-amber mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <p className="font-title text-title-md text-on-espresso">
                    {CAFE_CONTACT.addressLine1}
                  </p>
                  <p className="font-body text-body-md text-on-espresso/80">
                    {CAFE_CONTACT.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-golden-amber mt-0.5"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <p className="font-title text-title-md text-on-espresso tabular-nums">
                    {CAFE_CONTACT.phoneDisplay}
                  </p>
                  <p className="font-body text-body-md text-on-espresso/80">
                    Call or WhatsApp for table &amp; celebration inquiries
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-golden-amber mt-0.5"
                  aria-hidden="true"
                >
                  photo_camera
                </span>
                <div>
                  <p className="font-title text-title-md text-on-espresso">
                    {CAFE_CONTACT.instagram}
                  </p>
                  <p className="font-body text-body-md text-on-espresso/80">
                    Follow us for daily specials &amp; celebration reels
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={CAFE_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-teal-blue text-on-teal-blue font-label text-label-lg font-semibold transition-transform duration-micro-hover hover:-translate-y-0.5"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={CAFE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-on-espresso/10 text-on-espresso border border-on-espresso/20 font-label text-label-lg transition-transform duration-micro-hover hover:-translate-y-0.5"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>Call Café</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
