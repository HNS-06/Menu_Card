'use client';

import React from 'react';
import { X, Printer, CheckCircle2 } from 'lucide-react';
import { OrderType } from '@/types';
import { formatPrice } from '@/lib/utils';

interface ReceiptPrintModalProps {
  order: OrderType | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ReceiptPrintModal({ order, isOpen, onClose }: ReceiptPrintModalProps) {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const taxAmount = Math.round(order.totalAmount * 0.05);
  const grandTotal = order.totalAmount + taxAmount;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white text-zinc-900 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden font-mono border border-zinc-200">
        {/* Actions Bar */}
        <div className="bg-zinc-100 p-4 border-b border-zinc-200 flex justify-between items-center print:hidden">
          <span className="font-bold text-xs font-sans text-zinc-600">Digital Tax Receipt</span>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs rounded-xl flex items-center gap-1 shadow"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-zinc-200 text-zinc-600 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Receipt Content */}
        <div className="p-6 space-y-4 text-xs">
          <div className="text-center space-y-1 pb-3 border-b border-dashed border-zinc-300 font-sans">
            <h2 className="text-xl font-black tracking-tight text-zinc-900">THE ROYAL FEAST</h2>
            <p className="text-[11px] text-zinc-500">123 Heritage Lane, MG Road, Kochi</p>
            <p className="text-[11px] text-zinc-500">GSTIN: 32AAAAA0000A1Z5</p>
          </div>

          <div className="flex justify-between text-[11px]">
            <div>
              <div>ORDER: #{order.orderNumber}</div>
              <div>TABLE: {order.tableNumber}</div>
            </div>
            <div className="text-right">
              <div>DATE: {new Date(order.createdAt).toLocaleDateString()}</div>
              <div>TIME: {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
          </div>

          {/* Table Items */}
          <div className="border-t border-b border-dashed border-zinc-300 py-3 space-y-2">
            <div className="flex justify-between font-bold text-[11px]">
              <span>ITEM</span>
              <span>QTY x PRICE</span>
              <span>TOTAL</span>
            </div>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-[11px]">
                <span className="flex-1 truncate pr-2">
                  {item.name}
                  {item.variantName && <span className="block text-[9px] text-zinc-500">({item.variantName})</span>}
                </span>
                <span className="w-20 text-center">{item.quantity} x {formatPrice(item.price)}</span>
                <span className="w-16 text-right font-bold">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          {/* Calculations */}
          <div className="space-y-1 text-right text-[11px]">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span>CGST (2.5%):</span>
              <span>{formatPrice(taxAmount / 2)}</span>
            </div>
            <div className="flex justify-between">
              <span>SGST (2.5%):</span>
              <span>{formatPrice(taxAmount / 2)}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-zinc-900 pt-2 border-t border-zinc-900 font-sans">
              <span>Grand Total:</span>
              <span className="text-red-600">{formatPrice(grandTotal)}</span>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-dashed border-zinc-300 font-sans text-[10px] text-zinc-500 space-y-1">
            <p>Thank you for dining at The Royal Feast!</p>
            <p>Powered by MenuCard Digital Platform</p>
          </div>
        </div>
      </div>
    </div>
  );
}
