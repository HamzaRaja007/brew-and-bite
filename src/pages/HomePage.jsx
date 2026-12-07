import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Star, Sparkles } from 'lucide-react';
import { CAFE_INFO, CAFE_REVIEWS, MENU_ITEMS } from '../data/menuData';
import DishCard from '../components/DishCard';
import OpeningHoursCard from '../components/OpeningHoursCard';
import Reveal from '../components/Reveal';

export default function HomePage() {
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE6DA] text-[#7A4526] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MM Alam Road, Gulberg III · Lahore</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#231B15] leading-[1.06] tracking-tight">
              Where Lahore gathers for <span className="italic text-[#C86D3B]">slow brews</span> &amp;
              honest plates.
            </h1>

            <p className="text-base sm:text-lg text-[#5C4E42] leading-relaxed max-w-xl">
              From sunrise shakshuka skillets and single-origin Spanish cortados to late-night
              smash burgers, Brew &amp; Bite is your warm neighborhood living room in the heart of
              Gulberg.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#231B15] text-white text-sm font-semibold hover:bg-[#C86D3B] transition-colors"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D4C4B3] bg-white text-[#231B15] text-sm font-semibold hover:border-[#231B15] transition-colors"
              >
                <span>Book a Table</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#EADFD2] shadow-xl aspect-[4/3] bg-[#EFE6DA]">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
                alt="Brew & Bite cozy café interior in Lahore"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs p-4 rounded-2xl bg-[#FBF8F3]/95 backdrop-blur-md border border-[#EADFD2]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C86D3B]">
                  Roasted Fresh Weekly
                </p>
                <p className="text-sm font-semibold text-[#231B15] mt-0.5">
                  100% Arabica espresso &amp; scratch-made kitchen
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#EADFD2]">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-1.5">
                House Favorites
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#231B15]">
                Featured Dishes &amp; Brews
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#231B15] hover:text-[#C86D3B] transition-colors"
            >
              <span>View full menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDishes.map((dish, idx) => (
            <Reveal key={dish.id} delay={idx * 0.06}>
              <DishCard dish={dish} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#F3ECE2]/70 border-y border-[#EADFD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#DFD2C3] aspect-[4/4.2] bg-[#E8DDD0]">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85"
                alt="Pouring specialty coffee at Brew & Bite"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B]">
              Our Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#231B15] leading-tight">
              Crafted for Lahore&apos;s coffee lovers, remote creatives &amp; late-night foodies.
            </h2>
            <p className="text-sm sm:text-base text-[#5C4E42] leading-relaxed">
              Born on MM Alam Road, Brew &amp; Bite pairs third-wave specialty coffee with a
              comfort-forward kitchen. Every morning starts with house-fermented sourdough, freshly
              ground spices, and small-batch espresso dialed in for both purists and sweet-tooth
              regulars.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-3">
              <div className="p-4 rounded-2xl bg-white border border-[#EADFD2]">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#C86D3B]">18hr</p>
                <p className="text-xs text-[#6B5D50] mt-1">Cold brew steep</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#EADFD2]">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#C86D3B]">4.9★</p>
                <p className="text-xs text-[#6B5D50] mt-1">Google rating</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#EADFD2]">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#C86D3B]">12:30</p>
                <p className="text-xs text-[#6B5D50] mt-1">Weekend close</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-1.5">
              Community Love
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#231B15]">
              What Lahore Is Saying
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {CAFE_REVIEWS.map((rev, idx) => (
            <Reveal key={rev.id} delay={idx * 0.08}>
              <div className="h-full p-6 rounded-2xl bg-white border border-[#EADFD2] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-[#C86D3B] text-[#C86D3B]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#4D4035] leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
                </div>
                <div className="pt-3 border-t border-[#F1E9DF]">
                  <p className="text-sm font-semibold text-[#231B15]">{rev.author}</p>
                  <p className="text-xs text-[#7A6A5C]">{rev.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location & Opening Hours */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#EADFD2]">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B]">
                  Find Us
                </p>
                <h2 className="font-display text-3xl font-bold text-[#231B15]">
                  Visit Brew &amp; Bite in Gulberg
                </h2>
                <p className="text-sm text-[#5C4E42] flex items-start gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-[#C86D3B] shrink-0 mt-0.5" />
                  <span>{CAFE_INFO.address}</span>
                </p>
              </div>

              <OpeningHoursCard />
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#EADFD2] min-h-[340px] bg-[#EFE6DA]">
              <iframe
                title="Brew & Bite Lahore Map"
                src={CAFE_INFO.mapEmbedUrl}
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
