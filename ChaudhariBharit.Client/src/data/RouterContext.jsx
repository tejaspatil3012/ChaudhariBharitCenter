import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { normalizePath } from './siteConfig';

const RouterContext = createContext(null);

export const RouterProvider = ({ initialPath = '/', children }) => {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return normalizePath(initialPath);
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === 'undefined') return;

    const [rawPath, hashPart] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');
    const nextUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;

    if (window.location.pathname !== targetPath || hashPart) {
      window.history.pushState(null, '', nextUrl);
    }

    setCurrentPath(targetPath);

    if (hashPart) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
};
