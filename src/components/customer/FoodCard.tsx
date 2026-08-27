'use client';

import React from 'react';
import { Star, Flame, Clock, Plus, Heart } from 'lucide-react';
import { FoodItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

interface FoodCardProps {
  item: FoodItemType;
  onQuickView: (item: FoodItemType) => void;
  currency?: string;
}

export function FoodCard({ item, onQuickView, currency = '₹' }: FoodCardProps) {
  const { addToCart, cart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const isFav = isFavorite(item.id);

  // Find total qty of this item already in cart
  const cartQty = cart
    .filter((i) => i.foodItemId === item.id)
    .reduce((sum, i) => sum + i.quantity, 0);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.isAvailable) return;
    if (item.variants.length > 0 || item.addons.length > 0) {
      onQuickView(item);
    } else {
      addToCart(item, 1);
    }
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(item.id);
  };

  return (
    <div
      onClick={() => onQuickView(item)}
      className={`group relative bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col cursor-pointer ${
        !item.isAvailable ? 'opacity-75 grayscale-[20%]' : ''
      }`}
    >
      {/* Food Image */}
      <div className="relative h-40 w-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Dietary Badge */}
        <div className="absolute top-2.5 left-2.5 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md p-1 rounded-md shadow border border-zinc-200/50 dark:border-zinc-700/50">
          {item.dietaryType === 'VEG' && (
            <span className="w-4 h-4 border-2 border-emerald-600 flex items-center justify-center rounded-sm" title="Vegetarian">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
            </span>
          )}
          {item.dietaryType === 'VEGAN' && (
            <span className="w-4 h-4 border-2 border-emerald-500 flex items-center justify-center rounded-sm bg-emerald-50" title="Vegan">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </span>
          )}
          {item.dietaryType === 'NON_VEG' && (
            <span className="w-4 h-4 border-2 border-red-600 flex items-center justify-center rounded-sm" title="Non-Vegetarian">
              <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-red-600" />
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={handleFav}
          className={`absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full flex items-center justify-center shadow-md backdrop-blur-md transition-all ${
            isFav
              ? 'bg-red-600 text-white'
              : 'bg-black/40 text-white hover:bg-black/60'
          }`}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
        </button>

        {/* Sold Out Overlay */}
        {!item.isAvailable && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="bg-red-600 text-white font-bold text-xs uppercase px-3 py-1 rounded-md shadow-lg border border-white/20 tracking-wider animate-bounce">
              🔴 Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-1 mb-1">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-red-600 transition-colors line-clamp-1">
              {item.name}
            </h3>
          </div>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed mb-2.5">
            {item.description}
          </p>

          <div className="flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400 mb-3">
            {/* Rating */}
            <span className="flex items-center gap-1 font-semibold text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-1.5 py-0.5 rounded">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {item.rating}
            </span>

            {/* Spice Level */}
            {item.spiceLevel !== 'NONE' && (
              <span className="flex items-center gap-0.5 font-medium text-red-600 bg-red-50 dark:bg-red-950/40 px-1.5 py-0.5 rounded">
                <Flame className="w-3 h-3" />
                {item.spiceLevel === 'MILD' && 'Mild'}
                {item.spiceLevel === 'MEDIUM' && 'Medium'}
                {item.spiceLevel === 'HOT' && 'Spicy 🌶'}
              </span>
            )}

            {/* Prep Time */}
            <span className="flex items-center gap-1 ml-auto text-zinc-400">
              <Clock className="w-3 h-3" />
              {item.preparationTime}
            </span>
          </div>
        </div>

        {/* Price & Add to Cart Button */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <div>
            <span className="text-base font-extrabold text-zinc-900 dark:text-zinc-100">
              {formatPrice(item.price, currency)}
            </span>
            {item.variants.length > 0 && (
              <span className="text-[10px] text-zinc-400 block font-normal">
                Options available
              </span>
            )}
          </div>

          {item.isAvailable && (
            <button
              onClick={handleAdd}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm active:scale-95 ${
                cartQty > 0
                  ? 'bg-red-700 text-white shadow-red-500/20'
                  : 'bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white border border-red-200 dark:border-red-800'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{cartQty > 0 ? `ADD (${cartQty})` : 'ADD'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
