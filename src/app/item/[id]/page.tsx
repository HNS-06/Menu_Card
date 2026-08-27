'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FoodItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { ArrowLeft, Star, Flame, Clock, Plus, Minus, Info, ShieldAlert, Check } from 'lucide-react';
import Link from 'next/link';

export default function SingleItemPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [item, setItem] = useState<FoodItemType | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [selectedAddons, setSelectedAddons] = useState<any[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`/api/items/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setItem(data.data);
          if (data.data.variants && data.data.variants.length > 0) {
            setSelectedVariant(data.data.variants[0]);
          }
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-xl font-bold mb-2">Item Not Found</h1>
        <Link href="/menu" className="px-4 py-2 bg-red-600 rounded-xl text-xs font-bold">
          Back to Menu
        </Link>
      </div>
    );
  }

  const basePrice = selectedVariant ? selectedVariant.price : item.price;
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const itemUnitPrice = basePrice + addonsTotal;
  const totalItemPrice = itemUnitPrice * quantity;

  const handleAdd = () => {
    addToCart(item, quantity, selectedVariant, selectedAddons);
    router.push('/cart');
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans text-zinc-900 dark:text-zinc-100">
      {/* Top Header Image */}
      <div className="relative h-72 sm:h-96 w-full bg-zinc-900">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md border border-white/20 hover:bg-black/80"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center gap-2 mb-1">
            {item.dietaryType === 'VEG' && <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">🌱 Veg</span>}
            {item.dietaryType === 'NON_VEG' && <span className="bg-red-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">🍗 Non-Veg</span>}
            {item.spiceLevel !== 'NONE' && <span className="bg-amber-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">🌶 {item.spiceLevel}</span>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold drop-shadow">{item.name}</h1>
        </div>
      </div>

      {/* Item Body */}
      <main className="max-w-2xl mx-auto p-4 space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold text-red-600">{formatPrice(item.price)}</span>
            <span className="flex items-center gap-1 font-bold text-amber-500 text-sm bg-amber-50 dark:bg-amber-950/40 px-2 py-1 rounded-lg">
              <Star className="w-4 h-4 fill-amber-400" />
              {item.rating} (Customer Favorite)
            </span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Variants */}
        {item.variants && item.variants.length > 0 && (
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Portion Options</label>
            {item.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                className={`w-full p-3 rounded-2xl border text-xs font-bold flex justify-between ${
                  selectedVariant?.id === v.id ? 'border-red-600 bg-red-50 dark:bg-red-950/30 text-red-600' : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <span>{v.name}</span>
                <span>{formatPrice(v.price)}</span>
              </button>
            ))}
          </div>
        )}

        {/* Ingredients */}
        {item.ingredients && item.ingredients.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-2xl">
            <span className="font-bold text-xs block mb-1 text-zinc-700 dark:text-zinc-300">Ingredients</span>
            <p className="text-xs text-zinc-500">{item.ingredients.join(', ')}</p>
          </div>
        )}
      </main>

      {/* Footer Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 max-w-2xl mx-auto z-40">
        <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-xl">
          <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-700 font-bold">
            <Minus className="w-4 h-4 mx-auto" />
          </button>
          <span className="font-bold text-sm">{quantity}</span>
          <button onClick={() => setQuantity((q) => q + 1)} className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-700 font-bold">
            <Plus className="w-4 h-4 mx-auto" />
          </button>
        </div>

        <button
          onClick={handleAdd}
          className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm rounded-xl flex items-center justify-between px-4 shadow-lg shadow-red-600/30"
        >
          <span>Add to Order</span>
          <span>{formatPrice(totalItemPrice)}</span>
        </button>
      </div>
    </div>
  );
}
