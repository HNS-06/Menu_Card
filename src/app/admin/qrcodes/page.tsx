'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { QrCode, Plus } from 'lucide-react';

const QRCodeCard = dynamic(
  () => import('@/components/admin/QRCodeCard').then((mod) => mod.QRCodeCard),
  { ssr: false }
);

export default function AdminQRCodesPage() {
  const [tables, setTables] = useState<any[]>([]);
  const [newTableNum, setNewTableNum] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTables = async () => {
    try {
      const res = await fetch('/api/tables');
      const data = await res.json();
      if (data.success) setTables(data.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const handleAddTable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableNum) return;
    setLoading(true);
    try {
      const res = await fetch('/api/tables', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: newTableNum }),
      });
      if (res.ok) {
        setNewTableNum('');
        fetchTables();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <QrCode className="w-6 h-6 text-red-500" />
                Table QR Code Generator System
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Print or download high-resolution QR codes for each restaurant table
              </p>
            </div>

            <form onSubmit={handleAddTable} className="flex gap-2">
              <input
                type="number"
                placeholder="Table #"
                value={newTableNum}
                onChange={(e) => setNewTableNum(e.target.value)}
                className="w-24 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1 transition"
              >
                <Plus className="w-4 h-4" /> Add Table
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tables.map((table) => (
              <QRCodeCard
                key={table.id}
                tableNumber={table.number}
                sessionCode={table.sessionCode}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
