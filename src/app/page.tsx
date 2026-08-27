'use client';

import React from 'react';
import Link from 'next/link';
import {
  Utensils,
  ChefHat,
  Monitor,
  QrCode,
  Calendar,
  DownloadCloud,
  BarChart3,
  Settings,
  ShoppingCart,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export default function LandingPortalPage() {
  const portals = [
    {
      title: 'Customer Digital QR Menu',
      desc: 'Mobile-first QR menu with search, smart filters, and AI Chef Concierge.',
      href: '/menu',
      icon: Utensils,
      color: 'bg-red-600',
      badge: 'CUSTOMER EXPERIENCE',
    },
    {
      title: 'Kitchen Display System (KDS)',
      desc: 'Real-time order kanban board with new, preparing, and ready order pipeline.',
      href: '/kitchen',
      icon: ChefHat,
      color: 'bg-amber-500 text-black',
      badge: 'KITCHEN STAFF',
    },
    {
      title: 'Cashier POS Terminal',
      desc: 'Fast counter ordering interface with GST tax invoice generation & printing.',
      href: '/admin/pos',
      icon: Monitor,
      color: 'bg-emerald-600',
      badge: 'CASHIER COUNTER',
    },
    {
      title: 'Menu & Sold-Out Manager',
      desc: '1-click sold-out toggle, price edits, dish duplication, and variants manager.',
      href: '/admin/menu',
      icon: ShoppingCart,
      color: 'bg-blue-600',
      badge: 'MENU MANAGEMENT',
    },
    {
      title: 'Spoonacular Recipe Importer',
      desc: '1-click import recipes, images, ingredients & macros with Spoonacular API.',
      href: '/admin/import',
      icon: DownloadCloud,
      color: 'bg-purple-600',
      badge: 'SPOONACULAR API',
    },
    {
      title: 'Table QR Code System',
      desc: 'Generate, preview, and download high-res table QR codes (Table 01-20).',
      href: '/admin/qrcodes',
      icon: QrCode,
      color: 'bg-pink-600',
      badge: 'QR CODES',
    },
    {
      title: 'Table Reservations System',
      desc: 'Online customer table booking and admin reservation management.',
      href: '/admin/reservations',
      icon: Calendar,
      color: 'bg-indigo-600',
      badge: 'BOOKINGS',
    },
    {
      title: 'Business Analytics & Reports',
      desc: 'Track today\'s orders, revenue, most viewed, and most ordered items.',
      href: '/admin/analytics',
      icon: BarChart3,
      color: 'bg-teal-600',
      badge: 'REPORTS',
    },
    {
      title: 'Settings & Theme System',
      desc: 'Customize brand logo, tax rate %, opening hours, and dynamic themes.',
      href: '/admin/settings',
      icon: Settings,
      color: 'bg-zinc-700',
      badge: 'BRAND CONFIG',
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-red-600 selection:text-white">
      {/* Top Portal Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md sticky top-0 z-30 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-red-600/30">
              MC
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white flex items-center gap-2">
                MenuCard Platform
                <span className="bg-red-950 text-red-400 border border-red-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                  Enterprise Command Center
                </span>
              </h1>
              <p className="text-xs text-zinc-400">All-in-one Digital Restaurant Operations Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/menu"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition"
            >
              <span>Launch Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Command Center Body */}
      <main className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Welcome Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-900 via-red-950/40 to-zinc-900 border border-zinc-800 p-6 sm:p-8 shadow-2xl">
          <div className="relative z-10 space-y-3 max-w-2xl">
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-extrabold px-3 py-1 rounded-full inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Powered by Spoonacular API & Groq AI Engine
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Restaurant Command Center Portal
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Access customer digital QR menus, Kitchen Display Systems, Cashier POS terminals, Spoonacular dish importer, and business analytics from one unified hub.
            </p>
          </div>
        </div>

        {/* Dashboards Grid */}
        <section className="space-y-4">
          <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-red-500" />
            Select Dashboard / Module
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portals.map((portal, idx) => {
              const IconComp = portal.icon;
              return (
                <Link
                  key={idx}
                  href={portal.href}
                  className="group bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-3xl p-5 shadow-lg transition-all flex flex-col justify-between hover:scale-[1.02]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${portal.color}`}>
                        <IconComp className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-[10px] font-extrabold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded-full border border-zinc-700">
                        {portal.badge}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-base text-white group-hover:text-red-400 transition-colors mb-1.5">
                      {portal.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                      {portal.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-red-400 group-hover:translate-x-1 transition-transform">
                    <span>Open Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
