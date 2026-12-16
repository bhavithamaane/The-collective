import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

const FREE_SHIPPING_THRESHOLD = 2499;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col shadow-2xl border-l border-[#E6DEC8]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6DEC8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#111111]" />
            <h2 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#111111]">
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-[#111111] hover:opacity-60 cursor-pointer"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-6 py-3 bg-[#F2EDE4] border-b border-[#E6DEC8]">
          <p className="text-[11px] text-[#222220] mb-2">
            {remaining === 0
              ? 'You have unlocked complimentary express delivery.'
              : `Add ${formatPrice(remaining)} more for complimentary express delivery.`}
          </p>
          <div className="w-full h-1 bg-[#E6DEC8] overflow-hidden">
            <div
              className="h-full bg-[#111111] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#E6DEC8]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#C7BFB0] mb-4 stroke-[1.2]" />
              <p className="font-editorial text-2xl text-[#111111] mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-[#73706A] max-w-xs mb-6">
                Explore our tailored outerwear, heavyweight tees, and studio essentials.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-3 bg-[#111111] text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#222220] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.colour}`}
                className="py-5 first:pt-1 flex gap-4"
              >
                <Link
                  to={`/product/${item.productId}`}
                  onClick={() => setIsCartOpen(false)}
                  className="w-20 h-26 bg-[#F2EDE4] shrink-0 overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-xs font-medium text-[#111111] hover:underline leading-snug"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.size, item.colour)
                        }
                        aria-label="Remove item"
                        className="text-[#73706A] hover:text-[#111111] p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#73706A] mt-1">
                      Size: {item.size} · {item.colour}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#C7BFB0]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.size, item.colour, -1)
                        }
                        className="p-1.5 hover:bg-[#F2EDE4] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.size, item.colour, 1)
                        }
                        className="p-1.5 hover:bg-[#F2EDE4] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-semibold text-[#111111]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E6DEC8] bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-[0.18em] text-[#73706A]">
                Subtotal
              </span>
              <span className="text-base font-semibold text-[#111111]">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#73706A] mb-5">
              Taxes included. Cash on Delivery available at checkout.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#222220] text-white text-xs tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
