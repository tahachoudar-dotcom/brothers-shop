import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext<any>(null);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'en';
    setLang(savedLang);
    document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const changeLang = (newLang: string) => {
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  const translations: any = {
    en: {
      home: 'Home',
      addToCart: 'Add to Cart',
      buyNow: 'Buy Now (COD)',
      specifications: 'Technical Specifications',
      color: 'Color',
      argent: 'Argent',
      gold: 'Gold',
      langName: 'English',
      search: 'Search...',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      glasses: 'Glasses'
    },
    fr: {
      home: 'Accueil',
      addToCart: 'Ajouter au panier',
      buyNow: 'Commander maintenant (COD)',
      specifications: 'Spécifications techniques',
      color: 'Couleur',
      argent: 'Argent',
      gold: 'Gold',
      langName: 'Français',
      search: 'Rechercher...',
      darkMode: 'Mode sombre',
      lightMode: 'Mode clair',
      glasses: 'Lunettes'
    },
    ar: {
      home: 'الرئيسية',
      addToCart: 'أضف إلى السلة',
      buyNow: 'اطلب الآن (COD)',
      specifications: 'المواصفات التقنية',
      color: 'اللون',
      argent: 'فضي',
      gold: 'ذهبي',
      langName: 'العربية',
      search: 'بحث...',
      darkMode: 'الوضع الداكن',
      lightMode: 'الوضع الفاتح',
      glasses: 'نظارات'
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
