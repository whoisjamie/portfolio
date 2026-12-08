import { useEffect, useRef } from 'react';
import { useSound } from '@/hooks/useSound';
import { CONTENT, TABS, type Lang } from '@/constants/translations';
import { UI } from '@/constants/ui';
import { parseRoute, sectionPath } from '@/lib/routes';
import NavBar from './NavBar';
import MobileNav from './MobileNav';
import HomeSection from '@/components/sections/Home';
import AboutSection from '@/components/sections/About';
import SkillsSection from '@/components/sections/Skills';
import ProjectsSection, { ProjectDetail } from '@/components/sections/Projects';
import ContactSection from '@/components/sections/Contact';
import CertificatesSection from '@/components/sections/Certificates';
import { CERTIFICATE_UI } from '@/constants/certificates';
import SectionFrame from '@/components/ui/SectionFrame';
import ScanLines from '@/components/ui/ScanLines';
import CursorGlow from '@/components/ui/CursorGlow';

export default function Shell({ path, scrollTop, onNavigate, onLangChange }: {
  path: string; scrollTop: number | undefined; onNavigate: (path: string) => void; onLangChange: (lang: Lang) => void;
}) {
  const { lang, tab, project, certificates, valid, hash } = parseRoute(path);
  const mainRef = useRef<HTMLElement>(null);
  const mounted = useRef(false);
  const { play } = useSound();
  // Restore after the section mounts. Hash links take priority only when there
  // is no Back/Forward scroll position to recover.
  useEffect(() => {
    const main = mainRef.current;
    const scroller = main?.querySelector('.section-scroll');
    if (mounted.current) main?.focus({ preventScroll: true });
    mounted.current = true;
    if (scroller && scrollTop !== undefined) scroller.scrollTop = scrollTop;
    else if (hash && document.getElementById(hash)) document.getElementById(hash)?.scrollIntoView({ block: 'start' });
    else if (scroller) scroller.scrollTop = 0;
  }, [path, hash, scrollTop]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      // Never steal editing keys or move the page behind an open screenshot.
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        document.querySelector('dialog[open]') ||
        (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, button, a, summary, [contenteditable=true]'))) return;
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault(); play('/click1.mp3');
      const index = (TABS.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
      onNavigate(sectionPath(lang, TABS[index]));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lang, tab, onNavigate, play]);
  function content() {
    if (!valid) return <SectionFrame command="404" title={UI[lang].notFound} intro={UI[lang].notFoundText}><a className="btn-glow primary self-start" href={sectionPath(lang)}>{UI[lang].home} →</a></SectionFrame>;
    if (project) return <ProjectDetail project={project} lang={lang} />;
    if (certificates) return <CertificatesSection lang={lang} />;
    switch (tab) {
      case 'Home': return <HomeSection lang={lang} />;
      case 'About': return <AboutSection lang={lang} />;
      case 'Projects': return <ProjectsSection lang={lang} />;
      case 'Skills': return <SkillsSection lang={lang} />;
      case 'Contact': return <ContactSection lang={lang} />;
    }
  }
  return <div className="app-shell">
    <CursorGlow key={path} />
    <ScanLines />
    <a className="skip-link" href="#main-content">{CONTENT[lang].skip}</a>
    <NavBar activeTab={tab} lang={lang} onLangChange={onLangChange} />
    <main id="main-content" ref={mainRef} tabIndex={-1} className="main-content" aria-label={certificates ? CERTIFICATE_UI[lang].title : CONTENT[lang].nav[tab]}>
      <div className="section-mount" key={path.split('#')[0]}>{content()}</div>
    </main>
    <MobileNav activeTab={tab} lang={lang} />
  </div>;
}
