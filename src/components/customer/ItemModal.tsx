'use client';

import React, { useState, useEffect } from 'react';
import { X, Star, Flame, Clock, Plus, Minus, Check, Info, ShieldAlert } from 'lucide-react';
import { FoodItemType, Variant, Addon } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface ItemModalProps {
  item: FoodItemType | null;
  onClose: () => void;
  currency?: string;
}

export function ItemModal({ item, onClose, currency = '₹' }: ItemModalProps) {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedAddons([]);
      if (item.variants && item.variants.length > 0) {
        setSelectedVariant(item.variants[0]);
      } else {
        setSelectedVariant(null);
      }
    }
  }, [item]);

  if (!item) return null;

  const basePrice = selectedVariant ? selectedVariant.price : item.price;
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const itemUnitPrice = basePrice + addonsTotal;
  const totalItemPrice = itemUnitPrice * quantity;

  const toggleAddon = (addon: Addon) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) return prev.filter((a) => a.id !== addon.id);
      return [...prev, addon];
    });
  };

  const handleAddToCart = () => {
    addToCart(item, quantity, selectedVariant, selectedAddons);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full sm:max-w-lg bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Image */}
        <div className="relative h-56 w-full bg-zinc-900">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md border border-white/20 hover:bg-black/80 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex gap-1.5 flex-wrap">
              {item.dietaryType === 'VEG' && (
                <span className="bg-emerald-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                  🌱 Vegetarian
                </span>
              )}
              {item.dietaryType === 'VEGAN' && (
                <span className="bg-emerald-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                  🌱 Vegan
                </span>
              )}
              {item.dietaryType === 'NON_VEG' && (
                <span className="bg-red-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                  🍗 Non-Veg
                </span>
              )}
              {item.spiceLevel !== 'NONE' && (
                <span className="bg-amber-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  {item.spiceLevel}
                </span>
              )}
            </div>
            <span className="bg-black/60 backdrop-blur-md text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {item.rating}
            </span>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-100">
              {item.name}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Variants Selection */}
          {item.variants && item.variants.length > 0 && (
            <div>
              <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2">
                Choose Portion / Variant
              </label>
              <div className="space-y-2">
                {item.variants.map((variant) => {
                  const isSelected = selectedVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`w-full p-3 rounded-xl border flex items-center justify-between text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-red-600 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 ring-1 ring-red-500'
                          : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-red-600 bg-red-600' : 'border-zinc-400'}`}>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        {variant.name}
                      </span>
                      <span>{formatPrice(variant.price, currency)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Addons Selection */}
          {item.addons && item.addons.length > 0 && (
            <div>
              <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2">
                Add-ons & Extras
              </label>
              <div className="space-y-2">
                {item.addons.map((addon) => {
                  const isSelected = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`w-full p-3 rounded-xl border flex items-center justify-between text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-red-600 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 ring-1 ring-red-500'
                          : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded border flex items-center justify-center ${isSelected ? 'border-red-600 bg-red-600 text-white' : 'border-zinc-400'}`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                        {addon.name}
                      </span>
                      <span>+{formatPrice(addon.price, currency)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ingredients & Allergens */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
            {item.ingredients && item.ingredients.length > 0 && (
              <div className="bg-zinc-50 dark:bg-zinc-800/60 p-3 rounded-xl">
                <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1 mb-1">
                  <Info className="w-3.5 h-3.5 text-blue-500" />
                  Ingredients
                </span>
                <p className="text-zinc-500 dark:text-zinc-400 leading-tight">
                  {item.ingredients.join(', ')}
                </p>
              </div>
            )}

            {item.allergens && item.allergens.length > 0 && (
              <div className="bg-amber-50 dark:bg-amber-950/30 p-3 rounded-xl border border-amber-200/50 dark:border-amber-800/50">
                <span className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1 mb-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                  Allergens
                </span>
                <p className="text-amber-700 dark:text-amber-400 leading-tight">
                  {item.allergens.join(', ')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/80 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 p-1.5 rounded-xl shadow-sm">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100 w-4 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Order Button */}
          <button
            onClick={handleAddToCart}
            disabled={!item.isAvailable}
            className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-bold text-sm rounded-xl shadow-lg shadow-red-600/20 flex items-center justify-between transition-all"
          >
            <span>Add to Order</span>
            <span>{formatPrice(totalItemPrice, currency)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
