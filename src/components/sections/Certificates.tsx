import { useEffect, useId, useRef, useState } from 'react';
import type { Lang } from '@/constants/translations';
import { CERTIFICATES, CERTIFICATE_UI, certificateDate, certificateFile, type Certificate } from '@/constants/certificates';
import SectionFrame from '@/components/ui/SectionFrame';

/** Share the featured card with About; download links always serve original PDFs. */
export function CertificateCollection({ lang, featured = false }: { lang: Lang; featured?: boolean }) {
  const t = CERTIFICATE_UI[lang];
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const heading = useId();
  useEffect(() => { if (selected && !dialog.current?.open) dialog.current?.showModal(); }, [selected]);
  function card(c: Certificate) {
    return <article className={`glass-panel certificate-card ${c.group === 'professional' ? 'certificate-featured' : ''}`} key={c.id}>
      <button className="certificate-thumb" type="button" aria-label={`${t.preview}: ${c.title}`} onClick={event => { trigger.current = event.currentTarget; setZoomed(false); setSelected(c); }}>
        <img src={certificateFile(c.id, 'thumb')} alt={c.title} width={600} height={464} loading="lazy" decoding="async" />
        <span>{t.preview} ↗</span>
      </button>
      <div className="certificate-copy">
        <span className="small-note">{c.group === 'professional' ? t.professional : t.course}</span>
        <h3>{c.title}</h3><p className="accent-note">{c.issuer}</p>
        <time className="small-note" dateTime={c.date}>{certificateDate(c.date, lang)}</time>
        {c.group === 'professional' && <p className="prose-copy">{t.program}</p>}
        <div className="certificate-actions">
          <a className="text-link" href={certificateFile(c.id, 'pdf')} download>{t.download} ↓</a>
          {c.verify && <a className="text-link" href={c.verify} target="_blank" rel="noreferrer">{t.verify} ↗</a>}
          {c.badge && <a className="text-link" href={c.badge} target="_blank" rel="noreferrer">{t.badge} ↗</a>}
        </div>
      </div>
    </article>;
  }
  return <>
    {featured ? card(CERTIFICATES[0]) : <>
      <section className="content-group"><h2>{t.professional}</h2>{card(CERTIFICATES[0])}</section>
      <section className="content-group"><h2>{t.courses}</h2><p className="prose-copy">{t.courseNote}</p><div className="certificate-grid">{CERTIFICATES.filter(c => c.group === 'courses').map(card)}</div></section>
      <section className="content-group"><h2>{t.learning}</h2><p className="prose-copy">{t.learningNote}</p><div className="certificate-grid">{CERTIFICATES.filter(c => c.group === 'learning').map(card)}</div></section>
    </>}
    <dialog ref={dialog} className="screenshot-dialog certificate-dialog" aria-labelledby={heading}
      onClose={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }); }}
      onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]');
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}>
      {selected && <>
        <header><p id={heading}>{selected.title}</p><button className="btn-glow" type="button" onClick={() => dialog.current?.close()}>{t.close} ×</button></header>
        <div className="certificate-toolbar"><button type="button" className="btn-glow" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>{zoomed ? t.fit : t.zoom}</button><a className="text-link" href={certificateFile(selected.id, 'pdf')} target="_blank" rel="noreferrer">{t.original} ↗</a><a className="text-link" href={certificateFile(selected.id, 'pdf')} download>{t.download} ↓</a></div>
        {/* An image preview avoids eagerly loading PDF readers for all cards.
            Focusable scroll area supports keyboard panning when zoomed. */}
        <div className={`certificate-preview ${zoomed ? 'is-zoomed' : ''}`} tabIndex={0} role="region" aria-label={`${t.preview}: ${selected.title}`}><img src={certificateFile(selected.id, 'preview')} alt={selected.title} /></div>
      </>}
    </dialog>
  </>;
}

export default function CertificatesSection({ lang }: { lang: Lang }) {
  const t = CERTIFICATE_UI[lang];
  return <SectionFrame command="ls certificates/" title={t.title} intro={t.intro}>
    <a className="text-link" href={`/${lang}/about#certificates`}>← {t.back}</a>
    <CertificateCollection lang={lang} />
  </SectionFrame>;
}
