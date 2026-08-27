'use client';

import React, { useState, useEffect } from 'react';
import { HeaderBar } from '@/components/customer/HeaderBar';
import { CategoryNav } from '@/components/customer/CategoryNav';
import { FoodCard } from '@/components/customer/FoodCard';
import { FilterModal } from '@/components/customer/FilterModal';
import { ItemModal } from '@/components/customer/ItemModal';
import { FloatingCart } from '@/components/customer/FloatingCart';
import { FoodItemType, CategoryType, RestaurantSettingsType, DietaryType, SpiceLevel } from '@/types';
import { useCart } from '@/context/CartContext';
import { Sparkles, Star, Utensils } from 'lucide-react';

export default function MenuPage() {
  const { tableNumber } = useCart();
  const [settings, setSettings] = useState<RestaurantSettingsType | null>(null);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [items, setItems] = useState<FoodItemType[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [dietaryType, setDietaryType] = useState<DietaryType | null>(null);
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [isPopularOnly, setIsPopularOnly] = useState(false);

  // Modals State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedQuickViewItem, setSelectedQuickViewItem] = useState<FoodItemType | null>(null);

  // Fetch initial restaurant settings & categories
  useEffect(() => {
    Promise.all([
      fetch('/api/settings').then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([settingsRes, catRes]) => {
        if (settingsRes.success) setSettings(settingsRes.data);
        if (catRes.success) setCategories(catRes.data);
      })
      .catch(console.error);
  }, []);

  // Fetch items based on active filters
  const fetchItems = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (activeCategory !== 'all') params.append('category', activeCategory);
    if (dietaryType) params.append('dietaryType', dietaryType);
    if (spiceLevel) params.append('spiceLevel', spiceLevel);
    if (maxPrice < 5000) params.append('maxPrice', String(maxPrice));
    if (availableOnly) params.append('availableOnly', 'true');
    if (isPopularOnly) params.append('isPopular', 'true');

    fetch(`/api/items?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setItems(data.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems();
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, activeCategory, dietaryType, spiceLevel, maxPrice, availableOnly, isPopularOnly]);

  const activeFilterCount =
    (dietaryType ? 1 : 0) +
    (spiceLevel ? 1 : 0) +
    (maxPrice < 5000 ? 1 : 0) +
    (availableOnly ? 1 : 0) +
    (isPopularOnly ? 1 : 0);

  const resetFilters = () => {
    setDietaryType(null);
    setSpiceLevel(null);
    setMaxPrice(1000);
    setAvailableOnly(false);
    setIsPopularOnly(false);
    setSearchQuery('');
  };

  const currency = settings?.currency || '₹';

  // Group items by category for "All" view
  const featuredItems = items.filter((i) => i.isFeatured);
  const popularItems = items.filter((i) => i.isPopular);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-28 font-sans">
      {/* Header */}
      <HeaderBar
        settings={settings}
        tableNumber={tableNumber}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenFilter={() => setIsFilterOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* Sticky Category Nav */}
      <CategoryNav
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Main Menu Body */}
      <main className="max-w-4xl mx-auto px-4 pt-4 space-y-6">
        {/* Today's Specials Banner (Shown when no search/filters applied and on 'all' or 'specials') */}
        {activeCategory === 'all' && !searchQuery && featuredItems.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
                Today's Chef Specials
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {featuredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onQuickView={setSelectedQuickViewItem}
                  currency={currency}
                />
              ))}
            </div>
          </section>
        )}

        {/* Main Food Items Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 capitalize">
              {activeCategory === 'all' ? 'Complete Menu' : activeCategory.replace('-', ' ')}
            </h2>
            <span className="text-xs text-zinc-400 font-semibold">
              {items.length} {items.length === 1 ? 'dish' : 'dishes'}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-56 bg-zinc-200 dark:bg-zinc-800/60 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 flex items-center justify-center mx-auto">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">
                No matching dishes found
              </h3>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                Try searching for something else or reset your filter preferences.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-red-600 text-white font-bold text-xs rounded-xl shadow"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onQuickView={setSelectedQuickViewItem}
                  currency={currency}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Smart Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        dietaryType={dietaryType}
        setDietaryType={setDietaryType}
        spiceLevel={spiceLevel}
        setSpiceLevel={setSpiceLevel}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        availableOnly={availableOnly}
        setAvailableOnly={setAvailableOnly}
        isPopularOnly={isPopularOnly}
        setIsPopularOnly={setIsPopularOnly}
        onReset={resetFilters}
        currency={currency}
      />

      {/* Item Quick View / Customizer Modal */}
      <ItemModal
        item={selectedQuickViewItem}
        onClose={() => setSelectedQuickViewItem(null)}
        currency={currency}
      />

      {/* Floating Bottom Cart Bar */}
      <FloatingCart currency={currency} />
    </div>
  );
}
