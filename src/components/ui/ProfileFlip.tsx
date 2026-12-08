import { useState } from 'react';
import { PROFILE, type Lang } from '@/constants/translations';
import { INTERACTIONS } from '@/constants/interactions';
import type { CSSProperties } from 'react';

/** The card and its hint share one flip state and native keyboard/touch behavior. */
export default function ProfileFlip({ lang, availability }: { lang: Lang; availability: string }) {
  const [flipped, setFlipped] = useState(false);
  const t = INTERACTIONS[lang];
  return <div className="portrait-control">
    <button type="button" className="portrait-flip" aria-label={t.portrait}
      aria-pressed={flipped} data-flipped={flipped}
      onClick={() => setFlipped(value => !value)}
      onKeyDown={event => { if (event.key === 'Escape') setFlipped(false); }}>
      <span className="portrait-faces" aria-hidden="true">
        <span className="portrait-front">J10X</span>
        <span className="portrait-back"><img src={PROFILE.photo} alt="" width={112} height={112} decoding="async" /></span>
      </span>
    </button>
    <button type="button" className={`portrait-hint ${flipped ? '' : 'pulse-hint'}`}
      aria-label={flipped ? t.flipBack : t.portrait} aria-pressed={flipped}
      onClick={() => setFlipped(value => !value)}
      onKeyDown={event => { if (event.key === 'Escape') setFlipped(false); }}>
      {flipped ? t.flipBack : t.flipHint} <span className="hint-arrow" aria-hidden="true">↻</span>
    </button>
    {/* CSS reveals the complete text without timers, layout shifts or repeated
        screen-reader announcements. Locale changes restart the short sequence. */}
    <p key={lang} className="availability availability-typing"
      style={{ '--typing-steps': Array.from(availability).length } as CSSProperties}>{availability}</p>
  </div>;
}
