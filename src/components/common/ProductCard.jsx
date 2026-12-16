import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { formatPrice, getDiscountPercent } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';

export function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [hovered, setHovered] = useState(false);
  const [quickSizeOpen, setQuickSizeOpen] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const discount = getDiscountPercent(product.originalPrice, product.sellingPrice);
  const primaryImage = product.images?.[0] || '/images/prod-tee-beige.jpg';
  const secondaryImage = product.images?.[1] || primaryImage;
  const outOfStock = product.status === 'Out of Stock' || product.stockQuantity <= 0;

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setQuickSizeOpen(false);
      }}
    >
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EDE4]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              hovered && secondaryImage !== primaryImage
                ? 'opacity-0 scale-105'
                : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {outOfStock ? (
            <span className="bg-[#111111] text-white text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 font-medium">
              Sold Out
            </span>
          ) : (
            <>
              {product.isNewArrival && (
                <span className="bg-white/95 text-[#111111] text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 font-medium">
                  New
                </span>
              )}
              {discount > 0 && (
                <span className="bg-[#111111] text-[#E6DEC8] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 font-medium">
                  -{discount}%
                </span>
              )}
            </>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 hover:bg-white flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#111111] text-[#111111]' : 'text-[#111111]'
            }`}
          />
        </button>

        {/* Quick Add Bar */}
        {!outOfStock && (
          <div
            className={`hidden md:block absolute inset-x-3 bottom-3 transition-all duration-300 ${
              hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            {!quickSizeOpen ? (
              <button
                type="button"
                onClick={() => setQuickSizeOpen(true)}
                className="w-full py-2.5 bg-[#111111]/95 hover:bg-[#111111] text-white text-[11px] tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-2 backdrop-blur-xs cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Quick Add
              </button>
            ) : (
              <div className="bg-white/95 backdrop-blur-sm p-2.5 border border-[#E6DEC8]">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#73706A] text-center mb-2">
                  Select Size
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {(product.sizes || []).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        addToCart(product, sz, product.colours?.[0]?.name, 1);
                        setQuickSizeOpen(false);
                      }}
                      className="py-1.5 text-[11px] font-medium border border-[#E6DEC8] hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="pt-3.5 pb-1 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#73706A]">
            {product.category}
          </span>
          {/* Colour Swatches */}
          <div className="flex items-center gap-1">
            {(product.colours || []).slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-2.5 h-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="text-sm font-medium text-[#111111] hover:text-[#73706A] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2.5 mt-0.5">
          <span className="text-sm font-semibold text-[#111111]">
            {formatPrice(product.sellingPrice)}
          </span>
          {discount > 0 && (
            <span className="text-xs text-[#73706A] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
