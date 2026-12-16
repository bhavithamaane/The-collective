import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Ruler,
  ChevronRight,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ALL_SIZES, formatPrice, getDiscountPercent } from '../../utils/formatters';
import { ProductCard } from '../../components/common/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams();
  const { activeProducts, products, addToCart, wishlist, toggleWishlist } = useStore();

  const product = products.find((p) => p.id === id);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColour, setSelectedColour] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setSelectedSize(product.sizes?.[0] || 'M');
      setSelectedColour(product.colours?.[0]?.name || 'Obsidian Black');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-editorial text-4xl mb-3">Piece Not Found</h1>
        <p className="text-sm text-[#73706A] mb-6">
          This garment may have been archived or removed from the atelier catalog.
        </p>
        <Link
          to="/shop"
          className="inline-block px-7 py-3 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : ['/images/prod-tee-beige.jpg'];
  const discount = getDiscountPercent(product.originalPrice, product.sellingPrice);
  const isWishlisted = wishlist.includes(product.id);
  const outOfStock = product.status === 'Out of Stock' || product.stockQuantity <= 0;

  const related = activeProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#73706A] mb-8">
        <Link to="/" className="hover:text-[#111111]">
          Home
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#111111]"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#111111] truncate">{product.name}</span>
      </nav>

      {/* Main Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Product Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-20 shrink-0">
            {images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setSelectedImageIdx(idx)}
                className={`w-16 sm:w-20 aspect-[3/4] bg-[#F2EDE4] overflow-hidden border transition-all shrink-0 cursor-pointer ${
                  selectedImageIdx === idx
                    ? 'border-[#111111] ring-1 ring-[#111111]'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Primary Photograph */}
          <div className="flex-1 aspect-[3/4] bg-[#F2EDE4] overflow-hidden relative group">
            <img
              src={images[selectedImageIdx] || images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-[#111111] text-[#E6DEC8] text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 font-medium">
                Save {discount}%
              </span>
            )}
          </div>
        </div>

        {/* Product Details & Controls */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="border-b border-[#E6DEC8] pb-6">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A] mb-2">
              {product.category} · THE COLLECTIVE ATELIER
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111] leading-tight mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#111111]">
                {formatPrice(product.sellingPrice)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-sm text-[#73706A] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-xs font-medium text-[#8C6D46]">
                    ({discount}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-[#73706A] mt-1">
              Inclusive of all taxes · Free shipping above ₹2,499
            </p>
          </div>

          {/* Colour Selection */}
          <div className="py-6 border-b border-[#E6DEC8]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] tracking-[0.2em] uppercase font-semibold">
                Colour: <span className="font-normal text-[#73706A]">{selectedColour}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {(product.colours || []).map((c) => {
                const active = selectedColour === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColour(c.name)}
                    className={`flex items-center gap-2 px-3 py-2 border text-xs transition-all cursor-pointer ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#C7BFB0] bg-white text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/30"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selection */}
          <div className="py-6 border-b border-[#E6DEC8]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] tracking-[0.2em] uppercase font-semibold">
                Select Size: <span className="font-normal text-[#73706A]">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase underline text-[#73706A] hover:text-[#111111] cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                Size Guide
              </button>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {ALL_SIZES.map((sz) => {
                const isAvailable = (product.sizes || []).includes(sz);
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 text-xs font-medium border transition-colors ${
                      !isAvailable
                        ? 'border-[#E6DEC8] bg-[#F2EDE4]/50 text-[#C7BFB0] line-through cursor-not-allowed'
                        : active
                          ? 'border-[#111111] bg-[#111111] text-white cursor-pointer'
                          : 'border-[#C7BFB0] bg-white text-[#111111] hover:border-[#111111] cursor-pointer'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            {/* Stock indicator */}
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span
                className={`w-2 h-2 rounded-full ${
                  outOfStock
                    ? 'bg-red-600'
                    : product.stockQuantity <= 10
                      ? 'bg-amber-600'
                      : 'bg-emerald-700'
                }`}
              />
              <span className="text-[#222220]">
                {outOfStock
                  ? 'Currently Sold Out'
                  : product.stockQuantity <= 10
                    ? `Low Stock — Only ${product.stockQuantity} left`
                    : `In Stock (${product.stockQuantity} units ready to ship)`}
              </span>
            </div>
          </div>

          {/* Quantity + Add to Bag */}
          <div className="py-6 space-y-3">
            <div className="flex gap-3">
              <div className="inline-flex items-center border border-[#C7BFB0] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3.5 hover:bg-[#F2EDE4] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stockQuantity || 1, q + 1))
                  }
                  className="px-3.5 py-3.5 hover:bg-[#F2EDE4] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={outOfStock}
                onClick={() => addToCart(product, selectedSize, selectedColour, quantity)}
                className={`flex-1 py-3.5 text-xs tracking-[0.22em] uppercase font-semibold flex items-center justify-center gap-2 transition-colors ${
                  outOfStock
                    ? 'bg-neutral-300 text-neutral-600 cursor-not-allowed'
                    : 'bg-[#111111] hover:bg-[#222220] text-white cursor-pointer'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {outOfStock ? 'Out of Stock' : 'Add To Bag'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="px-4 border border-[#C7BFB0] hover:border-[#111111] bg-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#111111] text-[#111111]' : 'text-[#111111]'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Editorial Description & Specs */}
          <div className="space-y-4 pt-2 text-xs leading-relaxed text-[#222220]">
            <div>
              <h3 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#111111] mb-2">
                Design Notes
              </h3>
              <p>{product.description}</p>
            </div>
            {product.fabricCare && (
              <div className="p-4 bg-[#F2EDE4] border border-[#E6DEC8]">
                <p className="font-semibold text-[#111111] uppercase tracking-[0.14em] text-[10px] mb-1">
                  Fabric & Care
                </p>
                <p>{product.fabricCare}</p>
                {product.fitNote && <p className="mt-1 text-[#73706A]">{product.fitNote}</p>}
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 border border-[#E6DEC8] bg-white">
                <Truck className="w-4 h-4 text-[#111111] shrink-0" />
                <span>24h Dispatch</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 border border-[#E6DEC8] bg-white">
                <ShieldCheck className="w-4 h-4 text-[#111111] shrink-0" />
                <span>COD Eligible</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {related.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#E6DEC8]">
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A] mb-2">
            Complete The Look
          </p>
          <h2 className="font-editorial text-3xl text-[#111111] mb-8">
            Related {product.category}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg bg-[#FAF8F5] border border-[#E6DEC8] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#E6DEC8] mb-5">
              <h3 className="font-editorial text-2xl text-[#111111]">
                Atelier Size Chart (Inches)
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#111111] text-[10px] tracking-[0.18em] uppercase text-[#73706A]">
                    <th className="py-2.5">Size</th>
                    <th className="py-2.5">Chest</th>
                    <th className="py-2.5">Waist</th>
                    <th className="py-2.5">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DEC8]">
                  {[
                    ['XS', '36 - 38', '28 - 29', '17.0'],
                    ['S', '38 - 40', '30 - 31', '17.5'],
                    ['M', '40 - 42', '32 - 33', '18.2'],
                    ['L', '42 - 44', '34 - 35', '19.0'],
                    ['XL', '44 - 46', '36 - 37', '19.8'],
                    ['XXL', '46 - 48', '38 - 40', '20.5'],
                  ].map(([s, ch, w, sh]) => (
                    <tr key={s}>
                      <td className="py-2.5 font-semibold">{s}</td>
                      <td className="py-2.5">{ch}"</td>
                      <td className="py-2.5">{w}"</td>
                      <td className="py-2.5">{sh}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
