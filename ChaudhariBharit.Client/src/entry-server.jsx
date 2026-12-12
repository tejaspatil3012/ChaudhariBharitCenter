import React, { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ROUTES, buildJsonLdGraph } from './data/siteConfig';

export function render(urlPath = '/', language = 'mr') {
  return renderToString(
    <StrictMode>
      <App initialPath={urlPath} initialLanguage={language} />
    </StrictMode>
  );
}

export function renderPage(urlPath = '/', language = 'mr') {
  const route = ROUTES[urlPath] || ROUTES['/'];
  const lang = language === 'en' ? 'en' : 'mr';
  return {
    html: render(route.path, lang),
    routeList: Object.keys(ROUTES),
    meta: {
      path: route.path,
      canonical: route.canonical,
      title: route.title[lang],
      description: route.description[lang]
    },
    jsonLd: buildJsonLdGraph(route.path, lang)
  };
}
