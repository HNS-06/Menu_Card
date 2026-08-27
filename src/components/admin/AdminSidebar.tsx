'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UtensilsCrossed, QrCode, ShoppingCart, BarChart3, Settings, ChefHat, ArrowLeft, DownloadCloud, Monitor, Calendar } from 'lucide-react';

export function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Menu Items', href: '/admin/menu', icon: UtensilsCrossed },
    { label: 'Live Orders', href: '/admin/orders', icon: ShoppingCart },
    { label: 'POS Terminal', href: '/admin/pos', icon: Monitor },
    { label: 'Table QR Codes', href: '/admin/qrcodes', icon: QrCode },
    { label: 'Reservations', href: '/admin/reservations', icon: Calendar },
    { label: 'Spoonacular Import', href: '/admin/import', icon: DownloadCloud },
    { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { label: 'Settings & Theme', href: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 text-zinc-100 min-h-screen p-4 flex flex-col justify-between shrink-0">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center gap-3 p-3 mb-6 bg-zinc-800/60 rounded-2xl border border-zinc-700/50">
          <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-red-600/30">
            MC
          </div>
          <div>
            <h1 className="font-extrabold text-sm text-white tracking-wide">MenuCard</h1>
            <span className="text-[10px] text-zinc-400 font-semibold bg-zinc-700/60 px-2 py-0.5 rounded">
              ENTERPRISE PLATFORM
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2 rounded-xl font-bold text-xs transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Quick shortcuts */}
      <div className="pt-4 border-t border-zinc-800 space-y-2">
        <Link
          href="/kitchen"
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-800/50 text-xs font-bold text-amber-400 hover:bg-zinc-800 border border-zinc-700/50"
        >
          <ChefHat className="w-4 h-4" />
          <span>Open Kitchen KDS</span>
        </Link>
        <Link
          href="/menu"
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-800/50 text-xs font-bold text-zinc-300 hover:bg-zinc-800 border border-zinc-700/50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </Link>
      </div>
    </aside>
  );
}
