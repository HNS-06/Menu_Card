'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface FavoritesContextType {
  favorites: string[];
  toggleFavorite: (foodItemId: string) => void;
  isFavorite: (foodItemId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('menucard_favorites');
      if (saved) setFavorites(JSON.parse(saved));
    } catch (e) {}
  }, []);

  const toggleFavorite = (foodItemId: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(foodItemId)
        ? prev.filter((id) => id !== foodItemId)
        : [...prev, foodItemId];

      try {
        localStorage.setItem('menucard_favorites', JSON.stringify(updated));
      } catch (e) {}

      return updated;
    });
  };

  const isFavorite = (foodItemId: string) => favorites.includes(foodItemId);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider');
  return context;
}
