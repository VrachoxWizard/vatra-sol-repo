import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Flame,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import DishCard from '../components/DishCard';
import { useApp } from '../context/AppContext';
import { DIETARY_TAGS, MENU_CATEGORIES, MENU_DISHES } from '../data/menuData';
import { translations } from '../i18n/translations';
import type { DietaryTag, Dish, DishCategory, PortionSize } from '../types';

type CategoryFilter = 'all' | DishCategory;

export const MenuPage: React.FC = () => {
  const { language, t, addToCart } = useApp();
  const tr = translations[language].menu;
  const catTr = translations[language].categories;
  const dietTr = translations[language].dietary;
  const commonTr = translations[language].common;

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeDietary, setActiveDietary] = useState<DietaryTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  // Modal state
  const [portion, setPortion] = useState<PortionSize>('standard');
  const [quantity, setQuantity] = useState<number>(1);

  const spotlightDish = useMemo(
    () =>
      MENU_DISHES.find((d) => d.id === 'odlezani-ribeye') ??
      MENU_DISHES.find((d) => d.featured) ??
      MENU_DISHES[0],
    []
  );

  const handleOpenDish = (dish: Dish) => {
    setPortion('standard');
    setQuantity(1);
    setSelectedDish(dish);
  };

  useEffect(() => {
    if (!selectedDish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDish(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDish]);

  const toggleDietary = (tag: DietaryTag) => {
    setActiveDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveDietary([]);
    setSearchQuery('');
  };

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_DISHES.filter((dish) => {
      if (activeCategory !== 'all' && dish.category !== activeCategory) {
        return false;
      }
      if (
        activeDietary.length > 0 &&
        !activeDietary.every((tag) => dish.dietaryTags.includes(tag))
      ) {
        return false;
      }
      if (q.length > 0) {
        const haystack = [
          dish.name[language],
          dish.subtitle[language],
          dish.description[language],
          ...dish.ingredients[language],
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, activeDietary, searchQuery, language]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeDietary.length > 0 ||
    searchQuery.trim().length > 0;

  const modalUnitPrice = selectedDish
    ? portion === 'large' && selectedDish.largePrice
      ? selectedDish.largePrice
      : selectedDish.price
    : 0;

  const handleModalAddToCart = () => {
    if (!selectedDish) return;
    addToCart(selectedDish, quantity, portion);
    setSelectedDish(null);
  };

  return (
    <div className="relative pb-24">
      {/* Editorial Menu Header */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ffb400]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e51923]" />
              {tr.eyebrow}
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {tr.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a3a3a3] sm:text-lg">
              {tr.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-[#1d1d1d] px-4 py-3 text-xs lg:self-end">
            <UtensilsCrossed className="h-4 w-4 text-[#ff242e]" />
            <span className="text-[#9e9e9e]">{tr.showingCount}:</span>
            <span className="font-bold text-white">
              {filteredDishes.length} / {MENU_DISHES.length}
            </span>
          </div>
        </div>
      </section>

      {/* Wide Horizontal Chef's Spotlight Card */}
      {spotlightDish && (
        <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:px-12">
          <div className="card-luxury relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e51923]/15 blur-3xl"
            />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffb400]/15 px-3.5 py-1 text-xs font-semibold text-[#ffb400] ring-1 ring-[#ffb400]/30">
                    <Sparkles className="h-3.5 w-3.5" />
                    {tr.spotlightBadge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#b3b3b3]">
                    <Clock className="h-3.5 w-3.5 text-[#ff242e]" />
                    {spotlightDish.prepTime}
                  </span>
                </div>

                <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {tr.spotlightTitle}
                </h2>

                <p className="max-w-2xl text-sm leading-relaxed text-[#b3b3b3] sm:text-[15px]">
                  {t(spotlightDish.description)}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {spotlightDish.dietaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#161616] px-3 py-1 text-[11px] font-medium text-[#d4d4d4]"
                    >
                      {dietTr[tag]}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <span className="font-serif text-3xl font-bold text-[#ff242e]">
                    {spotlightDish.price.toFixed(2)} {commonTr.currency}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenDish(spotlightDish)}
                    className="btn-crimson rounded-full px-6 py-3 text-sm font-semibold text-white"
                  >
                    {tr.spotlightCta}
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(spotlightDish, 1, 'standard')}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#151515] transition-colors hover:bg-white/90"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {commonTr.addToCart}
                  </button>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <button
                  type="button"
                  onClick={() => handleOpenDish(spotlightDish)}
                  aria-label={`${tr.inspectDish}: ${t(spotlightDish.name)}`}
                  className="group relative h-56 w-56 overflow-hidden rounded-full border border-white/15 bg-[#151515] shadow-[0_26px_60px_-15px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:scale-[1.03] sm:h-64 sm:w-64"
                >
                  <img
                    src={spotlightDish.image}
                    alt={t(spotlightDish.name)}
                    className="h-full w-full scale-[1.3] object-cover transition-transform duration-500 group-hover:scale-[1.36]"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Tabs, Dietary Filters & Search Bar */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-white/10 bg-[#1b1b1b]/90 p-5 sm:p-6">
          {/* Interactive Category Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
            role="tablist"
            aria-label={catTr.all}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:px-5 sm:text-sm ${
                activeCategory === 'all'
                  ? 'bg-white text-[#151515] shadow-sm'
                  : 'border border-white/10 bg-[#141414] text-[#b3b3b3] hover:border-white/25 hover:text-white'
              }`}
            >
              {catTr.all}
            </button>

            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:px-5 sm:text-sm ${
                    isSelected
                      ? 'bg-white text-[#151515] shadow-sm'
                      : 'border border-white/10 bg-[#141414] text-[#b3b3b3] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {catTr[category]}
                </button>
              );
            })}
          </div>

          {/* Dietary Filter Pills + Live Search Input */}
          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-[#8f8f8f]">
                {tr.dietaryFilterLabel}:
              </span>
              {DIETARY_TAGS.map((tag) => {
                const active = activeDietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleDietary(tag)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#e51923] bg-[#e51923]/20 text-white'
                        : 'border-white/10 bg-[#141414] text-[#a3a3a3] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {dietTr[tag]}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#ffb400] transition-colors hover:bg-white/[0.04]"
                >
                  <X className="h-3.5 w-3.5" />
                  {tr.clearFilters}
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[420px] xl:w-[460px] lg:shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#808080]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr.searchPlaceholder}
                aria-label={tr.searchPlaceholder}
                className="w-full rounded-full border border-white/10 bg-[#141414] py-2.5 pl-10 pr-9 text-sm text-white placeholder-[#6b6b6b] outline-none transition-colors focus:border-[#e51923]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={tr.clearFilters}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#8f8f8f] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Responsive DishCard Grid */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {filteredDishes.length === 0 ? (
          <div className="card-luxury mt-10 rounded-3xl px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-bold text-white">
              {tr.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#9e9e9e]">
              {tr.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#151515] transition-colors hover:bg-white/90"
            >
              {tr.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-24 pt-24 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} onSelect={handleOpenDish} />
            ))}
          </div>
        )}
      </section>

      {/* Interactive Dish Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t(selectedDish.name)}
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="card-luxury relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label={commonTr.close}
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#161616]/90 text-[#bdbdbd] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
              {/* Plate Visual */}
              <div className="flex justify-center sm:col-span-5">
                <div className="relative h-48 w-48 overflow-hidden rounded-full border border-white/15 bg-[#151515] shadow-[0_22px_50px_-14px_rgba(0,0,0,0.9)] sm:h-52 sm:w-52">
                  <img
                    src={selectedDish.image}
                    alt={t(selectedDish.name)}
                    className={`h-full w-full object-cover ${
                      selectedDish.image.includes('about-interior')
                        ? 'scale-105'
                        : 'scale-[1.32]'
                    }`}
                  />
                </div>
              </div>

              {/* Header Copy */}
              <div className="space-y-3 sm:col-span-7">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <span className="rounded-full bg-[#e51923]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ff4b54]">
                    {catTr[selectedDish.category]}
                  </span>
                  {selectedDish.dietaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#d4d4d4]"
                    >
                      {dietTr[tag]}
                    </span>
                  ))}
                </div>

                <h2 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {t(selectedDish.name)}
                </h2>
                <p className="text-sm font-medium text-[#ffb400]">
                  {t(selectedDish.subtitle)}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#9e9e9e]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#ff242e]" />
                    {tr.prepTimeLabel}:{' '}
                    <strong className="text-white">{selectedDish.prepTime}</strong>
                  </span>
                  {selectedDish.calories && (
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 text-[#ffb400]" />
                      {tr.caloriesLabel}:{' '}
                      <strong className="text-white">
                        {selectedDish.calories} kcal
                      </strong>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Description & Ingredients */}
            <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
              <p className="text-sm leading-relaxed text-[#c4c4c4]">
                {t(selectedDish.description)}
              </p>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8f8f8f]">
                  {tr.ingredientsLabel}
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {selectedDish.ingredients[language].map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-[#161616] px-3 py-1 text-xs text-white/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {selectedDish.chefNote && (
                <div className="rounded-2xl border border-[#ffb400]/25 bg-[#ffb400]/[0.06] p-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffb400]">
                    {tr.chefNoteLabel}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-white/90">
                    {t(selectedDish.chefNote)}
                  </p>
                </div>
              )}

              {/* Portion & Quantity Selector */}
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#151515] p-4 sm:grid-cols-2">
                <div>
                  <span className="mb-2 block text-xs font-medium text-[#bdbdbd]">
                    {tr.portionLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPortion('standard')}
                      aria-pressed={portion === 'standard'}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        portion === 'standard'
                          ? 'border-white bg-white text-[#151515]'
                          : 'border-white/10 bg-[#1b1b1b] text-[#b3b3b3] hover:text-white'
                      }`}
                    >
                      <span className="block">{tr.standardPortion}</span>
                      <span className="mt-0.5 block text-[11px] opacity-80">
                        {selectedDish.price.toFixed(2)} {commonTr.currency}
                      </span>
                    </button>

                    {selectedDish.largePrice && (
                      <button
                        type="button"
                        onClick={() => setPortion('large')}
                        aria-pressed={portion === 'large'}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                          portion === 'large'
                            ? 'border-white bg-white text-[#151515]'
                            : 'border-white/10 bg-[#1b1b1b] text-[#b3b3b3] hover:text-white'
                        }`}
                      >
                        <span className="block">{tr.largePortion}</span>
                        <span className="mt-0.5 block text-[11px] opacity-80">
                          {selectedDish.largePrice.toFixed(2)} {commonTr.currency}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-medium text-[#bdbdbd]">
                    {tr.quantityLabel}
                  </span>
                  <div className="flex h-[52px] items-center justify-between rounded-xl border border-white/10 bg-[#1b1b1b] px-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-white transition-colors hover:bg-white/15"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-bold text-white">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-white transition-colors hover:bg-white/15"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Modal Add to Order CTA */}
              <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <div>
                  <span className="block text-xs text-[#8f8f8f]">
                    {translations[language].cart.subtotal}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#ff242e]">
                    {(modalUnitPrice * quantity).toFixed(2)} {commonTr.currency}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleModalAddToCart}
                  className="btn-crimson inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white sm:w-auto"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {tr.addToOrder}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuPage;
