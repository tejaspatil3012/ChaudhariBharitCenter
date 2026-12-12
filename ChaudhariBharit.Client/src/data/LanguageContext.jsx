import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { translations, defaultLanguage, supportedLanguages } from './translations';
import { ROUTES, normalizePath } from './siteConfig';

const STORAGE_KEY = 'chaudhari_bharit_lang';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ initialLanguage, currentPath = '/', children }) => {
  // 1. Initialize language consistently across SSR and initial hydration pass
  const [language, setLanguageState] = useState(
    initialLanguage === 'en' || initialLanguage === 'mr' ? initialLanguage : defaultLanguage
  );

  // Sync saved preference from localStorage on client mount to prevent SSR/CSR hydration mismatch
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && (saved === 'mr' || saved === 'en')) {
          setLanguageState(saved);
        }
      }
    } catch (e) {
      console.warn('LocalStorage not accessible for language retrieval:', e);
    }
  }, []);

  // 2. Set language and persist in localStorage
  const setLanguage = useCallback((lang) => {
    if (lang === 'mr' || lang === 'en') {
      setLanguageState(lang);
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, lang);
        }
      } catch (e) {
        console.warn('LocalStorage not accessible for language persistence:', e);
      }
    }
  }, []);

  // 3. Quick toggle between Marathi and English
  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'mr' ? 'en' : 'mr');
  }, [language, setLanguage]);

  // 4. Update html lang attribute, route title, canonical and meta description dynamically
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const route = ROUTES[normalizePath(currentPath)] || ROUTES['/'];
    const langKey = language === 'en' ? 'en' : 'mr';
    const nextTitle = route.title[langKey];
    const nextDesc = route.description[langKey];

    document.documentElement.lang = langKey;
    document.title = nextTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const metaTitle = document.querySelector('meta[name="title"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    const canonicalEl = document.querySelector('link[rel="canonical"]');

    if (metaTitle) metaTitle.setAttribute('content', nextTitle);
    if (ogTitle) ogTitle.setAttribute('content', nextTitle);
    if (twitterTitle) twitterTitle.setAttribute('content', nextTitle);
    if (metaDesc) metaDesc.setAttribute('content', nextDesc);
    if (ogDesc) ogDesc.setAttribute('content', nextDesc);
    if (twitterDesc) twitterDesc.setAttribute('content', nextDesc);
    if (ogUrl) ogUrl.setAttribute('content', route.canonical);
    if (canonicalEl) canonicalEl.setAttribute('href', route.canonical);
  }, [language, currentPath]);

  // 5. Translation accessor with fallback mechanism
  const t = useMemo(() => {
    return (keyPath, fallback = '') => {
      if (!keyPath || typeof keyPath !== 'string') return '';

      const keys = keyPath.split('.');
      let current = translations[language];

      for (const key of keys) {
        if (current && typeof current === 'object' && key in current) {
          current = current[key];
        } else {
          let fb = translations[defaultLanguage];
          for (const k of keys) {
            if (fb && typeof fb === 'object' && k in fb) {
              fb = fb[k];
            } else {
              fb = null;
              break;
            }
          }
          return fb !== null && fb !== undefined ? fb : fallback || keyPath;
        }
      }

      return current !== null && current !== undefined ? current : fallback || keyPath;
    };
  }, [language]);

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t,
    supportedLanguages,
    isMarathi: language === 'mr',
    isEnglish: language === 'en'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
