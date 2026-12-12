import React, { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../data/restaurantData';

type FilterOption = 'All' | MenuCategory;

export const InteractiveMenuSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('Antipasti');

  const filterTabs: FilterOption[] = ['All', ...MENU_CATEGORIES];

  const visibleItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="border-b border-[#1F1A17]/8 bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
            La Carta Stagionale
          </p>
          <h2
            id="menu-heading"
            className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            Seasonal Italian &amp; Continental Menu
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B5149] sm:text-base">
            Explore each course prepared daily with imported DOP cheeses, handmade pasta doughs, and
            thoughtfully selected vintages.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 border-y border-[#1F1A17]/10 py-4"
        >
          {filterTabs.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#4A5D3F] text-[#FAF6F0]'
                    : 'bg-transparent text-[#5B5149] hover:bg-[#F3ECE1] hover:text-[#1F1A17]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <div
          role="tabpanel"
          aria-label={`${selectedCategory} dishes`}
          className="mt-10 grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2"
        >
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border-b border-[#1F1A17]/10 pb-6 transition-colors duration-150 hover:border-[#4A5D3F]/45"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-medium text-[#1F1A17] sm:text-2xl">
                    {item.name}
                  </h3>
                  <span className="font-serif text-lg font-semibold text-[#6E1D2A] tabular-nums shrink-0">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                <div className="mt-1 flex items-center gap-2 text-xs text-[#4A5D3F]">
                  <span>{item.category}</span>
                  {item.note && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#5B5149]">{item.note}</span>
                    </>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#5B5149]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#5B5149]">
          Sample menu prices shown in USD for portfolio demonstration · Gluten-free pasta options
          available upon request.
        </p>
      </div>
    </section>
  );
};
