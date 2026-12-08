import { CONTENT, PROFILE, TABS, type Lang, type Tab } from '@/constants/translations';
import { PROJECTS } from '@/constants/projects';
import { CERTIFICATE_UI } from '@/constants/certificates';

export const LANGS: Lang[] = ['en', 'uz', 'ru'];
export function isLang(value: string | null): value is Lang {
  return LANGS.includes(value as Lang);
}
export function sectionPath(lang: Lang, tab: Tab = 'Home') {
  return `/${lang}${tab === 'Home' ? '' : `/${tab.toLowerCase()}`}`;
}
export function parseRoute(path: string) {
  const [pathname, hash = ''] = path.split('#');
  const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  const lang: Lang = isLang(parts[0]) ? parts[0] : 'en';
  const certificates = parts[1] === 'certificates' && parts.length === 2;
  const tab = certificates ? 'About' : TABS.find(item => item.toLowerCase() === parts[1]) ?? 'Home';
  const project = parts[1] === 'projects' ? PROJECTS.find(item => item.id === parts[2]) : undefined;
  const valid = parts.length === 0 || (isLang(parts[0]) && (parts.length === 1 ||
    certificates || (parts.length === 2 && parts[1] !== 'home' && TABS.some(item => item.toLowerCase() === parts[1])) ||
    (parts.length === 3 && !!project)));
  return { lang, tab, project, certificates, valid, hash, pathname };
}
export function localizedPath(path: string, lang: Lang) {
  const route = parseRoute(path);
  return (route.certificates ? `/${lang}/certificates` : sectionPath(lang, route.tab) + (route.project ? `/${route.project.id}` : '')) + (route.hash ? `#${route.hash}` : '');
}
export const SITE_URL = (() => {
  const value = import.meta.env.VITE_SITE_URL;
  if (!value) return '';
  try { const url = new URL(value); return /^https?:$/.test(url.protocol) ? url.origin : ''; } catch { return ''; }
})();
export function pageMeta(path: string) {
  const route = parseRoute(path);
  const t = CONTENT[route.lang];
  const title = route.certificates ? `${CERTIFICATE_UI[route.lang].title} — ${PROFILE.name}` : route.project ? `${route.project.name} — ${PROFILE.name}` :
    `${PROFILE.name} — ${route.tab === 'Home' ? t.title : t.nav[route.tab]}`;
  const descriptions = { Home: t.intro, About: t.aboutParagraphs[0], Projects: t.projectsIntro, Skills: t.skillsIntro, Contact: t.contactIntro };
  return { title, description: route.certificates ? CERTIFICATE_UI[route.lang].intro : route.project?.content[route.lang].description ?? descriptions[route.tab],
    canonical: SITE_URL ? SITE_URL + localizedPath(path, route.lang).split('#')[0] : '',
    image: `${SITE_URL}/social-preview.png`, lang: route.lang, valid: route.valid };
}
export const STATIC_PATHS = ['/', ...LANGS.flatMap(lang => [
  ...TABS.map(tab => sectionPath(lang, tab)), ...PROJECTS.map(project => `/${lang}/projects/${project.id}`),
  `/${lang}/certificates`,
])];
