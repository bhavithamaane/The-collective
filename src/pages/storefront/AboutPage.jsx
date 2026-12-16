import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative h-[54vh] min-h-[380px] bg-[#111111] overflow-hidden">
        <img
          src="/images/atelier-banner.jpg"
          alt="THE COLLECTIVE SHOP Atelier"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col justify-end pb-12 sm:pb-16">
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#E6DEC8] mb-2">
            Our Philosophy
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-white">
            Designed For The Modern Collective
          </h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A]">
              01 · Origin
            </p>
            <h2 className="font-editorial text-3xl text-[#111111] mt-1">
              Quiet Architecture in Every Garment
            </h2>
          </div>
          <div className="md:col-span-8 text-sm leading-relaxed text-[#222220] space-y-4">
            <p>
              THE COLLECTIVE SHOP was founded on a straightforward premise: contemporary men
              deserve elevated, runway-caliber silhouettes without traditional luxury markups.
            </p>
            <p>
              We work exclusively within a disciplined palette of matte black, chalk white,
              raw indigo, and warm travertine beige—allowing every piece in your wardrobe to
              combine effortlessly across seasons.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E6DEC8]">
          <div className="p-6 bg-white border border-[#E6DEC8]">
            <span className="font-editorial text-4xl text-[#111111]">280+</span>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#73706A] mt-2">
              GSM Heavyweight Jersey
            </p>
            <p className="text-xs text-[#222220] mt-2">
              Dense, breathable organic cotton engineered to hold a boxy architectural drape.
            </p>
          </div>
          <div className="p-6 bg-white border border-[#E6DEC8]">
            <span className="font-editorial text-4xl text-[#111111]">XS–XXL</span>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#73706A] mt-2">
              Inclusive Tailored Grading
            </p>
            <p className="text-xs text-[#222220] mt-2">
              Pattern-graded across six sizes so proportions remain sharp on every frame.
            </p>
          </div>
          <div className="p-6 bg-white border border-[#E6DEC8]">
            <span className="font-editorial text-4xl text-[#111111]">24h</span>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#73706A] mt-2">
              Studio Dispatch
            </p>
            <p className="text-xs text-[#222220] mt-2">
              Inspected, steamed, and shipped directly from our Mumbai flagship studio.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#111111] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#222220] transition-colors"
          >
            Explore The Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
