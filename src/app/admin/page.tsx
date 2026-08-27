'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ShoppingBag, IndianRupee, UtensilsCrossed, AlertTriangle, TrendingUp, Eye, Star, Plus } from 'lucide-react';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setAnalytics(data.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Admin Dashboard Overview
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Real-time performance metrics and store status
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                href="/admin/menu"
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" /> Add Food Item
              </Link>
            </div>
          </div>

          {/* KPI Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-400 block mb-1">Today's Orders</span>
                <span className="text-2xl font-extrabold text-white">
                  {analytics?.totalOrdersCount ?? '...'}
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-400 block mb-1">Total Revenue</span>
                <span className="text-2xl font-extrabold text-emerald-400">
                  {analytics ? formatPrice(analytics.totalRevenue) : '...'}
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <IndianRupee className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-400 block mb-1">Active Items</span>
                <span className="text-2xl font-extrabold text-white">
                  {analytics?.activeItemsCount ?? '...'}
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-400 block mb-1">Unavailable Items</span>
                <span className="text-2xl font-extrabold text-red-400">
                  {analytics?.unavailableItemsCount ?? '...'}
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Performance Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Most Ordered */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  Most Ordered Dishes
                </h3>
                <Link href="/admin/analytics" className="text-xs text-red-400 hover:underline">
                  View All
                </Link>
              </div>

              <div className="divide-y divide-zinc-800">
                {analytics?.mostOrdered?.map((item: any, idx: number) => (
                  <div key={item.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-zinc-500 font-bold w-4">
                        #{idx + 1}
                      </span>
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <span className="font-bold text-xs text-zinc-200 block">{item.name}</span>
                        <span className="text-[11px] text-zinc-400">{formatPrice(item.price)}</span>
                      </div>
                    </div>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-extrabold px-2.5 py-1 rounded-full">
                      {item.ordersCount} orders
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Viewed */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                  <Eye className="w-4 h-4 text-blue-400" />
                  Most Viewed Dishes
                </h3>
                <Link href="/admin/analytics" className="text-xs text-red-400 hover:underline">
                  View All
                </Link>
              </div>

              <div className="divide-y divide-zinc-800">
                {analytics?.mostViewed?.map((item: any, idx: number) => (
                  <div key={item.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-zinc-500 font-bold w-4">
                        #{idx + 1}
                      </span>
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <span className="font-bold text-xs text-zinc-200 block">{item.name}</span>
                        <span className="text-[11px] text-zinc-400">{formatPrice(item.price)}</span>
                      </div>
                    </div>
                    <span className="bg-blue-950 text-blue-400 border border-blue-800 text-xs font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {item.viewsCount} views
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
