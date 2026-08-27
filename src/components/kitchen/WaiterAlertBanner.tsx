'use client';

import React, { useEffect, useState } from 'react';
import { BellRing, Check, Droplets, Receipt, Utensils, UserCheck } from 'lucide-react';

export function WaiterAlertBanner() {
  const [alerts, setAlerts] = useState<any[]>([]);

  const fetchAlerts = async () => {
    try {
      const res = await fetch('/api/alerts');
      const data = await res.json();
      if (data.success) setAlerts(data.data);
    } catch (e) {}
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 4000);
    return () => clearInterval(interval);
  }, []);

  const resolveAlert = async (alertId: string) => {
    try {
      setAlerts((prev) => prev.filter((a) => a.id !== alertId));
      await fetch('/api/alerts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertId }),
      });
    } catch (e) {}
  };

  if (alerts.length === 0) return null;

  return (
    <div className="bg-red-600 text-white px-4 py-3 border-b border-red-700 shadow-xl flex items-center justify-between gap-4 animate-pulse z-40">
      <div className="flex items-center gap-3 overflow-x-auto">
        <div className="w-8 h-8 rounded-full bg-white text-red-600 flex items-center justify-center font-bold shrink-0">
          <BellRing className="w-4 h-4 animate-bounce" />
        </div>
        <div className="flex items-center gap-3">
          <span className="font-black text-xs uppercase tracking-wider bg-black/30 px-2 py-1 rounded">
            TABLE ALERTS ({alerts.length})
          </span>
          {alerts.map((a) => (
            <div key={a.id} className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-xl text-xs font-extrabold border border-white/20">
              <span>
                TABLE {a.tableNumber}:{' '}
                {a.requestType === 'WATER' && '💧 Water Request'}
                {a.requestType === 'BILL' && '🧾 Bill Request'}
                {a.requestType === 'CUTLERY' && '🥢 Cutlery Request'}
                {a.requestType === 'STAFF' && '👨‍🍳 Assistance Requested'}
              </span>
              <button
                onClick={() => resolveAlert(a.id)}
                className="bg-white text-red-600 hover:bg-zinc-100 p-1 rounded-full text-[10px] font-black"
                title="Mark Attended"
              >
                <Check className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
