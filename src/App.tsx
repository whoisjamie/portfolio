import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { type Lang } from '@/constants/translations';
import { isLang, localizedPath, parseRoute } from '@/lib/routes';
import { usePageMetadata } from '@/hooks/usePageMetadata';
import BootScreen from '@/components/boot/BootScreen';
import Shell from '@/components/layout/Shell';

export default function App({ initialPath = '/' }: { initialPath?: string }) {
  const [path, setPath] = useState(initialPath);
  const [booting, setBooting] = useState(false);
  const currentPath = useRef(initialPath);
  const positions = useRef(new Map<string, number>());
  const restore = useRef<number | undefined>(undefined);
  const route = parseRoute(path);
  usePageMetadata(path);

  // Section content scrolls inside the fixed shell, not on window. Remember its
  // position before navigating so Back/Forward can restore the correct panel.
  const navigate = useCallback((next: string, replace = false, pop = false) => {
    if (next === currentPath.current) {
      const target = parseRoute(next).hash;
      if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' });
      else document.querySelector('.section-scroll')?.scrollTo({ top: 0 });
      return;
    }
    positions.current.set(currentPath.current, document.querySelector('.section-scroll')?.scrollTop ?? 0);
    restore.current = pop ? positions.current.get(next) : undefined;
    if (!pop) window.history[replace ? 'replaceState' : 'pushState']({}, '', next);
    currentPath.current = next;
    setPath(next);
  }, []);

  useEffect(() => {
    if (window.location.pathname === '/') {
      let chosen: Lang = 'en';
      try { const saved = localStorage.getItem('jamie10x.language'); if (isLang(saved)) chosen = saved;
        else chosen = navigator.languages.map(value => value.split('-')[0].toLowerCase()).find(isLang) ?? 'en';
      } catch { chosen = navigator.language.startsWith('uz') ? 'uz' : navigator.language.startsWith('ru') ? 'ru' : 'en'; }
      navigate(localizedPath(window.location.pathname + window.location.hash, chosen), true);
    }
    try {
      const initialRoute = parseRoute(window.location.pathname);
      if (!sessionStorage.getItem('jamie10x.booted') && initialRoute.valid && initialRoute.tab === 'Home' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setBooting(true);
    } catch { /* Optional introduction; skip if session storage is unavailable. */ }
    const onPop = () => navigate(window.location.pathname + window.location.hash, false, true);
    window.addEventListener('popstate', onPop);
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.removeEventListener('popstate', onPop); window.history.scrollRestoration = previousRestoration; };
  }, [navigate]);

  const finishBoot = useCallback(() => {
    setBooting(false);
    try { sessionStorage.setItem('jamie10x.booted', '1'); } catch { /* No persistent preference required. */ }
  }, []);

  // Enhance same-site links only; PDF downloads, external sites and new-tab
  // gestures must retain their normal browser behavior.
  function onLink(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as Element).closest('a');
    if (!anchor || anchor.target || anchor.hasAttribute('download') || anchor.getAttribute('href') === '#main-content') return;
    const url = new URL(anchor.href);
    if (url.origin !== window.location.origin || !isLang(url.pathname.split('/')[1])) return;
    event.preventDefault();
    navigate(url.pathname + url.hash);
  }
  function changeLanguage(lang: Lang) {
    try { localStorage.setItem('jamie10x.language', lang); } catch { /* Keep navigation usable. */ }
    navigate(localizedPath(path, lang));
  }
  return <div onClick={onLink}>
    <div inert={booting}><Shell path={path} scrollTop={restore.current} onNavigate={navigate} onLangChange={changeLanguage} /></div>
    {booting && <div className="boot-overlay"><BootScreen lang={route.lang} onBoot={finishBoot} /></div>}
  </div>;
}
