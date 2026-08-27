'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { Calendar, Clock, Users, Check, X, Phone, Mail } from 'lucide-react';

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<any[]>([]);

  const fetchReservations = async () => {
    try {
      const res = await fetch('/api/reservations');
      const data = await res.json();
      if (data.success) setReservations(data.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateReservationStatus = async (reservationId: string, status: string) => {
    try {
      await fetch('/api/reservations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reservationId, status }),
      });
      fetchReservations();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="border-b border-zinc-800 pb-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Calendar className="w-6 h-6 text-amber-500" />
              Table Reservations Management
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              View and manage incoming online table bookings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reservations.map((res) => (
              <div key={res.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-lg space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-extrabold text-sm text-white">{res.customerName}</h3>
                    <span className="text-xs text-zinc-400 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-red-400" /> {res.phone}
                    </span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                    res.status === 'CONFIRMED' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-400 border border-red-800'
                  }`}>
                    {res.status}
                  </span>
                </div>

                <div className="bg-zinc-950 p-3 rounded-2xl text-xs space-y-1.5 border border-zinc-800 font-mono">
                  <div className="flex justify-between"><span>DATE:</span><span className="font-bold text-amber-400">{res.date}</span></div>
                  <div className="flex justify-between"><span>TIME:</span><span className="font-bold text-amber-400">{res.time}</span></div>
                  <div className="flex justify-between"><span>GUESTS:</span><span className="font-bold text-white">{res.guestsCount} Persons</span></div>
                </div>

                {res.notes && (
                  <p className="text-[11px] text-zinc-400 italic bg-zinc-800/40 p-2 rounded-xl border border-zinc-700/40">
                    Note: {res.notes}
                  </p>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => updateReservationStatus(res.id, 'CONFIRMED')}
                    className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Confirm
                  </button>
                  <button
                    onClick={() => updateReservationStatus(res.id, 'CANCELLED')}
                    className="py-2 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 font-bold text-xs rounded-xl flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
