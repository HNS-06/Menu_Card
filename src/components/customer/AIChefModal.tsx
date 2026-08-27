'use client';

import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, Plus, ChefHat } from 'lucide-react';
import { FoodItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface AIChefModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  recommendedDishes?: FoodItemType[];
}

export function AIChefModal({ isOpen, onClose, currency = '₹' }: AIChefModalProps) {
  const { addToCart } = useCart();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Greetings! I am **Chef Royal**, your personal Culinary Concierge. How may I assist your dining experience today? Ask me for dish recommendations, spice levels, or wine/beverage pairings!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || input;
    if (!prompt.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: prompt };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-chef', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userPrompt: prompt }),
      });
      const data = await res.json();

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: data.reply,
            recommendedDishes: data.recommendedDishes || [],
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: "My apologies! I am temporarily inspecting ingredients in the pantry. Please try again shortly.",
          },
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full sm:max-w-lg bg-zinc-900 text-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-zinc-800 flex flex-col h-[85vh] sm:h-[650px] overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-white flex items-center gap-1.5">
                Chef Royal AI Concierge
                <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              </h2>
              <p className="text-[11px] text-zinc-400">Powered by Groq Compound AI Engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Suggestion Chips */}
        <div className="p-2.5 bg-zinc-950/50 border-b border-zinc-800 flex gap-2 overflow-x-auto no-scrollbar">
          {[
            'Recommend a spicy starter under ₹200',
            'Show me nut-free vegetarian options',
            'Suggest a dessert with Biriyani',
          ].map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              className="px-3 py-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-[11px] font-semibold text-zinc-300 min-w-max border border-zinc-700/50"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-red-600 text-white rounded-br-none shadow-md'
                    : 'bg-zinc-800/90 text-zinc-100 rounded-bl-none border border-zinc-700/50 shadow-md'
                }`}
              >
                {msg.content}
              </div>

              {/* Recommended Dish Cards inside AI response */}
              {msg.recommendedDishes && msg.recommendedDishes.length > 0 && (
                <div className="mt-3 w-full space-y-2">
                  <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider block">
                    Recommended Dishes from Menu:
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {msg.recommendedDishes.map((dish) => (
                      <div
                        key={dish.id}
                        className="bg-zinc-950 border border-zinc-800 p-2.5 rounded-2xl flex items-center justify-between gap-3 shadow-md"
                      >
                        <div className="flex items-center gap-2.5">
                          <img src={dish.image} alt={dish.name} className="w-10 h-10 rounded-xl object-cover" />
                          <div>
                            <span className="font-extrabold text-xs text-white block">{dish.name}</span>
                            <span className="text-[11px] font-bold text-red-400">{formatPrice(dish.price, currency)}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => addToCart(dish, 1)}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> ADD
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-zinc-400 italic">
              <Bot className="w-4 h-4 text-red-500 animate-spin" />
              <span>Chef Royal is reviewing recipes...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask Chef AI anything about food, drinks, recommendations..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 text-white flex items-center justify-center shadow transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
