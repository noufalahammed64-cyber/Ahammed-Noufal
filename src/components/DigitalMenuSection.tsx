import {Search, SlidersHorizontal, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {useRestaurant} from '../context/RestaurantContext';
import type {MenuItem} from '../types/restaurant';
import {DishVisual} from './DishVisual';

interface DigitalMenuSectionProps {
  onSelectDish: (dish: MenuItem) => void;
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

type DietaryFilter = 'all' | 'veg' | 'non-veg';

export function DigitalMenuSection({
  onSelectDish,
  selectedCategoryId,
  onSelectCategory,
}: DigitalMenuSectionProps) {
  const {categories, menuItems, isLoadingCatalog} = useRestaurant();
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId),
    [categories, selectedCategoryId],
  );

  const filteredItems = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (selectedCategoryId !== 'all' && item.categoryId !== selectedCategoryId) {
        return false;
      }
      if (dietaryFilter === 'veg' && !item.isVegetarian) {
        return false;
      }
      if (dietaryFilter === 'non-veg' && item.isVegetarian) {
        return false;
      }
      if (!term) return true;
      return (
        item.name.toLowerCase().includes(term) ||
        item.arabicName.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.allergens.toLowerCase().includes(term)
      );
    });
  }, [menuItems, selectedCategoryId, dietaryFilter, searchQuery]);

  const categoryMap = useMemo(() => {
    const lookup: Record<string, string> = {};
    categories.forEach((cat) => {
      lookup[cat.id] = cat.name;
    });
    return lookup;
  }, [categories]);

  return (
    <section
      id="menu"
      className="bg-[#F5F0E6] py-20 lg:py-28 text-[#151614] arabian-lattice-ivory"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Magazine Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#10251F]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#10251F]/70">
              <span>Interactive Digital Menu</span>
              <span aria-hidden="true" className="text-[#C6A46B]">
                ·
              </span>
              <span lang="ar" dir="rtl" className="font-arabic text-base text-[#10251F]">
                قائمة الطعام الفاخرة
              </span>
            </div>
            <h2 className="font-display mt-3 text-4xl font-medium leading-tight text-[#10251F] sm:text-5xl">
              Curated Across Ten Culinary Chapters.
            </h2>
          </div>

          {/* Search & Dietary Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10251F]/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or allergens..."
                aria-label="Search menu items"
                className="min-h-[44px] w-full border border-[#10251F]/20 bg-[#FAF7F0] pl-10 pr-9 text-sm text-[#151614] placeholder:text-[#151614]/45 focus:border-[#C6A46B] focus:outline-none focus:ring-1 focus:ring-[#C6A46B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#10251F]/60 hover:text-[#10251F]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter by dietary preference"
              className="inline-flex min-h-[44px] items-center border border-[#10251F]/20 bg-[#FAF7F0] p-1"
            >
              <SlidersHorizontal
                className="mx-2 h-3.5 w-3.5 text-[#10251F]/60 hidden sm:block"
                aria-hidden="true"
              />
              {(
                [
                  {id: 'all', label: 'All'},
                  {id: 'veg', label: 'Vegetarian'},
                  {id: 'non-veg', label: 'Non-Veg'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDietaryFilter(tab.id)}
                  className={`min-h-[34px] px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    dietaryFilter === tab.id
                      ? 'bg-[#10251F] text-[#F5F0E6]'
                      : 'text-[#151614]/70 hover:text-[#10251F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 10-Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto border-b border-[#10251F]/15 pb-4 lg:flex-wrap"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`min-h-[40px] border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors ${
              selectedCategoryId === 'all'
                ? 'border-[#10251F] bg-[#10251F] text-[#F5F0E6]'
                : 'border-[#10251F]/15 bg-transparent text-[#10251F]/75 hover:border-[#C6A46B] hover:text-[#10251F]'
            }`}
          >
            All Chapters ({menuItems.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`min-h-[40px] border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors ${
                selectedCategoryId === cat.id
                  ? 'border-[#10251F] bg-[#10251F] text-[#F5F0E6]'
                  : 'border-[#10251F]/15 bg-transparent text-[#10251F]/75 hover:border-[#C6A46B] hover:text-[#10251F]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Active Chapter Editorial Banner */}
        {activeCategory && (
          <div className="mt-8 flex flex-col justify-between gap-3 border-b border-[#C6A46B]/30 pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-3xl font-medium text-[#10251F]">
                {activeCategory.name}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-[#151614]/75">
                {activeCategory.description}
              </p>
            </div>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-xl text-[#C6A46B] shrink-0"
            >
              {activeCategory.arabicName}
            </p>
          </div>
        )}

        {/* Menu Grid */}
        {isLoadingCatalog && menuItems.length === 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse border border-[#10251F]/10 bg-[#EFE8D8]"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-12 border border-[#10251F]/15 bg-[#FAF7F0] p-12 text-center">
            <p className="font-display text-2xl text-[#10251F]">
              No dishes matched your current selection.
            </p>
            <p className="mt-2 text-sm text-[#151614]/70">
              Try clearing your search keyword or switching back to all culinary chapters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                onSelectCategory('all');
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#10251F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:bg-[#19382F]"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategoryId}-${dietaryFilter}-${searchQuery}`}
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((dish) => {
                const formattedPrice =
                  dish.numericPrice > 0
                    ? `${dish.currency} ${dish.numericPrice}`
                    : dish.priceLabel;

                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="group flex flex-col border border-[#10251F]/15 bg-[#FAF7F0] text-left transition-colors duration-200 hover:border-[#C6A46B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#10251F]">
                      <DishVisual
                        src={dish.imageKey}
                        alt={`${dish.name} — ${dish.description}`}
                        title={dish.name}
                        arabicTitle={dish.arabicName}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {/* Clean unboxed metadata discipline */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10251F]/65">
                          <span>{categoryMap[dish.categoryId] || 'Selection'}</span>
                          <span aria-hidden="true" className="text-[#C6A46B]">
                            ·
                          </span>
                          <span>{dish.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}</span>
                          {dish.isChefSpecial && (
                            <>
                              <span aria-hidden="true" className="text-[#C6A46B]">
                                ·
                              </span>
                              <span className="text-[#8E6F38]">Chef&apos;s Special</span>
                            </>
                          )}
                          {dish.isPopular && (
                            <>
                              <span aria-hidden="true" className="text-[#C6A46B]">
                                ·
                              </span>
                              <span className="text-[#10251F]">Popular</span>
                            </>
                          )}
                        </div>

                        <div className="mt-2.5 flex items-baseline justify-between gap-3">
                          <h4 className="font-display text-2xl font-medium text-[#10251F] group-hover:text-[#8E6F38] transition-colors">
                            {dish.name}
                          </h4>
                        </div>

                        {dish.arabicName && (
                          <p
                            lang="ar"
                            dir="rtl"
                            className="font-arabic mt-0.5 text-sm text-[#10251F]/65"
                          >
                            {dish.arabicName}
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-[#151614]/75 line-clamp-2">
                          {dish.description}
                        </p>
                      </div>

                      <div className="mt-5 space-y-2 border-t border-[#10251F]/10 pt-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold tracking-wide text-[#8E6F38] tabular-nums">
                            {formattedPrice}
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10251F]/70 group-hover:text-[#10251F]">
                            Inspect Dish
                          </span>
                        </div>
                        {dish.allergens && dish.allergens !== 'None' && (
                          <p className="text-[11px] text-[#151614]/55 truncate">
                            Allergens: {dish.allergens}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
