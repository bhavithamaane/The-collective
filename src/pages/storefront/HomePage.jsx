import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SEED_COLLECTIONS } from '../../data/seedData';
import { ProductCard } from '../../components/common/ProductCard';
import { CATEGORIES } from '../../utils/formatters';

function SectionHeader({ eyebrow, title, linkTo, linkLabel = 'View All' }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
      <div>
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] font-medium mb-2">
          {eyebrow}
        </p>
        <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-none text-[#111111]">
          {title}
        </h2>
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-medium text-[#111111] border-b border-[#111111] pb-1 hover:opacity-65 transition-opacity self-start sm:self-auto"
        >
          {linkLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}

export function HomePage() {
  const { activeProducts } = useStore();

  const trending = activeProducts.filter((p) => p.isTrending).slice(0, 4);
  const newArrivals = activeProducts.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = activeProducts.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. Large Editorial Fashion Hero Banner */}
      <section className="relative w-full h-[82vh] min-h-[540px] max-h-[860px] overflow-hidden bg-[#111111]">
        <img
          src="/images/hero-banner.jpg"
          alt="THE COLLECTIVE SHOP Autumn Winter Editorial Campaign"
          className="w-full h-full object-cover object-center animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />

        <div className="absolute inset-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-block px-3 py-1 bg-[#E6DEC8]/95 text-[#111111] text-[10px] tracking-[0.26em] uppercase font-semibold mb-4">
              Atelier Collection · Drop 04
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.98] tracking-tight mb-4">
              Modern Tailoring.
              <br />
              Quiet Authority.
            </h1>
            <p className="text-xs sm:text-sm text-[#E6DEC8] max-w-lg leading-relaxed mb-7">
              Architectural silhouettes in matte obsidian, crisp ivory poplin, and warm
              travertine tones—crafted for men who dress with intention.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop?filter=new-arrivals"
                className="px-7 py-3.5 bg-white text-[#111111] hover:bg-[#E6DEC8] text-xs tracking-[0.2em] uppercase font-semibold transition-colors inline-flex items-center gap-2"
              >
                Shop New Arrivals <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="px-7 py-3.5 border border-white/80 text-white hover:bg-white hover:text-[#111111] text-xs tracking-[0.2em] uppercase font-medium transition-colors"
              >
                Explore All Pieces
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Category Strip */}
      <section className="border-b border-[#E6DEC8] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-4 overflow-x-auto">
          <span className="text-[10px] tracking-[0.24em] uppercase text-[#73706A] shrink-0 font-medium">
            Browse By Category
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/shop?category=${encodeURIComponent(cat)}`}
                className="px-4 py-1.5 border border-[#E6DEC8] hover:border-[#111111] hover:bg-[#111111] hover:text-white text-xs tracking-[0.14em] uppercase transition-colors shrink-0"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Collections */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <SectionHeader
          eyebrow="Curated Capsules"
          title="Featured Collections"
          linkTo="/shop"
          linkLabel="Shop All Capsules"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEED_COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={`/shop?category=${encodeURIComponent(col.category)}`}
              className="group relative aspect-[3/4] overflow-hidden bg-[#F2EDE4]"
            >
              <img
                src={col.image}
                alt={col.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-block text-[9px] tracking-[0.24em] uppercase text-[#E6DEC8] mb-1.5">
                  {col.tag}
                </span>
                <h3 className="font-editorial text-2xl text-white tracking-wide mb-1">
                  {col.title}
                </h3>
                <p className="text-xs text-neutral-300 line-clamp-2 mb-3">
                  {col.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-white group-hover:text-[#E6DEC8] transition-colors">
                  Discover <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Trending Products */}
      <section className="bg-white border-y border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <SectionHeader
            eyebrow="Most Wanted"
            title="Trending Now"
            linkTo="/shop?filter=trending"
            linkLabel="Explore Trending"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trending.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Atelier Banner */}
      <section className="relative w-full h-[58vh] min-h-[400px] max-h-[600px] overflow-hidden bg-[#111111]">
        <img
          src="/images/atelier-banner.jpg"
          alt="THE COLLECTIVE SHOP Atelier Rack and Travertine Studio"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center">
          <div className="max-w-xl bg-[#FAF8F5]/95 backdrop-blur-sm p-7 sm:p-10 border border-[#E6DEC8]">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
              The Collective Standard
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#111111] mb-3">
              Engineered Fabrics. Accessible Luxury.
            </h2>
            <p className="text-xs sm:text-sm text-[#222220] leading-relaxed mb-6">
              From 280 GSM combed cotton jerseys to structured wool-blend tailoring, every
              garment is produced in small batches to uphold fit precision without luxury markups.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white hover:bg-[#222220] text-xs tracking-[0.2em] uppercase font-medium transition-colors"
            >
              Read Our Story <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <SectionHeader
          eyebrow="Just Landed"
          title="New Arrivals"
          linkTo="/shop?filter=new-arrivals"
          linkLabel="View New Drop"
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Best Sellers */}
      <section className="bg-[#F2EDE4]/70 border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <SectionHeader
            eyebrow="House Icons"
            title="Best Sellers"
            linkTo="/shop?filter=best-sellers"
            linkLabel="Shop Best Sellers"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Guarantees Strip */}
      <section className="bg-white border-t border-[#E6DEC8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <Sparkles className="w-5 h-5 text-[#111111] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mb-1">
                Editorial Craft
              </h3>
              <p className="text-xs text-[#73706A] leading-relaxed">
                Small-batch silhouettes in heavyweight cottons, suiting twills & selvedge denim.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Truck className="w-5 h-5 text-[#111111] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mb-1">
                Express Dispatch
              </h3>
              <p className="text-xs text-[#73706A] leading-relaxed">
                Dispatched within 24 hours. Complimentary delivery on orders above ₹2,499.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-[#111111] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mb-1">
                Cash On Delivery
              </h3>
              <p className="text-xs text-[#73706A] leading-relaxed">
                Pay securely at your doorstep via Cash on Delivery across India.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <RefreshCw className="w-5 h-5 text-[#111111] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mb-1">
                14-Day Exchanges
              </h3>
              <p className="text-xs text-[#73706A] leading-relaxed">
                Effortless size exchanges and returns on all unworn garments with tags.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
