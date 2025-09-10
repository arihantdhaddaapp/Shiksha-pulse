"use client";

import React, { createContext, useState, useEffect, useCallback } from 'react';
import en from '@/lib/locales/en.json';
import hi from '@/lib/locales/hi.json';

type Language = 'en' | 'hi';
type Translations = typeof en;

const translations: Record<Language, Translations> = { en, hi };

export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof Translations, params?: Record<string, string | number>) => string;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('shiksha-pulse-language') as Language | null;
    if (storedLang && ['en', 'hi'].includes(storedLang)) {
      setLanguageState(storedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    localStorage.setItem('shiksha-pulse-language', lang);
    setLanguageState(lang);
  };

  const t = useCallback((key: keyof Translations, params?: Record<string, string | number>) => {
    let text = translations[language][key] || key;
    if (params) {
      Object.keys(params).forEach(paramKey => {
        text = text.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(params[paramKey]));
      });
    }
    return text;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
