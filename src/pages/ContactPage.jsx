import { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, CheckCircle2 } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import OpeningHoursCard from '../components/OpeningHoursCard';
import Reveal from '../components/Reveal';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleInquiry = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-2">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#231B15]">
            Contact &amp; Location
          </h1>
          <p className="text-sm sm:text-base text-[#5C4E42] mt-2">
            Questions about catering, coffee beans, or private events in Lahore? Reach out anytime.
          </p>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Info + Hours */}
        <Reveal className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#EADFD2] space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#231B15]">Café Details</h2>
            <ul className="space-y-3.5 text-sm text-[#4D4035]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C86D3B] shrink-0 mt-1" />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C86D3B] shrink-0" />
                <span>{CAFE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C86D3B] shrink-0" />
                <span>{CAFE_INFO.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#C86D3B] shrink-0" />
                <span>{CAFE_INFO.instagram}</span>
              </li>
            </ul>
          </div>

          <OpeningHoursCard />
        </Reveal>

        {/* Right: Map + Message Form */}
        <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[#EADFD2] h-72 sm:h-80 bg-[#EFE6DA]">
            <iframe
              title="Brew & Bite Google Map"
              src={CAFE_INFO.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form
            onSubmit={handleInquiry}
            className="p-6 sm:p-8 rounded-2xl bg-white border border-[#EADFD2] space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#231B15]">Send a Message</h2>

            {sent && (
              <div className="p-3.5 rounded-xl bg-[#EAF3EA] text-[#2F6332] text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Message received! Our Lahore café team will reply shortly.</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
              />
            </div>

            <textarea
              rows={3}
              required
              placeholder="How can we help?"
              className="w-full px-4 py-3 rounded-xl border border-[#DFD2C3] text-sm focus:outline-none focus:border-[#C86D3B]"
            />

            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#231B15] hover:bg-[#C86D3B] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
