import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { renderPage, STATIC_PATHS, SITE_URL } from '../.prerender/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
for (const path of [...STATIC_PATHS, '/404']) {
  const { html, metadata, lang } = renderPage(path);
  const output = template.replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<!-- metadata:start -->[\s\S]*?<!-- metadata:end -->/, metadata)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered>${html}</div>`);
  const dir = path === '/404' ? 'dist' : join('dist', path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, path === '/404' ? '404.html' : 'index.html'), output);
  // Clean URLs resolve to .html in Vercel and Vite preview; directory indexes
  // also support static hosts that expect a trailing slash.
  if (path !== '/' && path !== '/404') await writeFile(join('dist', `${path}.html`), output);
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
if (SITE_URL) {
  const urls = STATIC_PATHS.filter(path => path !== '/').map(path => `<url><loc>${SITE_URL}${path}</loc></url>`).join('');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
}
console.log(`Prerendered ${STATIC_PATHS.length} pages plus 404. ${SITE_URL ? `Canonical origin: ${SITE_URL}` : 'Set VITE_SITE_URL before publishing to enable canonical URLs and sitemap.'}`);
