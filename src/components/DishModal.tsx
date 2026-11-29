import React, { useEffect, useRef } from 'react';
import { X, Sparkles, AlertCircle } from 'lucide-react';
import { DietaryBadge, SpiceIndicator } from './CustomEffects';

export interface ModalDishData {
  name: string;
  category: string;
  price: number;
  dietary: 'veg' | 'non-veg';
  spiceLevel: number;
  description: string;
  ingredients: string[];
  allergens: string;
  portion: string;
  chefRecommended?: boolean;
  image: string;
}

interface DishModalProps {
  dish: ModalDishData | null;
  onClose: () => void;
  onReserve: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose, onReserve }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!dish) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#D4A64A]/35 bg-[#151310] grid grid-cols-1 md:grid-cols-12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-[#D4A64A]/40 bg-[#080808]/80 text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="md:col-span-6 aspect-[4/3] md:aspect-auto bg-[#080808]">
          <img
            src={dish.image}
            alt={dish.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4A64A]">
                {dish.category}
              </span>
              {dish.chefRecommended && (
                <span className="inline-flex items-center gap-1 border border-[#D4A64A]/40 bg-[#D4A64A]/10 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#D4A64A]">
                  <Sparkles className="h-3 w-3" /> Chef's Recommendation
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <h3 id="dish-modal-title" className="font-display text-3xl sm:text-4xl text-[#F5E8D0]">
                {dish.name}
              </h3>
              <span className="font-display text-2xl text-[#D4A64A] shrink-0">
                ₹{dish.price}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#C2BAAC]">{dish.description}</p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <DietaryBadge type={dish.dietary} />
              <SpiceIndicator level={dish.spiceLevel} />
            </div>

            <div className="border-t border-[#D4A64A]/15 pt-4 space-y-3 text-xs">
              <div>
                <span className="uppercase tracking-[0.18em] text-[#D4A64A] block mb-1.5">
                  Key Ingredients
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {dish.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="border border-[#F5E8D0]/15 bg-[#080808]/60 px-2.5 py-1 text-[#F5E8D0]/90"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between text-[#C2BAAC] pt-1">
                <span className="uppercase tracking-[0.18em]">Portion</span>
                <span className="text-[#F5E8D0]">{dish.portion}</span>
              </div>

              <div className="flex items-start gap-2 border border-[#F39432]/25 bg-[#080808]/60 p-3 text-[#C2BAAC]">
                <AlertCircle className="h-4 w-4 text-[#F39432] shrink-0 mt-0.5" />
                <span>{dish.allergens}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onReserve();
            }}
            className="w-full bg-[#D4A64A] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#080808] hover:bg-[#F39432] transition-colors"
          >
            Book a Table for This Dish
          </button>
        </div>
      </div>
    </div>
  );
};
