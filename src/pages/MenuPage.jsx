import { useMemo, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import DishCard from '../components/DishCard';
import Reveal from '../components/Reveal';
import { useOrder } from '../context/OrderContext';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { totalCount, totalAmount, openCart } = useOrder();

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Reveal>
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D3B] mb-2">
            All-Day Kitchen &amp; Espresso Bar
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#231B15]">
            Our Menu
          </h1>
          <p className="text-sm sm:text-base text-[#5C4E42] mt-2">
            Prices in PKR. Add your favorites to the order bag and send directly to our kitchen on
            WhatsApp.
          </p>
        </div>
      </Reveal>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#EADFD2]">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#231B15] text-white'
                    : 'bg-white border border-[#DFD2C3] text-[#5C4E42] hover:border-[#231B15] hover:text-[#231B15]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#8C7B6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes, coffee, pasta..."
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-[#DFD2C3] text-sm text-[#231B15] placeholder:text-[#9A8B7D] focus:outline-none focus:border-[#C86D3B]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7B6B] hover:text-[#231B15] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <p className="font-display text-2xl font-bold text-[#231B15]">No matching dishes found</p>
          <p className="text-sm text-[#6B5D50]">
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 rounded-full bg-[#231B15] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {filteredItems.map((dish, idx) => (
            <Reveal key={dish.id} delay={(idx % 6) * 0.04}>
              <DishCard dish={dish} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Floating View Order Pill when items exist */}
      {totalCount > 0 && (
        <div className="fixed bottom-5 right-5 z-30">
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#231B15] hover:bg-[#C86D3B] text-white shadow-xl transition-colors text-sm font-semibold cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              View Order ({totalCount}) · PKR {totalAmount.toLocaleString()}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
