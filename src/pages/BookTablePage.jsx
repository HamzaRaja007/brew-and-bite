import { useState } from 'react';
import { Calendar, Clock, Users, Phone, User, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import OpeningHoursCard from '../components/OpeningHoursCard';

export default function BookTablePage() {
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: todayStr,
    time: '19:30',
    guests: '2',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s-]/g, '');
    if (!/^(\+92|0)?3\d{9}$/.test(cleanPhone) && cleanPhone.length < 10) {
      nextErrors.phone = 'Enter a valid phone number (e.g. 0300 1234567).';
    }
    if (!form.date) {
      nextErrors.date = 'Please select a reservation date.';
    } else if (form.date < todayStr) {
      nextErrors.date = 'Reservation date cannot be in the past.';
    }
    if (!form.time) {
      nextErrors.time = 'Please choose a time.';
    }
    const guestNum = Number(form.guests);
    if (!guestNum || guestNum < 1 || guestNum > 16) {
      nextErrors.guests = 'Guests must be between 1 and 16.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setConfirmedBooking({ ...form });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Reveal>
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-2">
            Reservations · Gulberg III
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#231B15]">
            Book a Table
          </h1>
          <p className="text-sm sm:text-base text-[#5C4E42] mt-2">
            Reserve a cozy indoor booth or courtyard table at Brew &amp; Bite Lahore.
          </p>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <Reveal className="lg:col-span-7">
          {confirmedBooking ? (
            <div className="p-8 rounded-3xl bg-white border border-[#C6DFC6] space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#EAF3EA] text-[#2F6332] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold text-[#231B15]">
                  Table Reserved!
                </h2>
                <p className="text-sm text-[#5C4E42] mt-1">
                  We look forward to hosting you at Brew &amp; Bite, MM Alam Road.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FBF8F3] border border-[#EADFD2] grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-xs text-[#7A6A5C] block">Guest Name</span>
                  <strong className="text-[#231B15]">{confirmedBooking.name}</strong>
                </div>
                <div>
                  <span className="text-xs text-[#7A6A5C] block">Phone</span>
                  <strong className="text-[#231B15]">{confirmedBooking.phone}</strong>
                </div>
                <div>
                  <span className="text-xs text-[#7A6A5C] block">Date &amp; Time</span>
                  <strong className="text-[#231B15]">
                    {confirmedBooking.date} at {confirmedBooking.time}
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#7A6A5C] block">Party Size</span>
                  <strong className="text-[#231B15]">{confirmedBooking.guests} Guest(s)</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="px-6 py-3 rounded-full bg-[#231B15] text-white text-xs font-semibold hover:bg-[#C86D3B] transition-colors cursor-pointer"
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#EADFD2] space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C4E42] mb-2">
                    <User className="w-3.5 h-3.5 text-[#C86D3B]" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Bilal Ahmed"
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
                  />
                  {errors.name && <p className="text-xs text-[#B83B2B] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C4E42] mb-2">
                    <Phone className="w-3.5 h-3.5 text-[#C86D3B]" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="0300 4567890"
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
                  />
                  {errors.phone && <p className="text-xs text-[#B83B2B] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C4E42] mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#C86D3B]" />
                    Date *
                  </label>
                  <input
                    type="date"
                    min={todayStr}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
                  />
                  {errors.date && <p className="text-xs text-[#B83B2B] mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C4E42] mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#C86D3B]" />
                    Time *
                  </label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
                  />
                  {errors.time && <p className="text-xs text-[#B83B2B] mt-1">{errors.time}</p>}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C4E42] mb-2">
                    <Users className="w-3.5 h-3.5 text-[#C86D3B]" />
                    Guests *
                  </label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm bg-white focus:outline-none focus:border-[#C86D3B]"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <p className="text-xs text-[#B83B2B] mt-1">{errors.guests}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E42] mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Courtyard seating, birthday setup, high chair..."
                  className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#231B15] hover:bg-[#C86D3B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
          <OpeningHoursCard />
          <div className="p-6 rounded-2xl bg-[#F3ECE2] border border-[#DFD2C3] space-y-2">
            <h3 className="font-display text-xl font-bold text-[#231B15]">Group Bookings</h3>
            <p className="text-xs sm:text-sm text-[#5C4E42] leading-relaxed">
              Planning a gathering for more than 12 guests? Call us directly at{' '}
              <strong>+92 300 4567890</strong> so we can reserve our private courtyard lounge.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
