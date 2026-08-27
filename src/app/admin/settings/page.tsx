'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ThemeSelector } from '@/components/admin/ThemeSelector';
import { Settings, Save, Check } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    name: 'The Royal Feast',
    logo: '',
    coverImage: '',
    description: '',
    phone: '',
    address: '',
    openingHours: '',
    currency: '₹',
    taxRate: '5.0',
    serviceCharge: '0.0',
    theme: 'classic',
  });
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setSettings({
            name: data.data.name || '',
            logo: data.data.logo || '',
            coverImage: data.data.coverImage || '',
            description: data.data.description || '',
            phone: data.data.phone || '',
            address: data.data.address || '',
            openingHours: data.data.openingHours || '',
            currency: data.data.currency || '₹',
            taxRate: String(data.data.taxRate || '5.0'),
            serviceCharge: String(data.data.serviceCharge || '0.0'),
            theme: data.data.theme || 'classic',
          });
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSuccessMsg(true);
        setTimeout(() => setSuccessMsg(false), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <AdminSidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="border-b border-zinc-800 pb-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <Settings className="w-6 h-6 text-red-500" />
                Restaurant Settings & Theme Customization
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Customize brand profile, tax settings, and select live customer menu themes
              </p>
            </div>

            {successMsg && (
              <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Settings Saved!
              </span>
            )}
          </div>

          {/* Theme Selector */}
          <ThemeSelector />

          {/* Settings Form */}
          <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4 text-xs shadow-lg">
            <h2 className="font-extrabold text-sm text-white mb-2">Restaurant Profile Information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-zinc-400 block mb-1">Restaurant Name</label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-400 block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Description / Tagline</label>
              <textarea
                rows={2}
                value={settings.description}
                onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
              />
            </div>

            <div>
              <label className="font-bold text-zinc-400 block mb-1">Address</label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-zinc-400 block mb-1">Logo URL</label>
                <input
                  type="text"
                  value={settings.logo}
                  onChange={(e) => setSettings({ ...settings, logo: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-400 block mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={settings.coverImage}
                  onChange={(e) => setSettings({ ...settings, coverImage: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-zinc-800">
              <div>
                <label className="font-bold text-zinc-400 block mb-1">Currency Symbol</label>
                <input
                  type="text"
                  value={settings.currency}
                  onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-400 block mb-1">GST / Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={settings.taxRate}
                  onChange={(e) => setSettings({ ...settings, taxRate: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-400 block mb-1">Opening Hours</label>
                <input
                  type="text"
                  value={settings.openingHours}
                  onChange={(e) => setSettings({ ...settings, openingHours: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg shadow-red-600/30 flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving Changes...' : 'Save Restaurant Settings'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
