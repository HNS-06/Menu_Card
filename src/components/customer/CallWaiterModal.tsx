'use client';

import React, { useState } from 'react';
import { BellRing, X, Droplets, Receipt, Utensils, UserCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CallWaiterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CallWaiterModal({ isOpen, onClose }: CallWaiterModalProps) {
  const { tableNumber } = useCart();
  const [loading, setLoading] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  if (!isOpen) return null;

  const handleRequest = async (requestType: string) => {
    if (!tableNumber) {
      alert('Table number is required to call waiter');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tableNumber, requestType }),
      });

      if (res.ok) {
        setSentSuccess(true);
        setTimeout(() => {
          setSentSuccess(false);
          onClose();
        }, 2000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full sm:max-w-md bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col p-5">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center">
              <BellRing className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-zinc-900 dark:text-zinc-100">
                Call Waiter / Table Assistance
              </h2>
              <p className="text-xs text-zinc-400">
                {tableNumber ? `Notify staff for Table ${tableNumber}` : 'Select your table request'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
            <X className="w-4 h-4 text-zinc-500" />
          </button>
        </div>

        {sentSuccess ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-zinc-100">
              Request Sent!
            </h3>
            <p className="text-xs text-zinc-500">
              Staff has been notified and will arrive at Table {tableNumber} shortly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 my-2">
            {[
              { type: 'WATER', label: 'Bring Drinking Water', icon: Droplets, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800' },
              { type: 'BILL', label: 'Request Final Bill', icon: Receipt, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800' },
              { type: 'CUTLERY', label: 'Extra Cutlery & Napkins', icon: Utensils, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800' },
              { type: 'STAFF', label: 'Call Staff to Table', icon: UserCheck, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800' },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.type}
                  disabled={loading}
                  onClick={() => handleRequest(item.type)}
                  className={`p-4 rounded-2xl border flex flex-col items-center justify-center text-center gap-2 transition-all hover:scale-105 active:scale-95 ${item.color}`}
                >
                  <IconComp className="w-6 h-6" />
                  <span className="font-bold text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
