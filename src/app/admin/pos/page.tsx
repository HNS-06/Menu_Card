'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { FoodItemType, CartItem } from '@/types';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart, Plus, Minus, Trash2, Printer, CheckCircle2, Search } from 'lucide-react';

export default function AdminPOSTerminalPage() {
  const [items, setItems] = useState<FoodItemType[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState('01');
  const [orderType, setOrderType] = useState<'DINE_IN' | 'TAKEAWAY'>('DINE_IN');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastOrder, setLastOrder] = useState<any>(null);

  useEffect(() => {
    fetch('/api/items')
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setItems(d.data);
      });
  }, []);

  const addToPOS = (item: FoodItemType) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.foodItemId === item.id);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx].quantity += 1;
        copy[idx].totalItemPrice = copy[idx].quantity * item.price;
        return copy;
      }
      return [
        ...prev,
        {
          id: `${item.id}-${Date.now()}`,
          foodItemId: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1,
          selectedAddons: [],
          totalItemPrice: item.price,
        },
      ];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQty = i.quantity + delta;
            if (newQty <= 0) return null;
            return { ...i, quantity: newQty, totalItemPrice: newQty * i.price };
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const subtotal = cart.reduce((sum, i) => sum + i.totalItemPrice, 0);
  const taxAmount = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + taxAmount;

  const handleCheckoutPOS = async () => {
    if (cart.length === 0) return;
    setLoading(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber: orderType === 'TAKEAWAY' ? 'TAK-01' : tableNumber,
          customerName: orderType === 'TAKEAWAY' ? 'Takeaway Customer' : `Table ${tableNumber}`,
          notes: `POS Cashier Counter Order (${orderType})`,
          items: cart,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setLastOrder(data.data);
        setCart([]);
        setTimeout(() => window.print(), 500);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto flex flex-col lg:flex-row gap-6">
        {/* Left Side: Items Selector Grid */}
        <div className="flex-1 space-y-4">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-red-500" />
              POS Cashier Counter Terminal
            </h1>

            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search dish..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-800 text-white rounded-xl text-xs focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => addToPOS(item)}
                className="bg-zinc-900 border border-zinc-800 hover:border-red-600 rounded-2xl p-2.5 cursor-pointer flex flex-col justify-between transition-all hover:scale-105"
              >
                <img src={item.image} alt={item.name} className="w-full h-24 object-cover rounded-xl mb-2" />
                <div>
                  <h4 className="font-bold text-xs text-white truncate">{item.name}</h4>
                  <span className="font-extrabold text-xs text-red-400 block mt-0.5">{formatPrice(item.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: POS Cart & Checkout */}
        <div className="w-full lg:w-96 bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col justify-between shadow-2xl h-fit">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="font-extrabold text-sm text-white">Current POS Ticket</h3>
              <div className="flex gap-1 bg-zinc-800 p-1 rounded-xl">
                <button
                  onClick={() => setOrderType('DINE_IN')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${orderType === 'DINE_IN' ? 'bg-red-600 text-white' : 'text-zinc-400'}`}
                >
                  Dine-In
                </button>
                <button
                  onClick={() => setOrderType('TAKEAWAY')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${orderType === 'TAKEAWAY' ? 'bg-red-600 text-white' : 'text-zinc-400'}`}
                >
                  Takeaway
                </button>
              </div>
            </div>

            {orderType === 'DINE_IN' && (
              <div className="flex items-center justify-between text-xs bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                <span className="font-bold text-zinc-400">Select Table #:</span>
                <input
                  type="text"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="w-16 bg-zinc-800 border border-zinc-700 text-white rounded-lg px-2 py-1 text-center font-bold"
                />
              </div>
            )}

            <div className="divide-y divide-zinc-800 max-h-64 overflow-y-auto space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="pt-2 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-white block">{item.name}</span>
                    <span className="text-[11px] text-zinc-400">{formatPrice(item.price)} each</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 bg-zinc-800 rounded font-bold text-zinc-300">-</button>
                    <span className="font-bold text-white">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 bg-zinc-800 rounded font-bold text-zinc-300">+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 space-y-2 text-xs">
            <div className="flex justify-between text-zinc-400"><span>Subtotal:</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-zinc-400"><span>GST Tax (5%):</span><span>{formatPrice(taxAmount)}</span></div>
            <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-zinc-800">
              <span>Grand Total:</span>
              <span className="text-red-500">{formatPrice(grandTotal)}</span>
            </div>

            <button
              onClick={handleCheckoutPOS}
              disabled={loading || cart.length === 0}
              className="w-full py-3.5 bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Checkout & Print Invoice</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
