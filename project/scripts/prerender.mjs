import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

const root = process.cwd();
const outputDir = resolve(root, 'dist');
const vite = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

function createHead(metadata) {
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ];

  if (metadata.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`);
  }
  if (metadata.ogImage) {
    tags.push(`<meta property="og:image" content="${escapeHtml(metadata.ogImage)}" />`);
  }
  if (metadata.noIndex) {
    tags.push('<meta name="robots" content="noindex, nofollow" />');
  }
  if (metadata.jsonLd) {
    const json = JSON.stringify(metadata.jsonLd).replaceAll('<', '\\u003c');
    tags.push(`<script id="page-jsonld" type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
}

try {
  const [{ AppRoutes }, { MemoryRouter }, { SeoCollectorContext }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/node_modules/react-router-dom/dist/index.mjs').catch(() => vite.ssrLoadModule('/src/App.tsx').then(() => import('react-router-dom'))),
    vite.ssrLoadModule('/src/components/seo-context.ts'),
  ]);

  const sitemap = await readFile(join(outputDir, 'sitemap.xml'), 'utf8');
  const paths = [...new Set([...sitemap.matchAll(/<loc>(.*?)<\\/loc>/g)].map((match) => new URL(match[1]).pathname))];
  if (paths.length === 0) throw new Error('No URLs found in dist/sitemap.xml');

  const template = await readFile(join(outputDir, 'index.html'), 'utf8');
  for (const path of paths) {
    let metadata;
    const collect = (value) => { metadata = value; };
    const app = React.createElement(
      SeoCollectorContext.Provider,
      { value: collect },
      React.createElement(MemoryRouter, { initialEntries: [path] }, React.createElement(AppRoutes)),
    );
    const markup = renderToString(app);
    if (!metadata?.title || !metadata?.description) {
      throw new Error(`Missing SEO metadata for prerender path: ${path}`);
    }

    const html = template
      .replace(/<title data-default>[\\s\\S]*?<\\/title>/, '')
      .replace(/<meta name="description"[^>]*\\/>/, '')
      .replace('</head>', `    ${createHead(metadata)}\\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);

    const outputPath = path === '/'
      ? join(outputDir, 'index.html')
      : join(outputDir, path.replace(/^\\//, ''), 'index.html');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
  }

  console.log(`Pre-rendered ${paths.length} routes from sitemap.xml`);
} finally {
  await vite.close();
}
