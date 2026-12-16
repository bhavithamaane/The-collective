import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/common/ProductCard';

export function WishlistPage() {
  const { products, wishlist } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="border-b border-[#E6DEC8] pb-8 mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
            Personal Edit
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
            Saved Wishlist ({savedProducts.length})
          </h1>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-medium border-b border-[#111111] pb-1"
        >
          Continue Exploring <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="bg-white border border-[#E6DEC8] py-20 px-6 text-center">
          <Heart className="w-10 h-10 text-[#C7BFB0] mx-auto mb-4 stroke-[1.2]" />
          <h2 className="font-editorial text-3xl text-[#111111] mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-xs text-[#73706A] max-w-md mx-auto mb-7">
            Save garments you have your eye on while browsing the collection to revisit them anytime.
          </p>
          <Link
            to="/shop"
            className="inline-block px-7 py-3.5 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase font-medium"
          >
            Browse Menswear
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
