import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';

const origin = 'https://quetax.com';
const logo = origin + '/quetax-logo.png';
const org = { '@type': 'Organization', '@id': origin + '/#organization', name: 'QUETAX',
  url: origin + '/', email: 'contact@quetax.com', logo };
const site = { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/',
  name: org.name, publisher: { '@id': org['@id'] } };
const json = data => JSON.stringify(data).replaceAll('<', '\\u003c');
function schema({path, title, description, type = 'WebPage', lang = 'en'}) {
  const url = origin + path;
  const service = type === 'Service';
  const page = { '@type': service ? 'WebPage' : type, '@id': url + '#page',
    url, name: title, description, inLanguage: lang, isPartOf: { '@id': site['@id'] } };
  const graph = [org, site, page];
  if (service) {
    page.mainEntity = { '@id': url + '#service' };
    graph.push({ '@type': 'Service', ...page.mainEntity, name: title, url, description,
      provider: { '@id': org['@id'] } });
  }
  return '<script type="application/ld+json">' + json({'@context':'https://schema.org','@graph':graph}) + '</script>';
}

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

// Inline only Vite's small, self-contained CSS on the landing page. The guides
// keep the same external stylesheet for reuse across page views.
async function inlineHomeStyles(html, links) {
  if (links.length !== 1) return html;
  const asset = links[0].match(/^<link rel="stylesheet"(?: crossorigin)? href="(\/assets\/[\w-]+\.css)"\s*\/?>$/)?.[1];
  if (!asset) return html;
  const css = await readFile('dist' + asset, 'utf8');
  if (Buffer.byteLength(css) > 32 * 1024 || /@import|url\s*\(|<\/style/i.test(css)) return html;
  return html.replace(links[0], () => '<style data-home-css>' + css + '</style>');
}

function documentFor(page, styles, body) {
  const url = origin + page.path;
  const title = escape(page.title) + ' | QUETAX';
  const description = escape(page.description);
  const alternatives = ['/services/', '/de/leistungen/'].includes(page.path) ?
    ['<link rel="alternate" hreflang="en" href="' + origin + '/services/">',
     '<link rel="alternate" hreflang="de" href="' + origin + '/de/leistungen/">'].join('\n') : '';
  return `<!doctype html>
<html lang="${page.lang || 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
${alternatives}
<link rel="icon" type="image/png" href="/quetax-mark-112.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="QUETAX">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${logo}">
<meta property="og:image:alt" content="QUETAX logo">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${logo}">
<meta name="twitter:image:alt" content="QUETAX logo">
${styles}
${schema(page)}
</head>
<body>${body}</body>
</html>\n`;
}

// Vite compiles JSX at build time. No HTTP port or SSR server in the deployment.
const server = await createServer({
  configFile: false, appType: 'custom', esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const { guides, Guide } = await server.ssrLoadModule('/src/pages/Guides.jsx');
  const home = await readFile('dist/index.html', 'utf8');
  const styles = home.match(/<link\b[^>]*rel="stylesheet"[^>]*>/g);
  if (!styles?.length || !home.includes('<div id="root"></div>')) throw Error('Unexpected Vite template');
  const html = renderToString(createElement(App));
  const rootData = schema({
    path: '/',
    title: home.match(/<title>(.+?)<\/title>/)[1].replaceAll('&amp;', '&'),
    description: home.match(/<meta name="description" content="([^"]+)"/)[1].replaceAll('&amp;', '&'),
  });
  const landing = await inlineHomeStyles(home, styles);
  await writeFile('dist/index.html', landing
    .replace('</head>', () => rootData + '\n</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>'));
  for (const page of guides) {
    if (!/^\/(?:[a-z-]+\/)+$/.test(page.path)) throw Error('Invalid guide path');
    await mkdir('dist' + page.path, { recursive: true });
    const content = renderToStaticMarkup(createElement(Guide, { page }));
    await writeFile('dist' + page.path + 'index.html', documentFor(page, styles.join('\n'), content));
  }
  const paths = ['/', ...guides.map(g => g.path)];
  if (new Set(paths).size !== paths.length) throw Error('Duplicate canonical');
  const entries = paths.map(p => '  <url><loc>' + origin + p + '</loc></url>').join('\n');
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n';
  await writeFile('dist/sitemap.xml', sitemap);
  const summary = await readFile('public/llms.txt', 'utf8');
  const links = guides.map(p => '- [' + p.title + '](' + origin + p.path + ')').join('\n');
  await writeFile('dist/llms.txt', summary.trimEnd() + '\n\n## Guides\n' + links + '\n');
  console.log('Rendered ' + paths.length + ' HTML pages and built sitemap.xml');
} finally {
  await server.close();
}
