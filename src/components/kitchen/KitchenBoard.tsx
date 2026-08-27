'use client';

import React, { useState, useEffect } from 'react';
import { ChefHat, Clock, CheckCircle2, AlertCircle, Utensils, RefreshCw } from 'lucide-react';
import { OrderType, OrderStatus } from '@/types';
import { formatPrice } from '@/lib/utils';
import { WaiterAlertBanner } from '@/components/kitchen/WaiterAlertBanner';

export function KitchenBoard() {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLastUpdated(new Date());
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success) {
        setOrders(data.data);
        setLastUpdated(new Date());
      }
    } catch (e) {
      console.error('Failed to fetch kitchen orders', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    const eventSource = new EventSource('/api/orders/stream');
    eventSource.onmessage = (event) => {
      try {
        const liveOrders = JSON.parse(event.data);
        setOrders(liveOrders);
        setLastUpdated(new Date());
      } catch (e) {
        console.error('SSE parse error', e);
      }
    };

    return () => {
      eventSource.close();
    };
  }, []);

  const updateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );

      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (e) {
      console.error('Failed to update status', e);
      fetchOrders();
    }
  };

  const newOrders = orders.filter((o) => o.status === 'PENDING');
  const preparingOrders = orders.filter((o) => o.status === 'ACCEPTED' || o.status === 'PREPARING');
  const readyOrders = orders.filter((o) => o.status === 'READY');
  const servedOrders = orders.filter((o) => o.status === 'SERVED').slice(0, 5);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      {/* Live Table Alert Banner */}
      <WaiterAlertBanner />

      {/* KDS Header Bar */}
      <header className="bg-zinc-900 border-b border-zinc-800 p-4 sticky top-0 z-30 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/30">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-2">
              KITCHEN DISPLAY SYSTEM
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Live Sync Active" />
            </h1>
            <p className="text-xs text-zinc-400">
              Real-time order queue • Updated {mounted && lastUpdated ? lastUpdated.toLocaleTimeString() : 'Live'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchOrders}
            className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5 border border-zinc-700 transition"
          >
            <RefreshCw className="w-3.5 h-3.5 text-zinc-400" />
            Refresh
          </button>
        </div>
      </header>

      {/* Kanban Board Columns */}
      <div className="flex-1 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-x-auto">
        {/* NEW ORDERS COLUMN */}
        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-3.5 bg-red-950/60 border-b border-red-900/50 flex items-center justify-between">
            <span className="font-extrabold text-sm text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 animate-bounce" />
              NEW ORDERS ({newOrders.length})
            </span>
          </div>

          <div className="p-3 flex-1 overflow-y-auto space-y-3">
            {newOrders.length === 0 ? (
              <div className="text-center py-10 text-zinc-500 text-xs">No pending orders</div>
            ) : (
              newOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-zinc-950 border border-red-900/60 rounded-xl p-3.5 shadow-lg space-y-3 relative overflow-hidden"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-red-400 block">
                        ORDER #{order.orderNumber}
                      </span>
                      <h3 className="text-lg font-extrabold text-white">
                        TABLE {order.tableNumber}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-zinc-400 flex items-center gap-1 bg-zinc-900 px-2 py-1 rounded">
                      <Clock className="w-3 h-3 text-red-400" />
                      {mounted ? new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-800 text-xs">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="py-1.5 flex justify-between">
                        <span className="font-semibold text-zinc-200">
                          {item.quantity}x {item.name}
                          {item.variantName && <span className="text-amber-400 block text-[10px]">({item.variantName})</span>}
                        </span>
                        <span className="text-zinc-400">{formatPrice(item.price)}</span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <div className="bg-amber-950/40 border border-amber-800/40 text-amber-300 text-[11px] p-2 rounded-lg">
                      Note: {order.notes}
                    </div>
                  )}

                  <button
                    onClick={() => updateOrderStatus(order.id, 'PREPARING')}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-md transition"
                  >
                    ACCEPT ORDER 👨‍🍳
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* PREPARING COLUMN */}
        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-3.5 bg-amber-950/60 border-b border-amber-900/50 flex items-center justify-between">
            <span className="font-extrabold text-sm text-amber-400 flex items-center gap-2">
              <ChefHat className="w-4 h-4" />
              PREPARING ({preparingOrders.length})
            </span>
          </div>

          <div className="p-3 flex-1 overflow-y-auto space-y-3">
            {preparingOrders.length === 0 ? (
              <div className="text-center py-10 text-zinc-500 text-xs">Kitchen idle</div>
            ) : (
              preparingOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-zinc-950 border border-amber-900/60 rounded-xl p-3.5 shadow-lg space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-amber-400 block">
                        ORDER #{order.orderNumber}
                      </span>
                      <h3 className="text-lg font-extrabold text-white">
                        TABLE {order.tableNumber}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-zinc-400 flex items-center gap-1 bg-zinc-900 px-2 py-1 rounded">
                      <Clock className="w-3 h-3 text-amber-400" />
                      Cooking
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-800 text-xs">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="py-1.5 flex justify-between">
                        <span className="font-semibold text-zinc-200">
                          {item.quantity}x {item.name}
                          {item.variantName && <span className="text-amber-400 block text-[10px]">({item.variantName})</span>}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => updateOrderStatus(order.id, 'READY')}
                    className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-md transition"
                  >
                    MARK READY ✅
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* READY COLUMN */}
        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden">
          <div className="p-3.5 bg-emerald-950/60 border-b border-emerald-900/50 flex items-center justify-between">
            <span className="font-extrabold text-sm text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              READY TO SERVE ({readyOrders.length})
            </span>
          </div>

          <div className="p-3 flex-1 overflow-y-auto space-y-3">
            {readyOrders.length === 0 ? (
              <div className="text-center py-10 text-zinc-500 text-xs">No orders ready</div>
            ) : (
              readyOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-zinc-950 border border-emerald-900/60 rounded-xl p-3.5 shadow-lg space-y-3 animate-pulse"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-emerald-400 block">
                        ORDER #{order.orderNumber}
                      </span>
                      <h3 className="text-lg font-extrabold text-white">
                        TABLE {order.tableNumber}
                      </h3>
                    </div>
                  </div>

                  <div className="divide-y divide-zinc-800 text-xs">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="py-1.5 flex justify-between">
                        <span className="font-semibold text-zinc-200">
                          {item.quantity}x {item.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => updateOrderStatus(order.id, 'SERVED')}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-md transition"
                  >
                    SERVED 🍽️
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* SERVED / HISTORY COLUMN */}
        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 flex flex-col overflow-hidden hidden lg:flex">
          <div className="p-3.5 bg-zinc-800/60 border-b border-zinc-700/50 flex items-center justify-between">
            <span className="font-extrabold text-sm text-zinc-400 flex items-center gap-2">
              <Utensils className="w-4 h-4" />
              RECENTLY SERVED
            </span>
          </div>

          <div className="p-3 flex-1 overflow-y-auto space-y-2 opacity-60">
            {servedOrders.length === 0 ? (
              <div className="text-center py-10 text-zinc-500 text-xs">No served history yet</div>
            ) : (
              servedOrders.map((order) => (
                <div key={order.id} className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 text-xs">
                  <div className="flex justify-between font-bold text-zinc-300">
                    <span>ORDER #{order.orderNumber}</span>
                    <span>TABLE {order.tableNumber}</span>
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    {order.items.length} items • Served
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
