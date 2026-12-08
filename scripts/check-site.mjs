import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { renderPage, STATIC_PATHS, SITE_URL } from '../.prerender/entry-server.js';

// npm can omit other platforms' optional packages when regenerating a lockfile
// beside an existing node_modules tree. Keep Linux CI installable from macOS.
const lockfile = JSON.parse(await readFile('package-lock.json', 'utf8'));
for (const dependency of ['@rollup/rollup-linux-x64-gnu', '@tailwindcss/oxide-linux-x64-gnu', '@swc/core-linux-x64-gnu', '@esbuild/linux-x64']) {
  assert.ok(lockfile.packages[`node_modules/${dependency}`], `Missing Linux dependency: ${dependency}`);
}

for (const path of STATIC_PATHS) {
  const html = await readFile(join('dist', path, 'index.html'), 'utf8');
  assert.match(html, /data-prerendered/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `One h1: ${path}`);
  assert.ok(html.includes(renderPage(path).html), `Static content: ${path}`);
  if (path !== '/') assert.equal(await readFile(join('dist', `${path}.html`), 'utf8'), html, `Clean URL output: ${path}`);
  if (process.env.PREVIEW_URL) {
    const response = await fetch(process.env.PREVIEW_URL + path);
    assert.equal(response.status, 200, `HTTP status: ${path}`);
    assert.ok((await response.text()).includes(renderPage(path).html), `Served HTML must match the route: ${path}`);
  }
  assert.doesNotMatch(html, /undefined|NaN|identity-pending|cover-letter/i);
  for (const [, target] of html.matchAll(/href="(\/(?!\/)[^"#?]*)(?:[^\"]*)"/g)) {
    const candidate = STATIC_PATHS.includes(target) ? join('dist', target, 'index.html') : join('dist', target);
    assert.ok((await stat(candidate)).isFile(), `Missing ${target} on ${path}`);
  }
  for (const [, source] of html.matchAll(/src="(\/[^"?]+)"/g)) {
    assert.ok((await stat(join('dist', source))).isFile(), `Missing image/script: ${source} on ${path}`);
  }
  if (SITE_URL) assert.match(html, /rel="canonical"/);
}
const about = await readFile('dist/en/about/index.html', 'utf8');
// All site languages must offer all document languages, not just a default PDF.
for (const lang of ['en', 'uz', 'ru']) {
  const certificates = await readFile(`dist/${lang}/certificates/index.html`, 'utf8');
  assert.equal((certificates.match(/class="glass-panel certificate-card /g) ?? []).length, 16);
  assert.doesNotMatch(certificates, /resourcio|apertre/i);
  assert.ok(certificates.includes(`https://jamshiddev.uz/${lang}/certificates`) || !SITE_URL);
  assert.ok(certificates.includes(`href="/${lang}/about#certificates"`));
  assert.match(certificates, /<dialog[^>]+aria-labelledby=/);
  for (const [, pdfPath] of certificates.matchAll(/href="(\/certificates\/[^"/]+\.pdf)"/g)) {
    const pdf = await readFile(join('dist', pdfPath));
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  }
  const localizedAbout = await readFile(`dist/${lang}/about/index.html`, 'utf8');
  assert.match(localizedAbout, /id="certificates"/);
  assert.ok(localizedAbout.includes(`href="/${lang}/certificates"`));
  for (const page of ['', '/contact']) {
    const html = await readFile(`dist/${lang}${page}/index.html`, 'utf8');
    for (const documentLang of ['en', 'uz', 'ru']) {
      assert.ok(html.includes(`/jamshidbek-boynazarov-resume-${documentLang}.pdf`));
    }
    assert.match(html, /class="copy-email"/);
  }
  const pdf = await readFile(`dist/jamshidbek-boynazarov-resume-${lang}.pdf`);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', `Valid PDF signature: ${lang}`);
  if (process.env.PREVIEW_URL) {
    const response = await fetch(`${process.env.PREVIEW_URL}/jamshidbek-boynazarov-resume-${lang}.pdf`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') ?? '', /application\/pdf/);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), pdf, `Served PDF: ${lang}`);
  }
  const tarmoqda = await readFile(`dist/${lang}/projects/tarmoqda/index.html`, 'utf8');
  const mydoners = await readFile(`dist/${lang}/projects/mydoners/index.html`, 'utf8');
  const pic2pdf = await readFile(`dist/${lang}/projects/pic2pdf/index.html`, 'utf8');
  const cardlens = await readFile(`dist/${lang}/projects/cardlens/index.html`, 'utf8');
  const mediasniffer = await readFile(`dist/${lang}/projects/mediasniffer-pro/index.html`, 'utf8');
  assert.ok(mediasniffer.includes('href="https://mediasniffer.jamshiddev.uz/"'));
  assert.match(mediasniffer, /class="project-status active"/);
  for (const technology of ['Electron', 'Manifest V3', 'Native Messaging', 'SQLite', 'FFmpeg']) {
    assert.ok(mediasniffer.includes(technology), `MediaSniffer stack: ${lang}/${technology}`);
  }
  assert.equal((mediasniffer.match(/class="screenshot-trigger"/g) ?? []).length, 1);
  assert.match(mediasniffer, /src="\/screenshots\/mediasniffer\/desktop.png"/);
  assert.match(mediasniffer, /<dialog[^>]+aria-labelledby=/);
  assert.match(mediasniffer, /DRM/);
  assert.ok(cardlens.includes('https://play.google.com/store/apps/details?id=com.neopulsar.cardlens&amp;pcampaignid=web_share'));
  assert.match(cardlens, /class="project-status published"/);
  assert.match(cardlens, /CameraX/);
  assert.match(cardlens, /WorkManager/);
  assert.doesNotMatch(cardlens, /Supabase/);
  assert.equal((cardlens.match(/class="screenshot-trigger"/g) ?? []).length, 6);
  const cardlensGallery = [...cardlens.matchAll(/class="screenshot-trigger"[^]*?<img src="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(cardlensGallery, ['home', 'review', 'contacts', 'profile', 'followups', 'settings'].map(name => `/screenshots/cardlens/${name}.png`));
  for (const section of ['', '/projects']) {
    assert.ok((await readFile(`dist/${lang}${section}/index.html`, 'utf8')).includes(`href="/${lang}/projects/cardlens"`));
    assert.ok((await readFile(`dist/${lang}${section}/index.html`, 'utf8')).includes(`href="/${lang}/projects/mediasniffer-pro"`));
  }
  assert.equal((pic2pdf.match(/class="screenshot-trigger"/g) ?? []).length, 6);
  assert.match(pic2pdf, /src="\/projects\/pic2pdf-icon.png"/);
  const galleryPaths = [...pic2pdf.matchAll(/src="\/screenshots\/pic2pdf\/([^"/]+)"/g)].map(match => match[1]);
  assert.deepEqual(galleryPaths, ['home.jpg', 'layout.jpg', 'quality.jpg', 'generation.jpg', 'library.jpg', 'settings.jpg']);
  assert.ok(tarmoqda.includes('https://tarmoqda.uz/'));
  assert.ok(tarmoqda.includes('https://play.google.com/store/apps/details?id=uz.tarmoqda.app&amp;pcampaignid=web_share'));
  assert.match(tarmoqda, /class="project-status livePublished"/);
  assert.ok(mydoners.includes('https://t.me/mydoner_bot'));
  for (const html of [tarmoqda, mydoners]) {
    assert.equal((html.match(/class="screenshot-trigger"/g) ?? []).length, 5);
    assert.match(html, /<dialog[^>]+aria-labelledby=/);
  }
}
const home = await readFile('dist/en/index.html', 'utf8');
assert.match(home, /class="portrait-flip"[^>]+aria-pressed="false"/);
assert.match(home, /src="\/me3.png"/);
assert.doesNotMatch(home, /portrait-spark/);
assert.match(home, /<button[^>]+class="portrait-hint pulse-hint"/);
assert.match(home, /class="availability availability-typing"/);
assert.equal((home.match(/>LIVE</g) ?? []).length, 0); // Status casing belongs to CSS, not translated data.
assert.equal((home.match(/>Live</g) ?? []).length, 1);
assert.match(home, />Live &amp; Published</);
assert.deepEqual(await readFile('dist/jamshidbek-boynazarov-resume.pdf'), await readFile('dist/jamshidbek-boynazarov-resume-uz.pdf'), 'Legacy resume URL must not serve obsolete information');
assert.match(about, /Tarmoqda LLC/);
// Adjacent React text expressions may be separated by hydration comments.
assert.match(about.replace(/<!--.*?-->/g, ''), /2021 — 2025/);
assert.match(about, /id="experience"/);
assert.match(await readFile('dist/404.html', 'utf8'), /noindex,follow/);
assert.ok((await stat('dist/social-preview.png')).size > 1000);
if (process.env.PREVIEW_URL) {
  assert.equal((await fetch(process.env.PREVIEW_URL + '/not-a-page')).status, 404);
  // Catch missing/permission-denied media, including previews loaded only in dialogs.
  const entries = await readdir('dist', { recursive: true, withFileTypes: true });
  const assets = entries.filter(entry => entry.isFile() && !entry.name.endsWith('.html'));
  for (let offset = 0; offset < assets.length; offset += 8) {
    await Promise.all(assets.slice(offset, offset + 8).map(async entry => {
      const path = join(entry.parentPath, entry.name);
      const url = '/' + path.replace(/^dist\//, '');
      const response = await fetch(process.env.PREVIEW_URL + url);
      assert.equal(response.status, 200, `Public asset: ${url}`);
      assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(path), `Public asset content: ${url}`);
    }));
  }
}
console.log(`PASS: ${STATIC_PATHS.length} localized pages, internal links/assets, experience, three PDFs, live project URLs, galleries, portrait, and 404.`);
