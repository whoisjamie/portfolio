import { useEffect } from 'react';
import { LANGS, localizedPath, pageMeta, SITE_URL } from '@/lib/routes';

/** Keep client navigation in sync with the metadata emitted by entry-server.tsx. */
export function usePageMetadata(path: string) {
  useEffect(() => {
    const meta = pageMeta(path);
    const title = meta.valid ? meta.title : '404 — whoisjamie';
    document.documentElement.lang = meta.lang;
    document.title = title;
    const setMeta = (selector: string, content: string) => document.querySelector(selector)?.setAttribute('content', content);
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:locale"]', { en: 'en_US', uz: 'uz_UZ', ru: 'ru_RU' }[meta.lang]);
    setMeta('meta[name="robots"]', meta.valid ? 'index,follow' : 'noindex,follow');
    if (!SITE_URL) return;

    // A client-side 404 must not inherit the previous page's canonical URL.
    if (!meta.valid) {
      document.querySelectorAll('link[rel="canonical"], link[hreflang], meta[property="og:url"]').forEach(node => node.remove());
      return;
    }
    const ensureLink = (selector: string, rel: string) => {
      let link = document.querySelector<HTMLLinkElement>(selector);
      if (!link) { link = document.createElement('link'); link.rel = rel; document.head.append(link); }
      return link;
    };
    ensureLink('link[rel="canonical"]', 'canonical').href = meta.canonical;
    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) { ogUrl = document.createElement('meta'); ogUrl.setAttribute('property', 'og:url'); document.head.append(ogUrl); }
    ogUrl.content = meta.canonical;
    for (const lang of LANGS) {
      const alternate = ensureLink(`link[hreflang="${lang}"]`, 'alternate');
      alternate.hreflang = lang;
      alternate.href = SITE_URL + localizedPath(path, lang).split('#')[0];
    }
  }, [path]);
}
