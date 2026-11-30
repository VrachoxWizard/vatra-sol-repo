import React, { useEffect, useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import type { Dish } from '../types';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';

export interface DishCardProps {
  dish: Dish;
  onSelect?: (dish: Dish) => void;
  className?: string;
}

function getPlateImageScaleClass(imagePath: string): string {
  if (imagePath.includes('hero-salad')) return 'scale-[1.42]';
  if (imagePath.includes('about-interior')) return 'scale-105';
  return 'scale-[1.35]';
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  onSelect,
  className = '',
}) => {
  const { language, t, addToCart } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const tr = translations[language].common;

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1100);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleAddToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    addToCart(dish, 1, 'standard');
    setJustAdded(true);
  };

  const dishName = t(dish.name);
  const dishSubtitle = t(dish.subtitle);
  const formattedPrice = `${dish.price.toFixed(2)} ${tr.currency}`;
  const scaleClass = getPlateImageScaleClass(dish.image);

  const plateAndCopy = (
    <>
      {/* Overlapping circular top-down plate */}
      <div className="relative mx-auto -mt-20 mb-4 h-36 w-36 overflow-hidden rounded-full bg-[#1a1a1a] shadow-[0_20px_38px_rgba(0,0,0,0.78)] ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105 sm:h-40 sm:w-40">
        <img
          src={dish.image}
          alt={dishName}
          className={`h-full w-full object-cover transition-transform duration-500 ${scaleClass}`}
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
          aria-hidden="true"
        />
      </div>

      {/* Dish Title & Subtitle */}
      <div className="text-left">
        <h3 className="font-sans line-clamp-1 text-[17px] font-semibold tracking-tight text-white">
          {dishName}
        </h3>
        <p className="mt-1 line-clamp-1 text-xs font-normal text-[#9b9b9b]">
          {dishSubtitle}
        </p>
      </div>
    </>
  );

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-gradient-to-b from-[#252525] to-[#1b1b1b] px-5 pb-5 pt-0 shadow-[0_22px_44px_-18px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_28px_56px_-18px_rgba(0,0,0,0.9)] ${className}`}
    >
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(dish)}
          className="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff242e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1c1c] rounded-2xl"
        >
          {plateAndCopy}
        </button>
      ) : (
        <div>{plateAndCopy}</div>
      )}

      {/* Bottom Row: Crimson Price + Red Cart Action */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-[16px] font-bold tracking-tight text-[#ff242e]">
          {formattedPrice}
        </span>

        <button
          type="button"
          onClick={handleAddToCart}
          aria-label={`${tr.addToCart}: ${dishName}`}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            justAdded
              ? 'scale-105 bg-emerald-600 shadow-[0_8px_20px_-4px_rgba(16,185,129,0.6)]'
              : 'btn-crimson'
          }`}
        >
          {justAdded ? (
            <Check className="h-[18px] w-[18px]" strokeWidth={2.4} />
          ) : (
            <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={2} />
          )}
        </button>
      </div>
    </article>
  );
};

export default DishCard;
