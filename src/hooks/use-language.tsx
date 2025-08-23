
"use client";

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import translations from '@/lib/translations';

type Language = 'ar' | 'en';

interface LanguageContextType {
  currentLang: Language;
  t: (key: string) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode, onLanguageChange: (dir: 'rtl' | 'ltr') => void }> = ({ children, onLanguageChange }) => {
  const [currentLang, setCurrentLang] = useState<Language>('ar');

  useEffect(() => {
    const dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = dir;
    onLanguageChange(dir);
  }, [currentLang, onLanguageChange]);

  const toggleLanguage = useCallback(() => {
    setCurrentLang(prevLang => prevLang === 'ar' ? 'en' : 'ar');
  }, []);

  const t = useCallback((key: string): string => {
    return translations[currentLang][key] || key;
  }, [currentLang]);

  return (
    <LanguageContext.Provider value={{ currentLang, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

    