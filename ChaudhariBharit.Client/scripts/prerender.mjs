import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientRoot = path.resolve(__dirname, '..');
const distDir = path.join(clientRoot, 'dist');
const ssrDir = path.join(clientRoot, 'dist-ssr');

const escapeAttr = (val) =>
  String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeHtml = (val) =>
  String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const entryServerPath = path.join(ssrDir, 'entry-server.js');
  const { renderPage } = await import(pathToFileURL(entryServerPath).href);

  const initialInfo = renderPage('/', 'mr');
  const routes = initialInfo.routeList;

  for (const routePath of routes) {
    const { html, meta, jsonLd } = renderPage(routePath, 'mr');
    const jsonLdTag = `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`;

    let pageHtml = template
      .replace('<!--ssr-outlet-->', html)
      .replace('<!--ssr-jsonld-->', jsonLdTag)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
      .replace(
        /<meta name="title" content="[^"]*"\s*\/?>/,
        `<meta name="title" content="${escapeAttr(meta.title)}" />`
      )
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeAttr(meta.description)}" />`
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
      );

    if (routePath === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
    } else {
      const slug = routePath.replace(/^\/+/, '');
      const routeOutDir = path.join(distDir, slug);
      fs.mkdirSync(routeOutDir, { recursive: true });
      fs.writeFileSync(path.join(routeOutDir, 'index.html'), pageHtml, 'utf-8');
    }
    console.log(`Prerendered ${routePath} -> ${meta.canonical}`);
  }

  // Clean up temporary SSR bundle output
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
