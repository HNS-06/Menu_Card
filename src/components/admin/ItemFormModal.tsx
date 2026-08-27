'use client';

import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { FoodItemType, CategoryType, Variant, Addon } from '@/types';

interface ItemFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  item?: FoodItemType | null;
  categories: CategoryType[];
  onSave: () => void;
}

export function ItemFormModal({ isOpen, onClose, item, categories, onSave }: ItemFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    categoryId: '',
    price: '',
    image: '',
    dietaryType: 'NON_VEG',
    spiceLevel: 'MEDIUM',
    ingredients: '',
    allergens: '',
    tags: '',
    preparationTime: '15-20 min',
    calories: '',
    isPopular: false,
    isFeatured: false,
    isAvailable: true,
  });

  const [variants, setVariants] = useState<Variant[]>([]);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description,
        categoryId: item.categoryId,
        price: String(item.price),
        image: item.image,
        dietaryType: item.dietaryType,
        spiceLevel: item.spiceLevel,
        ingredients: Array.isArray(item.ingredients) ? item.ingredients.join(', ') : '',
        allergens: Array.isArray(item.allergens) ? item.allergens.join(', ') : '',
        tags: Array.isArray(item.tags) ? item.tags.join(', ') : '',
        preparationTime: item.preparationTime || '15-20 min',
        calories: item.calories ? String(item.calories) : '',
        isPopular: item.isPopular,
        isFeatured: item.isFeatured,
        isAvailable: item.isAvailable,
      });
      setVariants(item.variants || []);
      setAddons(item.addons || []);
    } else {
      setFormData({
        name: '',
        description: '',
        categoryId: categories[0]?.id || '',
        price: '',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
        dietaryType: 'NON_VEG',
        spiceLevel: 'MEDIUM',
        ingredients: 'Chicken, Spices, Rice',
        allergens: 'Dairy',
        tags: 'Bestseller',
        preparationTime: '15-20 min',
        calories: '500',
        isPopular: false,
        isFeatured: false,
        isAvailable: true,
      });
      setVariants([]);
      setAddons([]);
    }
  }, [item, categories, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        calories: formData.calories ? parseInt(formData.calories) : null,
        ingredients: formData.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
        allergens: formData.allergens.split(',').map((s) => s.trim()).filter(Boolean),
        tags: formData.tags.split(',').map((s) => s.trim()).filter(Boolean),
        variants,
        addons,
      };

      const url = item ? `/api/items/${item.id}` : '/api/items';
      const method = item ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onSave();
        onClose();
      }
    } catch (e) {
      console.error('Failed to save item', e);
    } finally {
      setLoading(false);
    }
  };

  const addVariant = () => {
    setVariants([...variants, { id: String(Date.now()), name: 'Full Portion', price: 200 }]);
  };

  const removeVariant = (id: string) => {
    setVariants(variants.filter((v) => v.id !== id));
  };

  const addAddon = () => {
    setAddons([...addons, { id: String(Date.now()), name: 'Extra Sauce', price: 20 }]);
  };

  const removeAddon = (id: string) => {
    setAddons(addons.filter((a) => a.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl my-8">
        {/* Modal Header */}
        <div className="p-5 border-b border-zinc-800 flex justify-between items-center">
          <h2 className="text-lg font-bold">
            {item ? 'Edit Dish' : 'Add New Food Item'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-zinc-400 block mb-1">Food Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
                placeholder="e.g. Chicken Biriyani"
              />
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Category *</label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-zinc-400 block mb-1">Description</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
              placeholder="Dish description..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="font-bold text-zinc-400 block mb-1">Base Price (₹) *</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
                placeholder="180"
              />
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Diet Type</label>
              <select
                value={formData.dietaryType}
                onChange={(e) => setFormData({ ...formData, dietaryType: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
              >
                <option value="NON_VEG">🍗 Non-Veg</option>
                <option value="VEG">🌱 Vegetarian</option>
                <option value="VEGAN">🌱 Vegan</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Spice Level</label>
              <select
                value={formData.spiceLevel}
                onChange={(e) => setFormData({ ...formData, spiceLevel: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
              >
                <option value="NONE">None</option>
                <option value="MILD">Mild 🌶</option>
                <option value="MEDIUM">Medium 🌶🌶</option>
                <option value="HOT">Hot 🌶🌶🌶</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-zinc-400 block mb-1">Image URL</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
              placeholder="https://..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="font-bold text-zinc-400 block mb-1">Ingredients (comma sep)</label>
              <input
                type="text"
                value={formData.ingredients}
                onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
                placeholder="Rice, Chicken, Ghee"
              />
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Allergens (comma sep)</label>
              <input
                type="text"
                value={formData.allergens}
                onChange={(e) => setFormData({ ...formData, allergens: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
                placeholder="Dairy, Nuts"
              />
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Tags (comma sep)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500"
                placeholder="Bestseller, Spicy"
              />
            </div>
          </div>

          {/* Variants Section */}
          <div className="pt-2 border-t border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="font-bold text-zinc-400 uppercase tracking-wider">Variants / Portions</label>
              <button
                type="button"
                onClick={addVariant}
                className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Variant
              </button>
            </div>
            {variants.map((v, idx) => (
              <div key={idx} className="flex gap-2 mb-2 items-center">
                <input
                  type="text"
                  placeholder="Variant name (e.g. Full)"
                  value={v.name}
                  onChange={(e) => {
                    const copy = [...variants];
                    copy[idx].name = e.target.value;
                    setVariants(copy);
                  }}
                  className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-white"
                />
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={v.price}
                  onChange={(e) => {
                    const copy = [...variants];
                    copy[idx].price = parseFloat(e.target.value) || 0;
                    setVariants(copy);
                  }}
                  className="w-24 bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-white"
                />
                <button type="button" onClick={() => removeVariant(v.id)} className="text-zinc-500 hover:text-red-400 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Addons Section */}
          <div className="pt-2 border-t border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="font-bold text-zinc-400 uppercase tracking-wider">Add-ons</label>
              <button
                type="button"
                onClick={addAddon}
                className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Addon
              </button>
            </div>
            {addons.map((a, idx) => (
              <div key={idx} className="flex gap-2 mb-2 items-center">
                <input
                  type="text"
                  placeholder="Addon name (e.g. Extra Egg)"
                  value={a.name}
                  onChange={(e) => {
                    const copy = [...addons];
                    copy[idx].name = e.target.value;
                    setAddons(copy);
                  }}
                  className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-white"
                />
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={a.price}
                  onChange={(e) => {
                    const copy = [...addons];
                    copy[idx].price = parseFloat(e.target.value) || 0;
                    setAddons(copy);
                  }}
                  className="w-24 bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-white"
                />
                <button type="button" onClick={() => removeAddon(a.id)} className="text-zinc-500 hover:text-red-400 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6 pt-3 border-t border-zinc-800">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isAvailable}
                onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                className="accent-red-600 rounded"
              />
              <span>🟢 Available</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPopular}
                onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                className="accent-red-600 rounded"
              />
              <span>⭐ Bestseller</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                className="accent-red-600 rounded"
              />
              <span>✨ Featured</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-zinc-700 text-zinc-300 font-bold hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg shadow-red-600/30 disabled:bg-zinc-600"
            >
              {loading ? 'Saving...' : 'Save Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
