import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { gu } from '../locales/gu';
import { en } from '../locales/en';

const LOCALES = { gu, en };
const STORAGE_KEY = 'sb_smart_khedut_lang';

const LanguageContext = createContext(null);

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'gu'; // Gujarati is the default language
    } catch {
      return 'gu';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next === 'en' ? 'en' : 'gu');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'gu' ? 'en' : 'gu'));
  }, []);

  const t = useCallback(
    (key) => {
      const dict = LOCALES[lang] || gu;
      const val = resolveKey(dict, key);
      if (val !== undefined) return val;
      const fallback = resolveKey(en, key);
      return fallback !== undefined ? fallback : key;
    },
    [lang]
  );

  const pick = useCallback(
    (bilingualObj) => {
      if (!bilingualObj) return '';
      if (typeof bilingualObj === 'string') return bilingualObj;
      return bilingualObj[lang] || bilingualObj.gu || bilingualObj.en || '';
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
