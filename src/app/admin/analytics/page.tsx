'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { BarChart3, TrendingUp, Eye, Utensils } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/analytics')
      .then((res) => res.json())
      .then((d) => {
        if (d.success) setData(d.data);
      });
  }, []);

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="border-b border-zinc-800 pb-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-red-500" />
              Menu Analytics & Business Insights
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Analyze customer dish views, ordering patterns, and revenue trends
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Most Ordered */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-lg">
              <h2 className="font-bold text-sm text-white flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Top 5 Most Ordered Food Items
              </h2>
              <div className="space-y-3">
                {data?.mostOrdered?.map((item: any, i: number) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-zinc-950 rounded-2xl border border-zinc-800">
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-xs text-zinc-500">#{i + 1}</span>
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <span className="font-bold text-xs text-white block">{item.name}</span>
                        <span className="text-[11px] text-zinc-400">{formatPrice(item.price)}</span>
                      </div>
                    </div>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full">
                      {item.ordersCount} orders
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-lg">
              <h2 className="font-bold text-sm text-white flex items-center gap-2 mb-4">
                <Utensils className="w-4 h-4 text-amber-400" />
                Dishes Count Per Category
              </h2>
              <div className="space-y-3">
                {data?.categoryStats?.map((cat: any) => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-zinc-300">
                      <span>{cat.name}</span>
                      <span>{cat.count} items</span>
                    </div>
                    <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden border border-zinc-800">
                      <div
                        className="bg-red-600 h-full rounded-full transition-all"
                        style={{ width: `${Math.min(100, (cat.count / 15) * 100)}%` }}
                      />
                    </div>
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
