'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ItemFormModal } from '@/components/admin/ItemFormModal';
import { FoodItemType, CategoryType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { Plus, Edit2, Trash2, Copy, ArrowUp, ArrowDown, Search, Check, Power } from 'lucide-react';

export default function AdminMenuPage() {
  const [items, setItems] = useState<FoodItemType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItemType | null>(null);

  const fetchData = async () => {
    try {
      const [itemRes, catRes] = await Promise.all([
        fetch('/api/items'),
        fetch('/api/categories'),
      ]);
      const itemData = await itemRes.json();
      const catData = await catRes.json();

      if (itemData.success) setItems(itemData.data);
      if (catData.success) setCategories(catData.data);
    } catch (e) {
      console.error('Failed to load menu management data', e);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Instant Availability Toggle
  const toggleAvailability = async (item: FoodItemType) => {
    try {
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, isAvailable: !i.isAvailable } : i))
      );

      await fetch(`/api/items/${item.id}/toggle`, {
        method: 'PATCH',
      });
    } catch (e) {
      console.error('Failed to toggle availability', e);
      fetchData();
    }
  };

  // Delete item
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this dish from the menu?')) return;
    try {
      setItems((prev) => prev.filter((i) => i.id !== id));
      await fetch(`/api/items/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.error('Failed to delete item', e);
      fetchData();
    }
  };

  // Duplicate item
  const handleDuplicate = async (item: FoodItemType) => {
    try {
      const copyPayload = {
        name: `${item.name} (Copy)`,
        description: item.description,
        categoryId: item.categoryId,
        price: item.price,
        image: item.image,
        variants: item.variants,
        addons: item.addons,
        ingredients: item.ingredients,
        allergens: item.allergens,
        tags: item.tags,
        spiceLevel: item.spiceLevel,
        dietaryType: item.dietaryType,
        preparationTime: item.preparationTime,
        calories: item.calories,
        isPopular: item.isPopular,
        isFeatured: item.isFeatured,
        isAvailable: item.isAvailable,
      };

      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(copyPayload),
      });

      if (res.ok) fetchData();
    } catch (e) {
      console.error('Failed to duplicate item', e);
    }
  };

  // Filtered items
  const filteredItems = items.filter((item) => {
    const matchCategory = selectedCategory === 'all' || item.category?.slug === selectedCategory;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Menu Management
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Add, edit, reorder, duplicate dishes & toggle 1-click availability
              </p>
            </div>

            <button
              onClick={() => {
                setEditingItem(null);
                setIsModalOpen(true);
              }}
              className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition"
            >
              <Plus className="w-4 h-4" /> Add Food Item
            </button>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900 p-3 rounded-2xl border border-zinc-800">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search food item..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-zinc-800 text-white rounded-xl border border-zinc-700 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === 'all'
                    ? 'bg-red-600 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition min-w-max ${
                    selectedCategory === cat.slug
                      ? 'bg-red-600 text-white'
                      : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Table */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-950/80 text-zinc-400 text-[11px] font-extrabold uppercase border-b border-zinc-800">
                    <th className="p-4">Dish</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Diet & Spice</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 text-xs">
                  {filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-zinc-500">
                        No food items found matching criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-zinc-800/40 transition">
                        {/* Dish Details */}
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 rounded-xl object-cover border border-zinc-800"
                            />
                            <div>
                              <span className="font-extrabold text-white text-sm block">
                                {item.name}
                              </span>
                              <span className="text-[11px] text-zinc-400 line-clamp-1 max-w-xs">
                                {item.description}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="p-4 font-semibold text-zinc-300">
                          {item.category?.name || 'Unassigned'}
                        </td>

                        {/* Price */}
                        <td className="p-4 font-extrabold text-white text-sm">
                          {formatPrice(item.price)}
                        </td>

                        {/* Diet & Spice */}
                        <td className="p-4">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                              item.dietaryType === 'VEG' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                              item.dietaryType === 'VEGAN' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                              'bg-red-950 text-red-400 border border-red-800'
                            }`}>
                              {item.dietaryType}
                            </span>
                            {item.spiceLevel !== 'NONE' && (
                              <span className="bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                                {item.spiceLevel}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* 1-Click Availability Toggle */}
                        <td className="p-4 text-center">
                          <button
                            onClick={() => toggleAvailability(item)}
                            className={`px-3 py-1.5 rounded-full font-extrabold text-[11px] flex items-center gap-1.5 mx-auto transition-all shadow-sm ${
                              item.isAvailable
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800 hover:bg-red-950 hover:text-red-400 hover:border-red-800'
                                : 'bg-red-950 text-red-400 border border-red-800 hover:bg-emerald-950 hover:text-emerald-400 hover:border-emerald-800'
                            }`}
                          >
                            <span className={`w-2 h-2 rounded-full ${item.isAvailable ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                            <span>{item.isAvailable ? '🟢 Available' : '🔴 Sold Out'}</span>
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleDuplicate(item)}
                              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                              title="Duplicate Dish"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => {
                                setEditingItem(item);
                                setIsModalOpen(true);
                              }}
                              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-blue-400"
                              title="Edit Dish"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-red-400"
                              title="Delete Dish"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Add / Edit Form Modal */}
      <ItemFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={editingItem}
        categories={categories}
        onSave={fetchData}
      />
    </div>
  );
}
