'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

export function FloatingCart({ currency = '₹' }: { currency?: string }) {
  const { totalItemCount, totalAmount, tableNumber } = useCart();

  if (totalItemCount === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 max-w-lg mx-auto animate-in slide-in-from-bottom duration-300">
      <Link
        href="/cart"
        className="w-full bg-red-600 hover:bg-red-700 text-white p-3.5 rounded-2xl shadow-xl shadow-red-600/30 flex items-center justify-between transition-all active:scale-[0.99] border border-red-500"
      >
        <div className="flex items-center gap-3">
          <div className="relative bg-white/20 p-2.5 rounded-xl backdrop-blur-md">
            <ShoppingBag className="w-5 h-5 text-white" />
            <span className="absolute -top-1.5 -right-1.5 bg-white text-red-600 text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow">
              {totalItemCount}
            </span>
          </div>

          <div>
            <div className="text-xs font-medium text-red-100 flex items-center gap-1.5">
              <span>{totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} in order</span>
              {tableNumber && (
                <span className="bg-white/20 text-white px-1.5 py-0.5 rounded text-[10px] font-bold">
                  TABLE {tableNumber}
                </span>
              )}
            </div>
            <div className="text-base font-extrabold text-white">
              {formatPrice(totalAmount, currency)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 font-bold text-sm bg-white/10 px-3.5 py-2 rounded-xl border border-white/20 backdrop-blur-sm">
          <span>View Cart</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </Link>
    </div>
  );
}
