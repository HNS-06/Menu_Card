'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { ArrowLeft, Trash2, Plus, Minus, Utensils, Tag, Check, ChefHat } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    tableNumber,
    setTableNumber,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalAmount,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [couponError, setCouponError] = useState('');
  const [loading, setLoading] = useState(false);

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const taxableAmount = Math.max(0, totalAmount - discountAmount);
  const taxAmount = Math.round(taxableAmount * 0.05); // 5% GST
  const grandTotal = taxableAmount + taxAmount;

  const handleApplyCoupon = async () => {
    setCouponError('');
    if (!promoCode) return;

    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoCode, orderAmount: totalAmount }),
      });
      const data = await res.json();
      if (data.success) {
        setAppliedCoupon(data.data);
      } else {
        setCouponError(data.error);
        setAppliedCoupon(null);
      }
    } catch (e) {
      setCouponError('Failed to apply coupon');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableNumber) {
      alert('Please enter your table number to place order');
      return;
    }
    if (cart.length === 0) return;

    setLoading(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber,
          customerName: customerName || 'Guest',
          notes,
          items: cart,
          discount: discountAmount,
          couponCode: appliedCoupon ? appliedCoupon.code : null,
        }),
      });

      const data = await res.json();
      if (data.success) {
        clearCart();
        router.push(`/order/${data.data.id}`);
      } else {
        alert(data.error || 'Failed to place order');
      }
    } catch (err) {
      console.error('Order error', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-28 font-sans text-zinc-900 dark:text-zinc-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/menu"
              className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-extrabold text-lg">Your Order Cart</h1>
              <p className="text-xs text-zinc-400">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} ready for kitchen
              </p>
            </div>
          </div>

          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs text-red-600 font-bold hover:underline"
            >
              Clear Cart
            </button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 flex items-center justify-center mx-auto">
              <Utensils className="w-8 h-8" />
            </div>
            <h2 className="font-extrabold text-lg">Your Cart is Empty</h2>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto">
              Scan table QR code or explore our delicious menu to add dishes.
            </p>
            <Link
              href="/menu"
              className="inline-block px-6 py-3 bg-red-600 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-red-600/30"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            {/* Table Identification Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                  Table Identification
                </span>
                <span className="bg-red-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  REQUIRED
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">
                    Table Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 05"
                    value={tableNumber || ''}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-sm font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alex"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Selected Dishes
              </span>

              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {cart.map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-2xl object-cover bg-zinc-100 dark:bg-zinc-800 shrink-0"
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100">
                          {item.name}
                        </h4>
                        {item.selectedVariant && (
                          <span className="text-[11px] text-amber-600 dark:text-amber-400 font-bold block">
                            Option: {item.selectedVariant.name}
                          </span>
                        )}
                        {item.selectedAddons.length > 0 && (
                          <span className="text-[10px] text-zinc-400 block">
                            Addons: {item.selectedAddons.map((a) => a.name).join(', ')}
                          </span>
                        )}
                        <span className="text-xs font-extrabold text-red-600 mt-1 block">
                          {formatPrice(item.totalItemPrice)}
                        </span>
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 flex items-center justify-center font-bold shadow-sm"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-extrabold text-xs text-zinc-900 dark:text-zinc-100 w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 flex items-center justify-center font-bold shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Coupon Box */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-3">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-amber-500" />
                Promo Coupon & Discount
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Try ROYAL20 or WELCOME50"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  className="flex-1 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs rounded-xl shadow hover:bg-red-600 hover:text-white transition"
                >
                  Apply
                </button>
              </div>

              {appliedCoupon && (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-2.5 rounded-xl flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-300">
                  <span className="font-bold flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    Coupon '{appliedCoupon.code}' Applied!
                  </span>
                  <span className="font-extrabold">-{formatPrice(appliedCoupon.discountAmount)}</span>
                </div>
              )}

              {couponError && (
                <p className="text-xs text-red-500 font-bold">{couponError}</p>
              )}
            </div>

            {/* Kitchen Instructions / Notes */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-sm">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                Special Kitchen Instructions
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Less spicy biriyani, extra napkins, serve beverages first..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl p-3 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Price Summary Breakdown */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-2 text-xs">
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>Subtotal</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount Applied</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>GST (5%)</span>
                <span>{formatPrice(taxAmount)}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-zinc-900 dark:text-zinc-100 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span>Total Payable</span>
                <span className="text-red-600 text-base">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={loading || !tableNumber}
              className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-zinc-400 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <ChefHat className="w-5 h-5 text-white" />
              <span>{loading ? 'Sending Order to Kitchen...' : `SEND ORDER TO KITCHEN • ${formatPrice(grandTotal)}`}</span>
            </button>
          </>
        )}
      </main>
    </div>
  );
}
