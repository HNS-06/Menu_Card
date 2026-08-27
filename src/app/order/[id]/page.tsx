'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { OrderType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { CheckCircle2, Clock, Utensils, ChefHat, ArrowLeft, AlertCircle, Printer } from 'lucide-react';
import { ReceiptPrintModal } from '@/components/customer/ReceiptPrintModal';

export default function OrderTrackerPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<OrderType | null>(null);
  const [loading, setLoading] = useState(true);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/orders/${params.id}`);
      const data = await res.json();
      if (data.success) setOrder(data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();

    const eventSource = new EventSource('/api/orders/stream');
    eventSource.onmessage = (e) => {
      try {
        const liveOrders: OrderType[] = JSON.parse(e.data);
        const match = liveOrders.find((o) => o.id === params.id);
        if (match) setOrder(match);
      } catch (err) {}
    };

    return () => eventSource.close();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs text-zinc-400">Loading order tracker...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
        <h1 className="text-xl font-bold mb-1">Order Not Found</h1>
        <Link href="/menu" className="mt-4 px-4 py-2 bg-red-600 rounded-xl text-xs font-bold">
          Back to Menu
        </Link>
      </div>
    );
  }

  const steps = [
    { key: 'PENDING', label: 'Order Received', icon: CheckCircle2 },
    { key: 'ACCEPTED', label: 'Order Accepted', icon: CheckCircle2 },
    { key: 'PREPARING', label: 'Preparing in Kitchen', icon: ChefHat },
    { key: 'READY', label: 'Ready to Serve', icon: Utensils },
    { key: 'SERVED', label: 'Served to Table', icon: CheckCircle2 },
  ];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 0;
      case 'ACCEPTED':
        return 1;
      case 'PREPARING':
        return 2;
      case 'READY':
        return 3;
      case 'SERVED':
        return 4;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(order.status);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans text-zinc-900 dark:text-zinc-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link
            href="/menu"
            className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:text-red-600"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Menu
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsReceiptOpen(true)}
              className="px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-bold flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-700"
            >
              <Printer className="w-3.5 h-3.5" />
              Receipt
            </button>
            <span className="bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full animate-pulse">
              LIVE TRACKER
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Order Header Card */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm text-center space-y-2">
          <span className="text-xs font-bold text-red-600 uppercase tracking-widest block">
            ORDER STATUS TRACKER
          </span>
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
            ORDER #{order.orderNumber}
          </h1>
          <div className="flex items-center justify-center gap-3 text-xs font-extrabold text-zinc-500">
            <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700">
              TABLE {order.tableNumber}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              {mounted ? new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
            </span>
          </div>
        </div>

        {/* Live Stepper Progression */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-6">
          <h2 className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100 mb-4">
            Order Progress
          </h2>

          <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
            {steps.map((step, idx) => {
              const isDone = idx <= currentIndex;
              const isCurrent = idx === currentIndex;

              return (
                <div key={step.key} className="relative flex items-center gap-4">
                  <div
                    className={`absolute -left-6 w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold transition-all ${
                      isCurrent
                        ? 'bg-red-600 text-white ring-4 ring-red-100 dark:ring-red-950 scale-125 shadow-lg'
                        : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {isDone ? '✓' : idx + 1}
                  </div>

                  <div>
                    <h3
                      className={`font-bold text-sm ${
                        isCurrent
                          ? 'text-red-600 dark:text-red-400 font-black text-base'
                          : isDone
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-400'
                      }`}
                    >
                      {step.label}
                    </h3>
                    {isCurrent && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 animate-pulse">
                        {step.key === 'PENDING' && 'Waiting for kitchen to accept...'}
                        {step.key === 'PREPARING' && 'Chef is crafting your meal now...'}
                        {step.key === 'READY' && 'Your order is ready to serve!'}
                        {step.key === 'SERVED' && 'Enjoy your meal!'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ordered Items Summary */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-3">
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100">
            Order Items
          </h3>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-2.5 flex justify-between">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  {item.quantity}x {item.name}
                  {item.variantName && (
                    <span className="text-zinc-400 block text-[10px]">({item.variantName})</span>
                  )}
                </span>
                <span className="font-extrabold text-zinc-900 dark:text-zinc-100">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-sm font-extrabold pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <span>Total Paid Amount</span>
            <span className="text-red-600">{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      </main>

      {/* Digital Printable Receipt Modal */}
      <ReceiptPrintModal
        order={order}
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
      />
    </div>
  );
}
