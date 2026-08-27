'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type LanguageCode = 'en' | 'ml' | 'hi' | 'ta' | 'es' | 'ar';

interface Translations {
  searchPlaceholder: string;
  allDishes: string;
  specials: string;
  starters: string;
  soups: string;
  mainCourse: string;
  breads: string;
  desserts: string;
  beverages: string;
  viewCart: string;
  callWaiter: string;
  askChef: string;
  addToOrder: string;
  soldOut: string;
  reserveTable: string;
}

const translations: Record<LanguageCode, Translations> = {
  en: {
    searchPlaceholder: 'Search biriyani, paneer, starters, ingredients...',
    allDishes: 'All Dishes',
    specials: 'Specials',
    starters: 'Starters',
    soups: 'Soups',
    mainCourse: 'Main Course',
    breads: 'Breads',
    desserts: 'Desserts',
    beverages: 'Beverages',
    viewCart: 'View Cart',
    callWaiter: 'Call Waiter',
    askChef: 'Ask Chef AI',
    addToOrder: 'Add to Order',
    soldOut: 'Sold Out',
    reserveTable: 'Reserve Table',
  },
  ml: {
    searchPlaceholder: 'ബിരിയാണി, സ്റ്റാർട്ടറുകൾ തിരയുക...',
    allDishes: 'എല്ലാ വിഭവങ്ങളും',
    specials: 'സ്പെഷ്യലുകൾ',
    starters: 'സ്റ്റാർട്ടറുകൾ',
    soups: 'സൂപ്പുകൾ',
    mainCourse: 'പ്രധാന വിഭവങ്ങൾ',
    breads: 'ബ്രെഡുകൾ',
    desserts: 'ഡെസേർട്ടുകൾ',
    beverages: 'പാനീയങ്ങൾ',
    viewCart: 'കാർട്ട് കാണുക',
    callWaiter: 'വെയ്റ്ററെ വിളിക്കുക',
    askChef: 'ഷെഫ് എഐ',
    addToOrder: 'ഓർഡർ ചെയ്യുക',
    soldOut: 'തീർന്നുപോയി',
    reserveTable: 'ടേബിൾ ബുക്ക് ചെയ്യുക',
  },
  hi: {
    searchPlaceholder: 'बिरयानी, पनीर, स्टार्टर्स खोजें...',
    allDishes: 'सभी व्यंजन',
    specials: 'खास व्यंजन',
    starters: 'स्टार्टर्स',
    soups: 'सूप',
    mainCourse: 'मुख्य व्यंजन',
    breads: 'रोटी व नान',
    desserts: 'मिठाइयां',
    beverages: 'पेय पदार्थ',
    viewCart: 'कार्ट देखें',
    callWaiter: 'वेटर को बुलाएं',
    askChef: 'शेफ एआई से पूछें',
    addToOrder: 'ऑर्डर में जोड़ें',
    soldOut: 'उपलब्ध नहीं',
    reserveTable: 'टेबल बुक करें',
  },
  ta: {
    searchPlaceholder: 'பிரியாணி, பன்னீர் தேடவும்...',
    allDishes: 'அனைத்து உணவுகளும்',
    specials: 'சிறப்பு உணவுகள்',
    starters: 'ஸ்டார்டர்கள்',
    soups: 'சூப்கள்',
    mainCourse: 'முக்கிய உணவு',
    breads: 'ரொட்டி',
    desserts: 'இனிப்புகள்',
    beverages: 'பானங்கள்',
    viewCart: 'கார்ட் பார்க்க',
    callWaiter: 'வேட்டரை அழைக்க',
    askChef: 'ஷெஃப் ஏஐ',
    addToOrder: 'ஆர்டர் சேர்க்க',
    soldOut: 'முடிந்தது',
    reserveTable: 'மேஜை பதிவு செய்ய',
  },
  es: {
    searchPlaceholder: 'Buscar biriyani, entradas, ingredientes...',
    allDishes: 'Todos los Platos',
    specials: 'Especiales',
    starters: 'Entradas',
    soups: 'Sopas',
    mainCourse: 'Plato Principal',
    breads: 'Panes',
    desserts: 'Postres',
    beverages: 'Bebidas',
    viewCart: 'Ver Carrito',
    callWaiter: 'Llamar Camarero',
    askChef: 'Preguntar al Chef AI',
    addToOrder: 'Agregar al Pedido',
    soldOut: 'Agotado',
    reserveTable: 'Reservar Mesa',
  },
  ar: {
    searchPlaceholder: 'ابحث عن البرياني والمقبلات والمشروبات...',
    allDishes: 'جميع الأطباق',
    specials: 'الأطباق الخاصة',
    starters: 'المقبلات',
    soups: 'الشوربة',
    mainCourse: 'الأطباق الرئيسية',
    breads: 'المخبوزات',
    desserts: 'الحلويات',
    beverages: 'المشروبات',
    viewCart: 'عرض السلة',
    callWaiter: 'استدعاء النادل',
    askChef: 'اسأل الطاهي الذكي',
    addToOrder: 'إضافة إلى الطلب',
    soldOut: 'نفذت الكمية',
    reserveTable: 'حجز طاولة',
  },
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>('en');

  useEffect(() => {
    const saved = localStorage.getItem('menucard_lang') as LanguageCode;
    if (saved && translations[saved]) {
      setLanguageState(saved);
      if (saved === 'ar') document.documentElement.setAttribute('dir', 'rtl');
      else document.documentElement.setAttribute('dir', 'ltr');
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('menucard_lang', lang);
    if (lang === 'ar') document.documentElement.setAttribute('dir', 'rtl');
    else document.documentElement.setAttribute('dir', 'ltr');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
