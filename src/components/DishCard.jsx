import { useState } from 'react';
import { Flame, Leaf, Plus, Check } from 'lucide-react';
import { useOrder } from '../context/OrderContext';

export default function DishCard({ dish }) {
  const { addItem } = useOrder();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(dish);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group bg-white rounded-2xl border border-[#EADFD2] overflow-hidden flex flex-col justify-between hover:shadow-lg hover:shadow-[#231B15]/5 transition-all duration-300">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F3ECE2]">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Tags */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            {dish.isVeg && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF3EA]/95 text-[#2F6332] text-[11px] font-semibold backdrop-blur-sm">
                <Leaf className="w-3 h-3" />
                Veg
              </span>
            )}
            {dish.isSpicy && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FBEAE8]/95 text-[#B83B2B] text-[11px] font-semibold backdrop-blur-sm">
                <Flame className="w-3 h-3" />
                Spicy
              </span>
            )}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-[#231B15] leading-snug">
              {dish.name}
            </h3>
            <span className="shrink-0 text-sm font-bold text-[#C86D3B]">
              PKR {dish.price.toLocaleString()}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#6B5D50] mt-2 leading-relaxed">
            {dish.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-1">
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            justAdded
              ? 'bg-[#2F6332] text-white'
              : 'bg-[#F3ECE2] text-[#231B15] hover:bg-[#231B15] hover:text-white'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added to Order</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Order</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
