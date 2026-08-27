'use client';

import React from 'react';
import { X, Check, Flame, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { DietaryType, SpiceLevel } from '@/types';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  dietaryType: DietaryType | null;
  setDietaryType: (val: DietaryType | null) => void;
  spiceLevel: SpiceLevel | null;
  setSpiceLevel: (val: SpiceLevel | null) => void;
  maxPrice: number;
  setMaxPrice: (val: number) => void;
  availableOnly: boolean;
  setAvailableOnly: (val: boolean) => void;
  isPopularOnly: boolean;
  setIsPopularOnly: (val: boolean) => void;
  onReset: () => void;
  currency?: string;
}

export function FilterModal({
  isOpen,
  onClose,
  dietaryType,
  setDietaryType,
  spiceLevel,
  setSpiceLevel,
  maxPrice,
  setMaxPrice,
  availableOnly,
  setAvailableOnly,
  isPopularOnly,
  setIsPopularOnly,
  onReset,
  currency = '₹',
}: FilterModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full sm:max-w-md bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-red-600" />
            <h2 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
              Smart Menu Filters
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Options */}
        <div className="p-5 overflow-y-auto space-y-6">
          {/* Dietary Preference */}
          <div>
            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2.5">
              Dietary Choice
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: 'VEG', label: 'Vegetarian' },
                { type: 'VEGAN', label: 'Vegan' },
                { type: 'NON_VEG', label: 'Non-Veg' },
              ].map((item) => {
                const isSelected = dietaryType === item.type;
                return (
                  <button
                    key={item.type}
                    onClick={() => setDietaryType(isSelected ? null : (item.type as DietaryType))}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      isSelected
                        ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-500/20'
                        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spice Level */}
          <div>
            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2.5">
              Spice Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { level: 'MILD', label: 'Mild 🌶' },
                { level: 'MEDIUM', label: 'Medium 🌶🌶' },
                { level: 'HOT', label: 'Hot 🌶🌶🌶' },
              ].map((item) => {
                const isSelected = spiceLevel === item.level;
                return (
                  <button
                    key={item.level}
                    onClick={() => setSpiceLevel(isSelected ? null : (item.level as SpiceLevel))}
                    className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-0.5 ${
                      isSelected
                        ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-500/20'
                        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Max Price Range Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                Maximum Price
              </label>
              <span className="text-sm font-extrabold text-red-600">
                {currency}0 — {currency}{maxPrice}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg"
            />
          </div>

          {/* Toggles */}
          <div className="space-y-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Available items only
              </span>
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
                className="w-4 h-4 accent-red-600 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                ⭐ Bestsellers & Popular only
              </span>
              <input
                type="checkbox"
                checked={isPopularOnly}
                onChange={(e) => setIsPopularOnly(e.target.checked)}
                className="w-4 h-4 accent-red-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
          <button
            onClick={onReset}
            className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-500/20"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
