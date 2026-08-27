'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface QRCodeCardProps {
  tableNumber: string;
  sessionCode: string;
  baseUrl?: string;
}

export function QRCodeCard({ tableNumber, sessionCode, baseUrl = 'http://localhost:3000' }: QRCodeCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [targetUrl, setTargetUrl] = useState('');

  useEffect(() => {
    // Determine target URL on client side
    const currentOrigin = typeof window !== 'undefined' ? window.location.origin : baseUrl;
    const url = `${currentOrigin}/menu/table/${tableNumber}`;
    setTargetUrl(url);

    if (canvasRef.current) {
      import('qrcode').then((QRCode) => {
        QRCode.toCanvas(
          canvasRef.current!,
          url,
          {
            width: 200,
            margin: 2,
            color: {
              dark: '#000000',
              light: '#FFFFFF',
            },
          },
          (error) => {
            if (error) console.error('QR generation error:', error);
          }
        );
      });
    }
  }, [tableNumber, baseUrl]);

  const handleDownload = () => {
    if (canvasRef.current) {
      const image = canvasRef.current.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `MenuCard_Table_${tableNumber}.png`;
      link.click();
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
      {/* Table Badge */}
      <div className="bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-3">
        TABLE {tableNumber}
      </div>

      {/* QR Canvas */}
      <div className="bg-white p-3 rounded-2xl shadow-inner border border-zinc-100 my-2">
        <canvas ref={canvasRef} className="w-40 h-40" />
      </div>

      <p className="text-[11px] text-zinc-400 font-mono mt-2 truncate max-w-full">
        {targetUrl || `/menu/table/${tableNumber}`}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 w-full">
        <button
          onClick={handleDownload}
          className="flex-1 py-2 px-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition"
        >
          <Download className="w-3.5 h-3.5" />
          Download
        </button>

        <Link
          href={`/menu/table/${tableNumber}`}
          target="_blank"
          className="py-2 px-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition"
          title="Test Scan Link"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
