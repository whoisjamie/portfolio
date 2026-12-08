import { useSound } from '@/hooks/useSound';
import { CONTENT, TABS, type Lang, type Tab } from '@/constants/translations';
import { sectionPath } from '@/lib/routes';
import { MOBILE_NAV_LABELS } from '@/constants/interactions';

export default function MobileNav({ activeTab, lang }: { activeTab: Tab; lang: Lang }) {
  const { play } = useSound();
  return <nav className="mobile-nav" aria-label={CONTENT[lang].navigation}>
    {TABS.map(tab => <a key={tab} href={sectionPath(lang, tab)} onClick={() => play('/click2.mp3')}
      aria-label={CONTENT[lang].nav[tab]} aria-current={activeTab === tab ? 'page' : undefined}>{MOBILE_NAV_LABELS[lang][tab]}</a>)}
  </nav>;
}
