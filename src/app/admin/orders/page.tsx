'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { OrderType, OrderStatus } from '@/types';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart, Clock, CheckCircle, RefreshCw } from 'lucide-react';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderType[]>([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success) setOrders(data.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchOrders();

    const es = new EventSource('/api/orders/stream');
    es.onmessage = (e) => {
      try {
        setOrders(JSON.parse(e.data));
      } catch (err) {}
    };
    return () => es.close();
  }, []);

  const updateStatus = async (id: string, status: OrderStatus) => {
    try {
      await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchOrders();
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
                <ShoppingCart className="w-6 h-6 text-red-500" />
                Live Order Management
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Monitor live table orders and update kitchen pipeline
              </p>
            </div>

            <button
              onClick={fetchOrders}
              className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold flex items-center gap-1.5 hover:bg-zinc-800"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-lg flex flex-col md:flex-row justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-red-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-full">
                      ORDER #{order.orderNumber}
                    </span>
                    <span className="font-extrabold text-base text-white">
                      TABLE {order.tableNumber}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {new Date(order.createdAt).toLocaleTimeString()}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-zinc-300">
                    {order.items.map((i, idx) => (
                      <div key={idx} className="flex gap-2">
                        <span className="font-bold text-red-400">{i.quantity}x</span>
                        <span>{i.name}</span>
                        {i.variantName && <span className="text-zinc-500">({i.variantName})</span>}
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <p className="text-[11px] text-amber-400 mt-2 bg-amber-950/40 p-2 rounded-lg border border-amber-900/50">
                      Note: {order.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col justify-between items-end gap-3 border-t md:border-t-0 md:border-l border-zinc-800 pt-3 md:pt-0 md:pl-5">
                  <div className="text-right">
                    <span className="text-xs text-zinc-400 block">Total Amount</span>
                    <span className="text-xl font-extrabold text-emerald-400">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                      className="bg-zinc-800 border border-zinc-700 text-white text-xs font-bold rounded-xl p-2 focus:outline-none"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="ACCEPTED">ACCEPTED</option>
                      <option value="PREPARING">PREPARING</option>
                      <option value="READY">READY</option>
                      <option value="SERVED">SERVED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
