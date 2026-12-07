import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Coffee, Menu, X, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useOrder } from '../context/OrderContext';
import { getOpenStatus } from '../data/menuData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/book', label: 'Book a Table' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, openCart } = useOrder();
  const { isOpen } = getOpenStatus();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF8F3]/90 backdrop-blur-md border-b border-[#EADFD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-9 h-9 rounded-full bg-[#231B15] text-[#FBF8F3] flex items-center justify-center group-hover:bg-[#C86D3B] transition-colors">
            <Coffee className="w-4 h-4" />
          </span>
          <div>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#231B15] block leading-none">
              Brew &amp; Bite
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A6A5C]">
              Gulberg III, Lahore
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#C86D3B] font-semibold'
                    : 'text-[#5C4E42] hover:text-[#231B15]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Open / Closed Pill */}
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isOpen
                ? 'bg-[#EAF3EA] text-[#2F6332]'
                : 'bg-[#FBEAE8] text-[#A13328]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isOpen ? 'bg-[#2F6332] animate-pulse' : 'bg-[#A13328]'
              }`}
            />
            {isOpen ? 'Open now' : 'Closed'}
          </span>

          {/* Order Cart Button */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Open order cart"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#231B15] text-[#FBF8F3] hover:bg-[#C86D3B] transition-colors text-xs font-semibold cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Order</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#FBF8F3] text-[#231B15] text-[11px] font-bold flex items-center justify-center">
              {totalCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="md:hidden w-9 h-9 rounded-full border border-[#DFD2C3] bg-white flex items-center justify-center text-[#231B15] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden border-t border-[#EADFD2] bg-[#FBF8F3]"
          >
            <div className="px-4 py-4 space-y-2">
              <div className="pb-2 mb-2 border-b border-[#EADFD2] flex items-center justify-between text-xs">
                <span className="text-[#7A6A5C]">Café Status</span>
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    isOpen ? 'text-[#2F6332]' : 'text-[#A13328]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isOpen ? 'bg-[#2F6332]' : 'bg-[#A13328]'
                    }`}
                  />
                  {isOpen ? 'Open now' : 'Closed'}
                </span>
              </div>
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#C86D3B]/12 text-[#C86D3B] font-semibold'
                        : 'text-[#231B15] hover:bg-[#F3ECE2]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
