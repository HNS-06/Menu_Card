'use client';

import React from 'react';
import { useLanguage, LanguageCode } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const options: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'es', label: 'ES' },
    { code: 'ar', label: 'العربية' },
  ];

  return (
    <div className="flex items-center gap-1 bg-black/40 border border-white/20 backdrop-blur-md px-2 py-1 rounded-full text-xs text-white">
      <Globe className="w-3.5 h-3.5 text-amber-400" />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as LanguageCode)}
        className="bg-transparent text-white font-bold text-xs focus:outline-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.code} value={opt.code} className="bg-zinc-900 text-white">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
