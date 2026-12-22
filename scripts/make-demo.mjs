// node scripts/make-demo.mjs <built production directory> <empty review directory> <commit>
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';

const [, , source, target, revision] = process.argv;
if (!source || !target || !/^[\da-f]{7,40}$/i.test(revision || '')) {
  throw new Error('Supply the built directory, an empty output directory and a Git SHA.');
}
const from = resolve(source);
const to = resolve(target);
if (!relative(from, to).startsWith('..')) throw new Error('Keep the demo outside the build.');
mkdirSync(to, { recursive: true });
if (readdirSync(to).length) throw new Error('Use a fresh output directory.');
const read = file => readFileSync(join(from, file), 'utf8');
const write = (file, data) => {
  const path = join(to, file);
  mkdirSync(resolve(path, '..'), {recursive: true});
  writeFileSync(path, data, {flag: 'wx'});
};
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const origin = 'https://quetax.com';
const branch = 'https://github.com/mjvetri/quetax/tree/seo/worldwide-review';
const built = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  hourCycle: 'h23', timeZone: 'Asia/Kolkata'
}).format(new Date()) + ' IST';
const urls = [...read('sitemap.xml').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(([, loc]) => {
  const u = new URL(loc);
  if (u.origin !== origin || !/^\/(?:[a-z0-9-]+\/)*$/i.test(u.pathname) || u.hash || u.search) {
    throw new Error('Unexpected sitemap URL: ' + loc);
  }
  return u.pathname;
});
if (!urls.includes('/') || new Set(urls).size !== urls.length) throw new Error('Check missing or duplicate sitemap URLs.');

const previewPath = path => path === '/' ? '/preview/' : path;
const labels = {
  '/': 'Homepage', '/services/': 'All services', '/services/models/': 'Custom models',
  '/services/agents/': 'AI agents', '/services/systems/': 'Agentic systems',
  '/services/assistants/': 'AI assistants', '/about/': 'About QUETAX',
  '/contact/': 'Contact', '/process/': 'Delivery process', '/work/': 'Work',
  '/projects/': 'Projects', '/innovation/': 'Innovation',
  '/de/leistungen/': 'Services in German',
  '/solutions/lead-qualification/': 'AI lead qualification',
  '/solutions/document-qa/': 'Document answers with citations',
  '/solutions/invoice-matching/': 'Invoice matching',
  '/solutions/voice-booking/': 'Voice appointment booking'
};
const pages = urls.map(path => {
  const html = read(path.slice(1) + 'index.html');
  const types = new Set();
  for (const [, body] of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const doc = JSON.parse(body);
    for (const obj of [doc['@graph'] ?? doc].flat()) {
      for (const type of [obj['@type']].flat()) if (type) types.add(type);
    }
  }
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1].split('|')[0].trim().replaceAll('&amp;', '&');
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].filter(([link]) => /\brel=["']canonical["']/i.test(link));
  return {
    path, label: labels[path] || title || path, types: [...types],
    canonical: canonical.length === 1 && canonical[0][0].match(/\bhref=["']([^"']+)/i)?.[1] === origin + path
  };
});

// Rewrite static links before delivery, then repeat after React renders. Keep data entry local.
const safety = `<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; connect-src 'none'; object-src 'none'; form-action 'none'; frame-src 'none'; base-uri 'none'">`;
function safeHref(href) {
  const local = href.replace(/^https?:\/\/(?:www\.)?quetax\.com(?=\/|$)/i, '') || '/';
  if (/^(?:[a-z][a-z0-9.+-]*:|\/\/)/i.test(local)) return '#review-disabled';
  return local.replace(/^\/(?=[?#]|$)/, '/preview/');
}
function protectPreview() {
  function update(anchor) {
    if (anchor.id === 'review-home') return;
    const before = anchor.getAttribute('href');
    if (before && safeHref(before) !== before) anchor.setAttribute('href', safeHref(before));
  }
  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === 'attributes' && change.target.matches('a[href]')) update(change.target);
      for (const node of change.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches('a[href]')) update(node);
        node.querySelectorAll('a[href]').forEach(update);
      }
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  let timer;
  function block(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    const notice = document.getElementById('review-disabled');
    notice.textContent = 'Demo only. Messages stay on this page.';
    notice.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { notice.hidden = true; }, 4200);
  }
  window.addEventListener('submit', block, true);
  for (const action of ['click', 'auxclick']) {
    window.addEventListener(action, event => {
      const anchor = event.target.closest?.('a[href]');
      if (!anchor || anchor.id === 'review-home') return;
      update(anchor);
      if (anchor.getAttribute('href') === '#review-disabled') block(event);
    }, true);
  }
}
write('review.js', safeHref.toString() + '\n(' + protectPreview.toString() + ')();\n');
const reviewLink = `<aside id="review-controls" aria-label="Preview controls">
<span role="status" hidden id="review-disabled"></span><a id="review-home" href="/">Demo · Back to review</a>
</aside>`;
const reviewStyle = `<style>
#review-controls{position:fixed;inset:auto 12px max(12px,env(safe-area-inset-bottom)) auto;z-index:2147483600;display:grid;justify-items:end;gap:6px;max-width:calc(100% - 24px)}
#review-home,#review-disabled{color:#fff;background:#461b20;font:600 14px/1.4 system-ui,sans-serif;border:1px solid #fff8;border-radius:18px;padding:9px 15px;box-shadow:0 3px 18px #24090929}
#review-home{text-decoration:underline;text-underline-offset:3px}
body{padding-bottom:64px!important}
</style>`;
function copy(directory = '') {
  for (const item of readdirSync(join(from, directory), {withFileTypes:true})) {
    if (item.name.startsWith('.') || /^(?:CNAME|sitemap.*\.xml|robots\.txt|llms.*\.txt|_headers|_redirects|.*\.map)$/i.test(item.name)) continue;
    const file = join(directory, item.name);
    if (item.isDirectory()) { copy(file); continue; }
    if (!item.isFile()) throw new Error('Unexpected file: ' + file);
    if (file.endsWith('.html')) {
      const html = read(file)
        .replace(/<meta\b[^>]*name=["'](?:robots|google-site-verification|msvalidate\.01)["'][^>]*>/gi, '')
        .replace(/(<a\s[^>]*?\bhref=)(["'])(.*?)\2/gi, (_, match, quote, href) => match + quote + safeHref(href) + quote)
        .replace(/<head\b[^>]*>/i, match => match + safety + reviewStyle + '<script src="/review.js"></script>')
        .replace(/<body\b[^>]*>/i, match => match + reviewLink)
        .replace(/<title>/i, '<title>QUETAX demo · ');
      if (!html.includes(safety) || !html.includes(reviewLink)) throw new Error('Preview controls missing in ' + file);
      write(file === 'index.html' ? 'preview/index.html' : file, html);
    } else if (file === 'quetax-logo.png' || file === 'quetax-mark-112.png' || /^assets\/[A-Za-z0-9_-]+\.(?:css|js)$/.test(file)) {
      mkdirSync(join(to, directory), {recursive:true});
      copyFileSync(join(from, file), join(to, file));
    }
  }
}
copy();
write('robots.txt', 'User-agent: *\nDisallow: /\n');

const nav = rows => rows.map(({path, label, types}) => `
  <a class="route" href="${previewPath(path)}">
    <span><strong>${escape(label)}</strong><code>${path}</code></span>
    <span class="type">${escape(types.includes('Service') ? 'Service' : types.find(t => /Page$/.test(t)) || types[0] || 'No schema')}</span>
  </a>`).join('');
const services = pages.filter(item => item.path.startsWith('/services/'));
const solutions = pages.filter(item => item.path.startsWith('/solutions/'));
const other = pages.filter(item => !services.includes(item) && !solutions.includes(item));
const serviceEntry = services.find(page => page.path === '/services/') || services[0];
const count = pages.length;
const schemaCount = pages.filter(page => page.types.length).length;
const canonicalCount = pages.filter(page => page.canonical).length;
write('index.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8">${safety}
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#461b20">
<title>QUETAX · Search preview</title>
<style>
*{box-sizing:border-box}
:root{--wine:#501d24;--copper:#945135;--line:#dfd4ca;--paper:#fffdf9;font-family:Arial,sans-serif;color:#30211e;background:var(--paper)}
body,h1,h2,p,dl,dd{margin:0}body{line-height:1.5}
header,main,footer{margin:auto;width:min(90%,1120px)}
header,footer,.buttons,.route{display:flex;align-items:center;justify-content:space-between;gap:.75rem}
header{padding:1.2rem 0;border-bottom:1px solid var(--line)}
.brand{font-size:1.16rem;font-weight:800;letter-spacing:.13em;color:var(--wine)}
.tag,dt,.type,footer,code{font-size:.875rem}
.tag{font-weight:600;color:var(--copper)}
.intro{padding:clamp(2rem,5vw,4.4rem) 0;display:grid;align-items:center;gap:1.8rem}
h1,h2,dd{font-family:Georgia,serif;font-weight:400;color:var(--wine);line-height:1.03;letter-spacing:-.045em}
h1{font-size:clamp(3rem,7vw,5.6rem)}em{color:var(--copper)}
p{margin-top:1rem;max-width:54ch;color:#624d45;font-size:1.05rem}
.buttons{justify-content:start;flex-wrap:wrap;margin-top:1.5rem}
a{color:inherit;text-underline-offset:4px}
.buttons a{color:#fff;background:var(--wine);font-weight:bold;padding:.72rem 1.25rem;border-radius:2rem;text-decoration:none;border:1px solid var(--wine)}
.buttons a+a{background:transparent;color:var(--wine)}
.buttons a:hover{background:#77333c;color:white}
a:focus-visible{outline:3px solid #b45622;outline-offset:3px}
dl{display:grid;grid-template-columns:repeat(3,1fr);background:var(--wine);border-radius:1rem;padding:1.45rem .35rem;text-align:center;color:#ffeadb}
dl div{display:flex;flex-direction:column-reverse;justify-content:end;gap:.4rem;padding:0 .35rem}
dl div+div{border-left:1px solid #e4b8a757}
dd{font-size:clamp(2rem,4vw,3rem);color:white}dd small{font-size:.5em;color:#e6b6a2;letter-spacing:0}
dt{line-height:1.2}
.note{background:#f8efe6;padding:1.2rem 1.5rem;border-left:3px solid var(--copper);font-size:1rem;color:#51372d}
.groups{display:grid;gap:2.5rem;margin:2.5rem 0}
h2{font-size:2.1rem;margin-bottom:1rem}
.route{padding:1rem .25rem;border-top:1px solid var(--line);text-decoration:none}
.route:hover{background:#faf2eb}.route:hover strong{text-decoration:underline}
code{display:block;color:#766057;margin-top:.2rem;overflow-wrap:anywhere}
.type{color:#7b4734;overflow-wrap:anywhere;text-align:right}
footer{flex-wrap:wrap;padding:1.45rem 0 2.5rem;border-top:1px solid var(--line);color:#755344}
@media(min-width:780px){.intro{grid-template-columns:1.3fr 1fr}.groups{grid-template-columns:1fr 1fr;gap:5vw}.tag{letter-spacing:.05em}}
</style></head>
<body><header><div class="brand">QUETAX</div><span class="tag">Team review</span></header>
<main><section class="intro">
  <div><h1>Search <em>preview</em></h1>
  <p>Open a pilot guide and choose Start a project. Check the selected service and try a fictional brief by email or WhatsApp. The preview blocks outgoing messages.</p>
  <nav class="buttons" aria-label="Start reviewing"><a href="/preview/">Open homepage</a>${serviceEntry ? '<a href="' + serviceEntry.path + '">View services</a>' : ''}</nav></div>
  <dl><div><dt>Sitemap URLs</dt><dd>${count}</dd></div><div><dt>With JSON-LD</dt><dd>${schemaCount}<small>/${count}</small></dd></div><div><dt>Canonical match</dt><dd>${canonicalCount}<small>/${count}</small></dd></div></dl>
</section>
<div class="note"><strong>Build checks only.</strong> Counts reflect the proposed sitemap, structured data and canonical links in this snapshot. Search indexing, rankings and AI citations remain unverified.</div>
<div class="groups">
<div>${solutions.length ? '<section><h2>Pilot guides</h2>' + nav(solutions) + '</section>' : ''}
${services.length ? '<section style="margin-top:2.5rem"><h2>Services</h2>' + nav(services) + '</section>' : ''}</div>
<section><h2>Site pages</h2>${nav(other)}</section>
</div>
</main>
<footer><span>Snapshot · ${built}</span><a href="${branch}" target="_blank" rel="noopener noreferrer">GitHub branch · ${revision.slice(0, 8)}</a></footer>
</body></html>`);
console.log({built, revision, count, schemaCount, canonicalCount});
