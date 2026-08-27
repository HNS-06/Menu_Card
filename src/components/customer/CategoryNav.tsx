'use client';

import React from 'react';
import { CategoryType } from '@/types';
import { Sparkles, Flame, Soup, UtensilsCrossed, Salad, Wheat, IceCream, CupSoda, Utensils } from 'lucide-react';

interface CategoryNavProps {
  categories: CategoryType[];
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
}

const iconMap: Record<string, any> = {
  Sparkles,
  Flame,
  Soup,
  UtensilsCrossed,
  Salad,
  Wheat,
  IceCream,
  CupSoda,
};

export function CategoryNav({ categories, activeCategory, onSelectCategory }: CategoryNavProps) {
  return (
    <div className="sticky top-[57px] z-10 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 shadow-sm py-2 px-3 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-2 max-w-4xl mx-auto min-w-max">
        <button
          onClick={() => onSelectCategory('all')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
            activeCategory === 'all'
              ? 'bg-red-600 text-white shadow-md shadow-red-500/20 scale-105'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
          }`}
        >
          <Utensils className="w-3.5 h-3.5" />
          All Dishes
        </button>

        {categories.map((cat) => {
          const IconComp = iconMap[cat.icon] || Utensils;
          const isActive = activeCategory === cat.slug;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-red-600 text-white shadow-md shadow-red-500/20 scale-105'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-red-500'}`} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
