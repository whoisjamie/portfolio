import { CONTENT, LANG_OPTIONS, type Lang } from '@/constants/translations';
import { INTERACTIONS, RESUMES } from '@/constants/interactions';

/** Native disclosure works without hydration and exposes every language directly. */
export default function ResumeDownload({ lang }: { lang: Lang }) {
  return <details className="resume-picker" onKeyDown={event => {
    if (event.key === 'Escape') {
      event.currentTarget.open = false;
      event.currentTarget.querySelector('summary')?.focus();
    }
  }}>
    <summary className="btn-glow">↓ {CONTENT[lang].resume}</summary>
    <div className="resume-options" role="group" aria-label={INTERACTIONS[lang].resumeLanguage}>
      <p className="small-note">{INTERACTIONS[lang].resumeLanguage}</p>
      {[lang, ...LANG_OPTIONS.map(option => option.lang).filter(value => value !== lang)].map(value =>
        <a key={value} href={RESUMES[value].href} download hrefLang={value} type="application/pdf">
          <span>{RESUMES[value].label}</span><span className="small-note">PDF ↓</span>
        </a>)}
    </div>
  </details>;
}
