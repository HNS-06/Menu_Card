'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, FoodItemType, Variant, Addon } from '@/types';

interface CartContextType {
  cart: CartItem[];
  tableNumber: string | null;
  setTableNumber: (table: string | null) => void;
  addToCart: (item: FoodItemType, quantity?: number, selectedVariant?: Variant | null, selectedAddons?: Addon[]) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  totalAmount: number;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState<string | null>(null);

  // Load cart and table from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('menucard_cart');
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedTable = localStorage.getItem('menucard_table');
      if (savedTable) setTableNumber(savedTable);
    } catch (e) {
      console.error('Failed to parse cart storage', e);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('menucard_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [cart]);

  // Save table to localStorage
  useEffect(() => {
    if (tableNumber) {
      localStorage.setItem('menucard_table', tableNumber);
    }
  }, [tableNumber]);

  const addToCart = (
    item: FoodItemType,
    quantity = 1,
    selectedVariant: Variant | null = null,
    selectedAddons: Addon[] = []
  ) => {
    const basePrice = selectedVariant ? selectedVariant.price : item.price;
    const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    const itemUnitPrice = basePrice + addonsTotal;

    // Generate unique key for cart item variant/addon combo
    const variantId = selectedVariant ? selectedVariant.id : 'default';
    const addonIds = selectedAddons.map((a) => a.id).sort().join(',');
    const cartItemId = `${item.id}-${variantId}-${addonIds}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        const existing = updated[existingIndex];
        const newQty = existing.quantity + quantity;
        updated[existingIndex] = {
          ...existing,
          quantity: newQty,
          totalItemPrice: newQty * itemUnitPrice,
        };
        return updated;
      }

      return [
        ...prev,
        {
          id: cartItemId,
          foodItemId: item.id,
          name: item.name,
          price: itemUnitPrice,
          image: item.image,
          quantity,
          selectedVariant,
          selectedAddons,
          totalItemPrice: quantity * itemUnitPrice,
        },
      ];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              totalItemPrice: newQty * item.price,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('menucard_cart');
  };

  const totalAmount = cart.reduce((sum, i) => sum + i.totalItemPrice, 0);
  const totalItemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        tableNumber,
        setTableNumber,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalAmount,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
