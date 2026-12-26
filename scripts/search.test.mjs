import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { modelGroups, agentCategories } from '../src/data/services.js';

const read = file => readFileSync('dist/' + file, 'utf8');
const base = 'https://quetax.com';
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const html = new Map(urls.map(url => {
  const path = new URL(url).pathname;
  assert.equal(url, base + path);
  assert.match(path, /^\/(?:[a-z0-9-]+\/)*$/);
  return [path, read(path.slice(1) + 'index.html')];
}));
const landing = html.get('/');
const groups = [modelGroups, ...agentCategories.map(c => c.columns)];
const services = ['models', ...agentCategories.map(c => c.interest)];
const tags = (page, pattern) => [...page.matchAll(pattern)].map(m => m[1]);
const graph = page => JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];

test('sitemap has unique destinations for all legacy pages and service families', () => {
  assert.equal(urls.length, html.size);
  for (const p of ['services', 'about', 'contact', 'work', 'process', 'innovation', 'projects', ...services.map(s => 'services/' + s)]) {
    assert.ok(html.has('/' + p + '/'), p);
  }
  assert.equal(read('CNAME').trim(), 'quetax.com');
});

test('every page has a unique title, description, main heading and matching canonical and graph', () => {
  const titles = new Set(), summaries = new Set();
  for (const [path, page] of html) {
    assert.deepEqual(tags(page, /<link rel="canonical" href="([^"]+)"/g), [base + path]);
    assert.equal(tags(page, /<h1(\s|>)/g).length, 1, path);
    const title = tags(page, /<title>([^<]+)<\/title>/g);
    const desc = tags(page, /<meta name="description" content="([^"]+)"/g);
    assert.equal(title.length, 1); assert.equal(desc.length, 1);
    titles.add(title[0]); summaries.add(desc[0]);
    assert.ok(graph(page).some(obj => obj['@id'] === base + path + '#page' && obj.url === base + path));
    assert.ok(graph(page).some(obj => obj['@type'] === 'Organization' && obj.name === 'QUETAX'));
    assert.ok(page.includes('property="og:url" content="' + base + path + '"'));
    assert.ok(page.includes('property="og:image"') && page.includes('name="twitter:card"'));
    assert.doesNotMatch(page, /noindex|name="keywords"/i);
  }
  assert.equal(titles.size, html.size); assert.equal(summaries.size, html.size);
});

test('service catalogue is present without JavaScript and has four service entities', () => {
  let count = 0;
  for (const [i, key] of services.entries()) {
    const path = '/services/' + key + '/';
    const guide = html.get(path);
    assert.ok(landing.includes('href="' + path + '"'));
    assert.ok(graph(guide).some(s => s['@type'] === 'Service' && s.url === base + path));
    for (const row of groups[i].flatMap(g => g.services)) {
      const name = row.name.replaceAll('&', '&amp;');
      assert.ok(landing.includes(name) && guide.includes(name), name);
      count++;
    }
  }
  assert.equal(count, 59);
});

test('all internal hrefs, fragments and local assets resolve and every page is reachable from home', () => {
  const seen = new Set(['/']);
  for (const here of seen) {
    const page = html.get(here);
    for (const href of tags(page, /<(?:a|link|img|script)\s[^>]*?(?:href|src)="([^"]+)"/g)) {
      const u = new URL(href, base + here);
      if (u.origin !== base) continue;
      if (!html.has(u.pathname)) {
        assert.ok(/\.[\w]+$/.test(u.pathname) && existsSync('dist' + u.pathname), here + ' -> ' + href);
        continue;
      }
      seen.add(u.pathname);
      if (u.hash) assert.ok(html.get(u.pathname).includes('id="' + u.hash.slice(1) + '"'), href);
    }
  }
  assert.equal(seen.size, html.size);
});

test('discovery links cover all guides and point to the site sitemap', () => {
  const robots = read('robots.txt');
  assert.match(robots, /Sitemap: https:\/\/quetax\.com\/sitemap\.xml/);
  for (const url of urls) assert.ok(read('llms.txt').includes(url));
});

