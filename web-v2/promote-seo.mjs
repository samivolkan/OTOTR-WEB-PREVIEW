import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Promote only the public URLs explicitly listed in the production sitemap.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../v2');
const sitemap = fs.readFileSync(path.join(root, 'sitemap-production.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const changes = [];
for (const value of urls) {
  const url = new URL(value);
  if (url.origin !== 'https://ototr.com') throw Error('Unexpected sitemap origin');
  const route = url.pathname.replace(/^\/+|\/+$/g, '');
  if (/^(yonetim|yayin|sube-randevu-yonetimi)(\/|$)/.test(route)) throw Error('Private route in sitemap');
  const file = path.resolve(root, route, 'index.html');
  if (!file.startsWith(root + path.sep)) throw Error('Invalid path');
  const html = fs.readFileSync(file, 'utf8');
  const meta = /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i;
  if (!meta.test(html)) throw Error('Missing robots meta: ' + route);
  const next = html.replace(meta, '<meta name="robots" content="index,follow,max-image-preview:large">');
  if (next !== html) changes.push([file, next]);
}
if (!urls.length) throw Error('Empty sitemap');
if (process.argv.includes('--apply')) {
  for (const [file, html] of changes) fs.writeFileSync(file, html);
  fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nDisallow: /yonetim/\nSitemap: https://ototr.com/sitemap.xml\n');
}
console.log((process.argv.includes('--apply') ? 'Updated' : 'Pending'), changes.length, 'public pages of', urls.length);
