import { renderToString } from 'react-dom/server';
import App from './App';
import { LANGS, localizedPath, pageMeta, SITE_URL, STATIC_PATHS } from './lib/routes';
export { STATIC_PATHS, SITE_URL };
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
export function renderPage(path: string) {
  const meta = pageMeta(path);
  const title = meta.valid ? meta.title : `404 — whoisjamie`;
  const metadata = `<title>${escape(title)}</title>
    <meta name="description" content="${escape(meta.description)}" />
    <meta name="robots" content="${meta.valid ? 'index,follow' : 'noindex,follow'}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="whoisjamie" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(meta.description)}" />
    <meta property="og:locale" content="${{ en: 'en_US', uz: 'uz_UZ', ru: 'ru_RU' }[meta.lang]}" />
    <meta property="og:image" content="${escape(meta.image)}" />
    <meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    ${SITE_URL && meta.valid ? `<link rel="canonical" href="${escape(meta.canonical)}" /><meta property="og:url" content="${escape(meta.canonical)}" />` + LANGS.map(lang => `<link rel="alternate" hreflang="${lang}" href="${escape(SITE_URL + localizedPath(path, lang).split('#')[0])}" />`).join('') : ''}`;
  return { html: renderToString(<App initialPath={path} />), metadata, lang: meta.lang };
}
