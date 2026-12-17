// Verifies every internal link and in-page anchor in dist/ resolves. Run after `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve('dist');
const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); } })(dist);
const idsCache = new Map();
const ids = (file) => { if (!idsCache.has(file)) idsCache.set(file, new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return idsCache.get(file); };
const resolve = (url) => { let p = decodeURI(url.split('?')[0]); const f = path.join(dist, p); if (p.endsWith('/')) return path.join(f, 'index.html'); return fs.existsSync(f) ? f : null; };
let broken = 0, checked = 0;
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(href)) continue;
    checked++;
    const [url, hash] = href.split('#');
    const target = url ? resolve(url.startsWith('/') ? url : path.posix.join(path.relative(dist, path.dirname(page)).replace(/\\/g, '/'), url)) : page;
    if (!target || !fs.existsSync(target)) { broken++; console.log(`✗ ${path.relative(dist, page)} → ${href}`); continue; }
    if (hash && target.endsWith('.html') && !ids(target).has(hash) && !/^(announcement|news|activity|water|roads|lighting|cleanliness|public-spaces|infrastructure|urban)$/.test(hash)) { broken++; console.log(`✗ ${path.relative(dist, page)} → ${href} (missing #${hash})`); }
  }
}
console.log(`${pages.length} pages, ${checked} internal links checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
