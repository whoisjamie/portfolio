import { useSound } from '@/hooks/useSound';
import { CONTENT, LANG_OPTIONS, TABS, type Tab, type Lang } from '@/constants/translations';
import { UI } from '@/constants/ui';
import { sectionPath } from '@/lib/routes';

export default function NavBar({ activeTab, lang, onLangChange }: {
  activeTab: Tab; lang: Lang; onLangChange: (lang: Lang) => void;
}) {
  const { play, muted, toggle } = useSound();
  return <header className="site-header">
    <a className="brand-link" href={sectionPath(lang)} aria-label="whoisjamie">
      <img src="/favicon.svg" alt="" width={26} height={26} /><span>WHOISJAMIE</span>
    </a>
    <nav className="desktop-nav" aria-label={CONTENT[lang].navigation}>
      {TABS.map(tab => <a key={tab} className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
        href={sectionPath(lang, tab)} onClick={() => play('/click2.mp3')}
        aria-current={activeTab === tab ? 'page' : undefined}>{CONTENT[lang].nav[tab]}</a>)}
    </nav>
    <div className="header-controls">
      <button className="sound-toggle" type="button" onClick={toggle} aria-pressed={muted}
        aria-label={UI[lang].soundOn} title={muted ? UI[lang].soundOff : UI[lang].soundOn}>
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4Z" />
          {muted ? <path d="m16 9 6 6m0-6-6 6" /> : <><path d="M15 8a6 6 0 0 1 0 8" /><path d="M18 4a11 11 0 0 1 0 16" /></>}
        </svg>
      </button>
      <select value={lang} onChange={event => onLangChange(event.target.value as Lang)} aria-label={CONTENT[lang].language}>
        {LANG_OPTIONS.map(option => <option key={option.lang} value={option.lang} lang={option.lang}>{option.native}</option>)}
      </select>
    </div>
  </header>;
}
