import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Instagram } from 'lucide-react';
import { CAFE_INFO, getOpenStatus } from '../data/menuData';

export default function Footer() {
  const { isOpen } = getOpenStatus();

  return (
    <footer className="bg-[#231B15] text-[#EDE3D5] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#C86D3B] text-white flex items-center justify-center">
              <Coffee className="w-4 h-4" />
            </span>
            <span className="font-display text-2xl font-bold text-white">Brew &amp; Bite</span>
          </div>
          <p className="text-xs text-[#C7B9AA] leading-relaxed">
            {CAFE_INFO.tagline}. Crafted fresh daily in the heart of Gulberg III, Lahore.
          </p>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isOpen ? 'bg-[#2F6332]/30 text-[#9BE39F]' : 'bg-[#A13328]/30 text-[#F5ACA6]'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#9BE39F]' : 'bg-[#F5ACA6]'}`} />
            {isOpen ? 'Open now' : 'Currently Closed'}
          </span>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-4">
            Explore
          </h4>
          <ul className="space-y-2.5 text-sm text-[#D6C9BA]">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-white transition-colors">
                Full Menu
              </Link>
            </li>
            <li>
              <Link to="/book" className="hover:text-white transition-colors">
                Book a Table
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact &amp; Hours
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-4">
            Visit Us
          </h4>
          <ul className="space-y-3 text-sm text-[#D6C9BA]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C86D3B] shrink-0 mt-0.5" />
              <span>{CAFE_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C86D3B] shrink-0" />
              <span>{CAFE_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-[#C86D3B] shrink-0" />
              <span>{CAFE_INFO.instagram}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-4">
            Quick Order
          </h4>
          <p className="text-xs text-[#C7B9AA] leading-relaxed mb-4">
            Craving a Spanish Cortado or Smoked Brisket Burger? Build your order online and send it
            straight to our kitchen via WhatsApp.
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#C86D3B] hover:bg-[#B25C2E] text-white text-xs font-semibold transition-colors"
          >
            Browse Menu
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-[#9C8D7E]">
        © {new Date().getFullYear()} Brew &amp; Bite Lahore. All rights reserved.
      </div>
    </footer>
  );
}
