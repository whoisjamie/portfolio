import { useEffect, useId, useRef, useState } from 'react';
import { PROJECT_MEDIA, type ProjectScreenshot } from '@/constants/projectMedia';
import { INTERACTIONS } from '@/constants/interactions';
import type { Lang } from '@/constants/translations';

/** Native dialog supplies focus trapping, Escape, and an inert page underneath. */
export default function ProjectGallery({ projectId, lang }: { projectId: string; lang: Lang }) {
  const [selected, setSelected] = useState<ProjectScreenshot | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const captionId = useId();
  const t = INTERACTIONS[lang];
  const screenshots = PROJECT_MEDIA[projectId] ?? [];

  useEffect(() => {
    const element = dialog.current;
    if (selected && element && !element.open) element.showModal();
  }, [selected]);

  if (!screenshots.length) return null;
  return <section className="content-group">
    <div><h2>{t.gallery}</h2><p className="small-note">{t.galleryHint}</p></div>
    <div className="screenshot-gallery">
      {screenshots.map(shot => <figure key={shot.src} className={shot.landscape ? 'landscape-shot' : ''}>
        <button type="button" className="screenshot-trigger" aria-label={`${t.enlarge}: ${shot.caption[lang]}`}
          onClick={event => { trigger.current = event.currentTarget; setSelected(shot); }}>
          <img src={shot.src} alt={shot.caption[lang]} loading="lazy" decoding="async" />
          <span className="enlarge-mark" aria-hidden="true">↗</span>
        </button>
        <figcaption>{shot.caption[lang]}</figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} className="screenshot-dialog" aria-labelledby={captionId}
      onKeyDown={event => {
        // Explicitly cycle the two controls; some embedded browsers otherwise
        // move focus to browser chrome at the end of the native dialog order.
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}
      onClose={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }); }}>
      {selected && <>
        <header><p id={captionId}>{selected.caption[lang]}</p><button type="button" className="btn-glow" onClick={() => dialog.current?.close()}>{t.close} ×</button></header>
        <div className="screenshot-full"><img src={selected.src} alt={selected.caption[lang]} /></div>
        <a className="text-link screenshot-original" href={selected.src} target="_blank" rel="noreferrer">{t.original} ↗</a>
      </>}
    </dialog>
  </section>;
}
