import React, { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory, MenuItem } from '../config/menu.config';
import { DietaryBadge } from './CustomEffects';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface InteractiveMenuSectionProps {
  onSelectMenuItem: (item: MenuItem) => void;
}

export const InteractiveMenuSection: React.FC<InteractiveMenuSectionProps> = ({
  onSelectMenuItem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [hoveredItem, setHoveredItem] = useState<MenuItem>(MENU_ITEMS[0]);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
    const dietMatch = dietaryFilter === 'all' || item.dietary === dietaryFilter;
    return catMatch && dietMatch;
  });

  return (
    <section
      id="menu"
      className="relative bg-[#080808] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#D4A64A]/15"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#D4A64A]/20">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#D4A64A]">
              03 / CURATED OFFERINGS
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl text-[#F5E8D0]">
              Made for{' '}
              <span className="font-italicSerif italic font-normal text-[#D4A64A]">
                the whole table.
              </span>
            </h2>
          </div>

          {/* Veg / Non-Veg Filter */}
          <div className="inline-flex border border-[#D4A64A]/30 bg-[#151310] p-1 self-start">
            {(['all', 'veg', 'non-veg'] as const).map((df) => (
              <button
                key={df}
                type="button"
                onClick={() => setDietaryFilter(df)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
                  dietaryFilter === df
                    ? 'bg-[#D4A64A] text-[#080808] font-semibold'
                    : 'text-[#C2BAAC] hover:text-[#F5E8D0]'
                }`}
              >
                {df === 'all' ? 'All' : df === 'veg' ? 'Veg Only' : 'Non-Veg'}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex items-center gap-2 overflow-x-auto py-6 border-b border-[#D4A64A]/10"
        >
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={selectedCategory === category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors ${
                selectedCategory === category
                  ? 'border-[#D4A64A] bg-[#D4A64A]/15 text-[#D4A64A]'
                  : 'border-transparent text-[#C2BAAC] hover:text-[#F5E8D0]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Layout: Rows Left + Dedicated Sticky Preview Right */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 divide-y divide-[#D4A64A]/15">
            {filteredItems.length === 0 ? (
              <p className="py-12 text-sm text-[#C2BAAC]">
                No dishes match the selected category and dietary filter.
              </p>
            ) : (
              filteredItems.map((item) => {
                const isHovered = hoveredItem?.id === item.id;
                const isMobileExpanded = expandedMobileId === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredItem(item)}
                    className="group py-5 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3
                            className={`font-display text-2xl sm:text-3xl transition-colors ${
                              isHovered ? 'text-[#D4A64A]' : 'text-[#F5E8D0]'
                            }`}
                          >
                            {item.name}
                          </h3>
                          <DietaryBadge type={item.dietary} />
                          {item.chefRecommended && (
                            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-[#F39432]">
                              <Sparkles className="h-3 w-3" /> Chef's Pick
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#C2BAAC] max-w-xl">
                          {item.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="font-display text-2xl text-[#F5E8D0]">
                          ₹{item.price}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectMenuItem(item)}
                            className="hidden sm:inline-block border border-[#D4A64A]/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#D4A64A] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
                          >
                            View Dish
                          </button>
                          <button
                            type="button"
                            aria-expanded={isMobileExpanded}
                            onClick={() =>
                              setExpandedMobileId(isMobileExpanded ? null : item.id)
                            }
                            className="lg:hidden inline-flex items-center gap-1 border border-[#D4A64A]/30 px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#F5E8D0]"
                          >
                            Details
                            {isMobileExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Expandable Preview */}
                    {isMobileExpanded && (
                      <div className="lg:hidden mt-4 border border-[#D4A64A]/20 bg-[#151310] p-4 space-y-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full aspect-[4/3] object-cover"
                        />
                        <p className="text-xs text-[#C2BAAC]">{item.allergens}</p>
                        <button
                          type="button"
                          onClick={() => onSelectMenuItem(item)}
                          className="w-full bg-[#D4A64A] py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808]"
                        >
                          Open Full Dish Details
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Dedicated Desktop Hover Preview */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            {hoveredItem && (
              <div className="border border-[#D4A64A]/25 bg-[#151310] p-5 space-y-4">
                <div className="aspect-[4/3] overflow-hidden bg-[#080808]">
                  <img
                    key={hoveredItem.id}
                    src={hoveredItem.image}
                    alt={hoveredItem.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4A64A]">
                      {hoveredItem.category}
                    </span>
                    <h4 className="font-display text-2xl text-[#F5E8D0]">
                      {hoveredItem.name}
                    </h4>
                  </div>
                  <span className="font-display text-2xl text-[#D4A64A]">
                    ₹{hoveredItem.price}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#C2BAAC]">
                  {hoveredItem.allergens}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectMenuItem(hoveredItem)}
                  className="w-full border border-[#D4A64A]/60 py-3 text-xs uppercase tracking-[0.2em] text-[#F5E8D0] hover:bg-[#D4A64A] hover:text-[#080808] transition-colors"
                >
                  Inspect Ingredients &amp; Allergens
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
