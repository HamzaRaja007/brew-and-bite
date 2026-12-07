import { useEffect } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useOrder } from '../context/OrderContext';

export default function OrderCartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearOrder,
    totalAmount,
    totalCount,
    buildWhatsAppUrl,
  } = useOrder();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isCartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isCartOpen}
    >
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[2px]" onClick={closeCart} />

      <aside
        role="dialog"
        aria-label="Your Order"
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-[#FBF8F3] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-6 py-5 bg-white border-b border-[#EADFD2] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#231B15]">Your Order</h2>
            <p className="text-xs text-[#7A6A5C]">{totalCount} item(s) selected</p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close order drawer"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#5C4E42] hover:bg-[#F3ECE2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#EFE6DA] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#7A6A5C]" />
              </div>
              <p className="text-sm font-semibold text-[#231B15]">Your order bag is empty</p>
              <p className="text-xs text-[#7A6A5C] mt-1 max-w-xs">
                Add dishes or drinks from the menu to send your order directly on WhatsApp.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#EADFD2]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#F3ECE2]"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#231B15] truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#7A6A5C]">
                        PKR {item.price.toLocaleString()} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#9A8B7D] hover:text-[#B83B2B] cursor-pointer p-0.5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-[#DFD2C3] rounded-full bg-[#FBF8F3]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#5C4E42] hover:text-[#231B15] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold text-[#231B15]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#5C4E42] hover:text-[#231B15] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[#231B15]">
                      PKR {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#EADFD2] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#5C4E42]">Order Total</span>
              <span className="text-lg font-bold text-[#231B15]">
                PKR {totalAmount.toLocaleString()}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={clearOrder}
              className="w-full text-xs text-[#7A6A5C] hover:text-[#231B15] underline underline-offset-4 cursor-pointer"
            >
              Clear order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
