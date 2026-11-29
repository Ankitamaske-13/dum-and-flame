import React from 'react';
import { SIGNATURE_DISHES } from '../config/dishes.config';

interface ChefsSpecialSectionProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export const ChefsSpecialSection: React.FC<ChefsSpecialSectionProps> = ({
  onExploreMenu,
  onBookTable,
}) => {
  const masterpiece = SIGNATURE_DISHES[0];

  return (
    <section className="relative bg-[#151310] py-28 px-5 sm:px-8 border-t border-[#D4A64A]/15">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Story */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
            07 / THE CHEF&apos;S MASTERPIECE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#F5E8D0]">
            {masterpiece.dishName}
          </h2>
          <p className="font-italicSerif italic text-xl text-[#D4A64A]">
            &ldquo;{masterpiece.title}&rdquo; — ₹{masterpiece.price}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#C2BAAC]">
            {masterpiece.story}
          </p>

          <div className="space-y-2 pt-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4A64A] block">
              Key Ingredients
            </span>
            <div className="flex flex-wrap gap-2">
              {masterpiece.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="border border-[#D4A64A]/25 bg-[#080808]/60 px-3 py-1 text-xs text-[#F5E8D0]"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={onExploreMenu}
              className="border border-[#D4A64A]/60 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
            >
              Explore Full Menu
            </button>
            <button
              type="button"
              onClick={onBookTable}
              className="bg-[#D4A64A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#080808] hover:bg-[#F39432] transition-colors"
            >
              Book a Table
            </button>
          </div>
        </div>

        {/* Right Large-Scale Plated Dish */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#D4A64A]/25 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <img
              src={masterpiece.image}
              alt={masterpiece.dishName}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};
