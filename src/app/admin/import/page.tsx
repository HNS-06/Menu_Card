'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { Search, Download, Flame, Check, Sparkles, Utensils } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminSpoonacularImportPage() {
  const [query, setQuery] = useState('biriyani');
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [importedMap, setImportedMap] = useState<Record<number, boolean>>({});

  const handleSearch = async (searchTerm: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/spoonacular?query=${encodeURIComponent(searchTerm)}&number=8`);
      const data = await res.json();
      if (data.success) setRecipes(data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch('biriyani');
  }, []);

  const handleImport = async (recipe: any) => {
    try {
      const res = await fetch('/api/spoonacular', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipe),
      });

      if (res.ok) {
        setImportedMap((prev) => ({ ...prev, [recipe.spoonacularId]: true }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-amber-400" />
                Spoonacular API Dish Importer
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Powered by Spoonacular API • Import real dishes with nutrition macros & high-res images
              </p>
            </div>
          </div>

          {/* Search bar & quick category chips */}
          <div className="space-y-3 bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search Spoonacular database (e.g. Biriyani, Pasta, Tacos, Sushi, Dessert)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                  className="w-full pl-9 pr-4 py-2.5 bg-zinc-800 border border-zinc-700 text-white rounded-xl text-xs focus:outline-none focus:border-red-500"
                />
              </div>
              <button
                onClick={() => handleSearch(query)}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow"
              >
                Search API
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {['Biriyani', 'Butter Chicken', 'Tacos', 'Sushi', 'Pasta', 'Pizza', 'Dessert', 'Curry'].map((chip) => (
                <button
                  key={chip}
                  onClick={() => {
                    setQuery(chip);
                    handleSearch(chip);
                  }}
                  className="px-3 py-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 min-w-max border border-zinc-700/50"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Recipe Grid */}
          {loading ? (
            <div className="text-center py-20 text-zinc-400 text-xs flex items-center justify-center gap-2">
              <Utensils className="w-5 h-5 text-red-500 animate-spin" />
              <span>Querying Spoonacular Food Database...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recipes.map((recipe) => {
                const isImported = importedMap[recipe.spoonacularId];
                return (
                  <div key={recipe.spoonacularId} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col justify-between shadow-lg">
                    <div>
                      <img src={recipe.image} alt={recipe.name} className="w-full h-40 object-cover" />
                      <div className="p-4 space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-extrabold text-sm text-white line-clamp-1">{recipe.name}</h3>
                        </div>

                        <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">{recipe.description}</p>

                        <div className="flex items-center gap-2 text-[10px] text-amber-400 font-bold bg-amber-950/40 p-2 rounded-xl border border-amber-900/50">
                          <Flame className="w-3.5 h-3.5" />
                          <span>{recipe.calories} kcal • P: {recipe.protein} • C: {recipe.carbs} • F: {recipe.fat}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex justify-between items-center">
                      <span className="font-extrabold text-sm text-white">{formatPrice(recipe.price)}</span>
                      <button
                        onClick={() => handleImport(recipe)}
                        disabled={isImported}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition ${
                          isImported
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : 'bg-red-600 hover:bg-red-700 text-white shadow'
                        }`}
                      >
                        {isImported ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                        <span>{isImported ? 'Imported' : 'Import to Menu'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