test('search and answer crawlers share one policy, including wildcard readers', () => {
  // Check our simple prefix-only policy, including clients that stop at the first match.
  const lines = read('robots.txt').split(/\r?\n/).map(s => s.split('#')[0].trim()).filter(Boolean);
  const firstRule = lines.findIndex(s => /^(allow|disallow):/i.test(s));
  assert.ok(firstRule > 0);
  const agents = lines.slice(0, firstRule);
  for (const name of ['*', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Googlebot', 'Bingbot']) {
    assert.ok(agents.includes('User-agent: ' + name), name);
  }
  const rules = lines.slice(firstRule).filter(s => !/^sitemap:/i.test(s));
  for (const line of rules) assert.match(line, /^(?:Allow|Disallow): \/[^*$]*$/);
  const permits = path => {
    const first = rules.find(rule => path.startsWith(rule.split(': ')[1]));
    return !first || first.startsWith('Allow:');
  };
  assert.equal(permits('/api/private/'), false);
  assert.equal(permits('/api/private/example'), false);
  for (const path of [...html.keys(), '/sitemap.xml', '/quetax-logo.png', '/quetax-mark-112.png']) {
    assert.ok(permits(path), path);
  }
});

test('home embeds the same CSS that the guides load from a single shared asset', () => {
  const link = /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
  const styles = tags(html.get('/services/'), link);
  assert.equal(styles.length, 1);
  assert.match(styles[0], /^\/assets\/[\w-]+\.css$/);
  const css = read(styles[0].slice(1));
  assert.doesNotMatch(css, /@import|url\s*\(|<\/style/i);
  assert.deepEqual(tags(landing, link), []);
  assert.deepEqual(tags(landing.split('</head>')[0], /<style data-home-css>(.*?)<\/style>/gs), [css]);
  for (const [path, page] of html) {
    if (path !== '/') assert.deepEqual(tags(page, link), styles, path);
  }
});

test('pages load a compact mark while sharing retains the original logo', () => {
  const mark = readFileSync('dist/quetax-mark-112.png');
  assert.ok(mark.length < 8 * 1024);
  assert.equal(mark.readUInt32BE(16), 112);
  assert.equal(mark.readUInt32BE(20), 112);
  assert.ok(existsSync('dist/quetax-logo.png'));
  for (const [path, page] of html) {
    assert.match(page, /<link\b(?=[^>]*rel="icon")(?=[^>]*href="\/quetax-mark-112\.png")[^>]*>/);
    assert.ok(page.includes('property="og:image" content="' + base + '/quetax-logo.png"'), path);
    assert.ok(page.includes('src="/quetax-mark-112.png"'), path);
    assert.doesNotMatch(page, /<img\b[^>]*src="\/quetax-(?:logo|mark-200)\.png"/);
  }
});

test('contact options and the existing draft flow remain visible', () => {
  assert.ok(landing.includes('id="project-form"') && landing.includes('id="brief"'));
  for (const page of [landing, html.get('/contact/')]) {
    assert.match(page, /mailto:contact@quetax\.com/);
    assert.match(page, /https:\/\/wa\.me\/916369078235/);
  }
});

test('each pilot links its service to the right brief and includes three checks', () => {
  for (const [topic, interest] of Object.entries({
    'lead-qualification': 'agents', 'document-qa': 'models',
    'invoice-matching': 'systems', 'voice-booking': 'assistants',
  })) {
    const path = '/solutions/' + topic + '/';
    const guide = html.get('/services/' + interest + '/');
    assert.ok(guide.includes('href="' + path + '"'));
    const page = html.get(path);
    assert.equal(tags(page, /<li><h3>([^<]+)/g).length, 3, path);
    for (const doc of [guide, page]) {
      assert.ok(doc.includes('href="/?interest=' + interest + '#brief">Start a project</a>'));
    }
    assert.ok(page.includes('What affects the quote?'));
  }
});

test('document Q&A pilot covers source withdrawal, access removal and quote inputs', () => {
  const page = html.get('/solutions/document-qa/');
  assert.match(page, /A revised or withdrawn handbook/);
  assert.match(page, /stops using withdrawn passages, including from cached answers/);
  assert.match(page, /remove access from the permitted role/);
  assert.match(page, /who checks a failed sync/);
  assert.match(page, /questions with expected passages/);
  assert.match(page, /answers, citations and access tests passed/);
});

test('workflow pilot explains scope, safe retry and handover', () => {
  const page = html.get('/services/systems/');
  assert.match(page, /What should an AI workflow automation pilot cover/);
  assert.match(page, /Keep the request reference and completed step/);
  assert.match(page, /Check for the existing record before resuming/);
  assert.match(page, /monthly volume and the person who approves an exception/);
  assert.match(page, /test report showing where work stopped/);
  assert.match(page, /separate integration and running costs/);
});

test('alternate links are reciprocal and limited to the two localised directories', () => {
  const editions = { en: '/services/', de: '/de/leistungen/' };
  for (const [path, page] of html) {
    const lang = path === editions.de ? 'de' : 'en';
    assert.ok(page.includes('<html lang="' + lang + '">'));
    assert.equal(graph(page).find(item => item['@id'] === base + path + '#page').inLanguage, lang);
    const links = tags(page, /<link rel="alternate" hreflang="([^"]+" href="[^"]+)"/g);
    const expected = Object.values(editions).includes(path)
      ? Object.entries(editions).map(([locale, route]) => locale + '" href="' + base + route) : [];
    assert.deepEqual(links, expected, path);
  }
});

test('no native brief field in URLs, two explicit draft controls and a static fallback', () => {
  const form = landing.match(/<form id="project-form".*?<\/form>/s)[0];
  assert.match(form, /action="\/contact\/"/);
  assert.doesNotMatch(form, /<(?:textarea|select|input)\b[^>]*\sname=/);
  for (const channel of ['whatsapp', 'email']) {
    assert.ok(form.includes('type="submit" value="' + channel + '" disabled'));
  }
  assert.match(form, /mailto:contact@quetax\.com/);
  assert.equal([...html.values()].join('').match(/custom software/gi)?.length, 1);
});

test('the homepage links to every pilot and the German directory without JavaScript', () => {
  const paths = [...html.keys()].filter(path => path.startsWith('/solutions/'));
  assert.equal(paths.length, 4);
  for (const path of [...paths, '/de/leistungen/']) {
    assert.ok(landing.includes('href="' + path + '"'), path);
  }
  for (const topic of ['document-qa', 'lead-qualification', 'invoice-matching']) {
    const page = html.get('/solutions/' + topic + '/');
    assert.equal(tags(page, /<dt>([^<]+)<\/dt>/g).length, 3);
    assert.equal(tags(page, /<dd>([^<]+)<\/dd>/g).length, 3);
  }
});

test('Search engine verification stays on the homepage and all page summaries match the graph', () => {
  const headings = new Set();
  for (const [path, page] of html) {
    const head = page.split('</head>')[0];
    const tokens = tags(head, /<meta name="google-site-verification" content="([^"]+)"/g);
    assert.equal(tokens.length, path === '/' ? 1 : 0, path);
    const bing = tags(head, /<meta name="msvalidate\.01" content="([^"]+)"/g);
    assert.equal(bing.length, path === '/' ? 1 : 0, path);
    const description = tags(head, /<meta name="description" content="([^"]+)"/g)[0];
    const node = graph(page).find(item => item['@id'] === base + path + '#page');
    assert.equal(node.description, description.replaceAll('&amp;', '&').replaceAll('&quot;', '"'), path);
    const h1 = page.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1];
    headings.add(h1.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase());
  }
  assert.equal(headings.size, html.size);
});

test('labels and headings support keyboard and screen reader navigation', () => {
  for (const [path, page] of html) {
    let last = 0;
    for (const level of tags(page, /<h([1-6])\b/g).map(Number)) {
      assert.ok(level <= last + 1, path + ' skips heading level after h' + last);
      last = level;
    }
    for (const id of tags(page, /<(?:select|textarea|input)\b[^>]*\bid="([^"]+)"/g)) {
      assert.ok(page.includes('for="' + id + '"'), id);
    }
  }
});
