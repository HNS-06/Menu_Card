'use client';

import React from 'react';
import { useTheme, ThemePreset } from '@/context/ThemeContext';
import { Palette, Check } from 'lucide-react';

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  const themes: { id: ThemePreset; name: string; desc: string; bg: string; accent: string }[] = [
    {
      id: 'classic',
      name: 'Classic Crimson',
      desc: 'Traditional Indian warm red & amber tones',
      bg: 'bg-red-50 text-red-900 border-red-200',
      accent: 'bg-red-600',
    },
    {
      id: 'modern',
      name: 'Modern Emerald',
      desc: 'Fresh green & clean contemporary styling',
      bg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
      accent: 'bg-emerald-600',
    },
    {
      id: 'luxury',
      name: 'Royal Gold & Dark',
      desc: 'High-end fine dining aesthetics',
      bg: 'bg-amber-950 text-amber-100 border-amber-800',
      accent: 'bg-amber-500',
    },
    {
      id: 'minimal',
      name: 'Minimal Slate',
      desc: 'Monochrome charcoal, clean typography',
      bg: 'bg-zinc-100 text-zinc-900 border-zinc-300',
      accent: 'bg-zinc-900',
    },
    {
      id: 'dark',
      name: 'Midnight Dark',
      desc: 'Sleek dark mode experience',
      bg: 'bg-zinc-900 text-zinc-100 border-zinc-800',
      accent: 'bg-red-500',
    },
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Palette className="w-5 h-5 text-red-600" />
        <h2 className="font-extrabold text-base text-zinc-900 dark:text-zinc-100">
          Restaurant Theme Presets
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {themes.map((item) => {
          const isSelected = theme === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTheme(item.id)}
              className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all relative overflow-hidden ${
                isSelected
                  ? 'border-red-600 ring-2 ring-red-500/50 shadow-md'
                  : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                    {item.name}
                  </span>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full ${item.accent}`} />
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  {item.id}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
