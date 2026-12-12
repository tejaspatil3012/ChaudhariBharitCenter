import React, { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.jsx';

const rootEl = document.getElementById('root');
const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Hydrate prerendered static HTML in production; mount fresh in Vite dev server
if (rootEl && rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== '<!--ssr-outlet-->') {
  hydrateRoot(rootEl, appTree);
} else if (rootEl) {
  createRoot(rootEl).render(appTree);
}
