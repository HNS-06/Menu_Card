'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Clock, Search, SlidersHorizontal, ChefHat, BellRing, Bot, Sparkles, Calendar } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { RestaurantSettingsType } from '@/types';
import { CallWaiterModal } from '@/components/customer/CallWaiterModal';
import { AIChefModal } from '@/components/customer/AIChefModal';
import { LanguageSwitcher } from '@/components/customer/LanguageSwitcher';
import { VoiceSearchButton } from '@/components/customer/VoiceSearchButton';
import { useLanguage } from '@/context/LanguageContext';

interface HeaderBarProps {
  settings?: RestaurantSettingsType | null;
  tableNumber?: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenFilter: () => void;
  activeFilterCount: number;
}

export function HeaderBar({
  settings,
  tableNumber,
  searchQuery,
  setSearchQuery,
  onOpenFilter,
  activeFilterCount,
}: HeaderBarProps) {
  const { t } = useLanguage();
  const [isWaiterModalOpen, setIsWaiterModalOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const restaurantName = settings?.name || 'The Royal Feast';
  const logo = settings?.logo || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&auto=format&fit=crop&q=80';
  const coverImage = settings?.coverImage || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80';

  return (
    <div className="relative bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors">
      {/* Cover Image Banner */}
      <div className="relative h-48 sm:h-60 w-full overflow-hidden bg-zinc-900">
        <img
          src={coverImage}
          alt={restaurantName}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        {/* Top Controls: Language, Call Waiter, Reserve Table */}
        <div className="absolute top-3 right-3 flex items-center gap-2 flex-wrap justify-end">
          <LanguageSwitcher />

          <Link
            href="/reservation"
            className="bg-zinc-900/80 hover:bg-black text-white font-bold text-xs px-2.5 py-1.5 rounded-full border border-white/20 backdrop-blur-md flex items-center gap-1 transition"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Book Table</span>
          </Link>

          <button
            onClick={() => setIsWaiterModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 transition border border-amber-300 active:scale-95"
          >
            <BellRing className="w-3.5 h-3.5" />
            <span>{t.callWaiter}</span>
          </button>

          {tableNumber && (
            <div className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 backdrop-blur-md animate-pulse">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              TABLE {tableNumber}
            </div>
          )}
        </div>

        {/* Quick KDS & Admin links on header corner */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Link
            href="/kitchen"
            className="bg-black/60 hover:bg-black/80 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg border border-white/20 backdrop-blur-md flex items-center gap-1.5 transition"
          >
            <ChefHat className="w-3.5 h-3.5 text-amber-400" />
            Kitchen KDS
          </Link>
          <Link
            href="/admin"
            className="bg-black/60 hover:bg-black/80 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg border border-white/20 backdrop-blur-md flex items-center gap-1.5 transition"
          >
            Admin
          </Link>
        </div>

        {/* Restaurant Header Info & AI Chef Trigger */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
          <div className="flex items-end gap-3.5">
            <img
              src={logo}
              alt="Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-white shadow-xl object-cover bg-white"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold truncate text-white drop-shadow-md">
                  {restaurantName}
                </h1>
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 shadow" title="Open Now" />
              </div>
              <p className="text-xs text-zinc-200 truncate mt-0.5 opacity-90">
                {settings?.description || 'Authentic Culinary Experience'}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-zinc-300 mt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {settings?.openingHours || '11 AM - 11 PM'}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-400" />
                  Kochi, Kerala
                </span>
              </div>
            </div>
          </div>

          {/* AI Chef Floating Button */}
          <button
            onClick={() => setIsAIModalOpen(true)}
            className="bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-extrabold text-xs px-3.5 py-2 rounded-2xl shadow-xl border border-amber-300/40 flex items-center gap-1.5 transition transform hover:scale-105 active:scale-95 shrink-0"
          >
            <Bot className="w-4 h-4 text-amber-300 animate-bounce" />
            <span className="hidden sm:inline">Ask Chef AI</span>
            <Sparkles className="w-3 h-3 text-amber-300" />
          </button>
        </div>
      </div>

      {/* Sticky Search & Filter Bar with Voice Search */}
      <div className="sticky top-0 z-20 p-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <div className="relative flex-1 flex items-center">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-10 py-2 text-sm bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all placeholder:text-zinc-400"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <VoiceSearchButton onSearchResult={(text) => setSearchQuery(text)} />
            </div>
          </div>

          <button
            onClick={onOpenFilter}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all shadow-sm ${
              activeFilterCount > 0
                ? 'bg-red-600 text-white border-red-600 ring-2 ring-red-300 dark:ring-red-900'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 bg-white text-red-600 rounded-full text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Call Waiter & AI Chef Modals */}
      <CallWaiterModal isOpen={isWaiterModalOpen} onClose={() => setIsWaiterModalOpen(false)} />
      <AIChefModal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} currency={settings?.currency} />
    </div>
  );
}
