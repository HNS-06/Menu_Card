'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Users, CheckCircle2, Phone, User, Mail, Sparkles } from 'lucide-react';

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:30',
    guestsCount: '2',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setConfirmed(data.data);
      } else {
        alert(data.error || 'Failed to reserve table');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans text-zinc-900 dark:text-zinc-100">
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/menu" className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:text-red-600">
            <ArrowLeft className="w-4 h-4" /> Back to Menu
          </Link>
          <span className="bg-amber-500 text-black font-extrabold text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Table Reservation
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {confirmed ? (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 text-center space-y-4 shadow-xl">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
            <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">Table Reservation Confirmed!</h1>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              We look forward to welcoming you, **{confirmed.customerName}**! Your table for **{confirmed.guestsCount} guests** is reserved.
            </p>

            <div className="bg-zinc-100 dark:bg-zinc-800/60 p-4 rounded-2xl text-xs space-y-2 max-w-xs mx-auto text-left border border-zinc-200 dark:border-zinc-700 font-mono">
              <div>DATE: {confirmed.date}</div>
              <div>TIME: {confirmed.time}</div>
              <div>GUESTS: {confirmed.guestsCount} Persons</div>
              <div>PHONE: {confirmed.phone}</div>
            </div>

            <Link href="/menu" className="inline-block px-6 py-3 bg-red-600 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-red-600/30">
              Explore Menu Ahead of Time
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div>
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-100">Reserve a Dining Table</h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Book your table online for fine dining experience at The Royal Feast</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">Date *</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">Time Slot *</label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                >
                  <option value="12:30">12:30 PM (Lunch)</option>
                  <option value="13:30">01:30 PM (Lunch)</option>
                  <option value="19:00">07:00 PM (Dinner)</option>
                  <option value="19:30">07:30 PM (Dinner)</option>
                  <option value="20:30">08:30 PM (Dinner)</option>
                  <option value="21:30">09:30 PM (Late Dinner)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">Party Size *</label>
                <select
                  value={formData.guestsCount}
                  onChange={(e) => setFormData({ ...formData, guestsCount: e.target.value })}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="4">4 Persons</option>
                  <option value="6">6 Persons</option>
                  <option value="8">8 Persons</option>
                  <option value="12">12 Persons (Family)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1">Special Occasion / Request</label>
              <textarea
                rows={2}
                placeholder="e.g. Birthday celebration, window seat requested..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl p-3 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-red-600/30"
            >
              {loading ? 'Confirming Reservation...' : 'Confirm Table Booking'}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
