'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function TableMenuPage({ params }: { params: { tableId: string } }) {
  const router = Router();
  const { setTableNumber } = useCart();

  useEffect(() => {
    if (params.tableId) {
      const formattedTable = params.tableId.padStart(2, '0');
      setTableNumber(formattedTable);
      router.replace('/menu');
    }
  }, [params.tableId, setTableNumber, router]);

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-4 font-sans">
      <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4" />
      <h1 className="text-xl font-bold">Connecting to Table {params.tableId}...</h1>
      <p className="text-xs text-zinc-400 mt-1">Opening interactive menu session</p>
    </div>
  );
}

function Router() {
  return useRouter();
}
