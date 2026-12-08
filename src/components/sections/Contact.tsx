import { CONTENT, PROFILE, SOCIAL, type Lang } from "@/constants/translations";
import SectionFrame from "@/components/ui/SectionFrame";
import CopyEmail from '@/components/ui/CopyEmail';
import ResumeDownload from '@/components/ui/ResumeDownload';

export default function ContactSection({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  return <SectionFrame command="cat contact.json" title={t.contact} intro={t.contactIntro}>
    <div className="contact-grid">
      <section className="glass-panel panel-body flex flex-col gap-5">
        <div><p className="eyebrow">{t.preferred}</p><h2 className="mt-2">{t.email}</h2></div>
        <dl className="contact-data">
          <div><dt>{t.email}</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
          <div><dt>{t.phone}</dt><dd><a href={PROFILE.phoneHref}>{PROFILE.phone}</a></dd></div>
          <div><dt>{t.locationLabel}</dt><dd>{t.location}</dd></div>
        </dl>
        <div className="line-h" />
        <p className="availability"><span className="status-dot" />{t.available}</p>
        <p className="prose-copy">{t.availability}</p>
        <a className="btn-glow primary self-start" href={`mailto:${PROFILE.email}`}>{t.contactAction} ↗</a>
        <CopyEmail lang={lang} />
        <ResumeDownload lang={lang} />
      </section>
      <section className="glass-panel panel-body flex flex-col gap-5">
        <h2>{t.profiles}</h2>
        <div className="profile-links">{SOCIAL.map(s => <a key={s.label} href={s.href} target="_blank" rel="noreferrer"><span>{s.label}</span><span aria-hidden="true">↗</span></a>)}</div>
        <a className="small-note coffee-link" href={PROFILE.coffee} target="_blank" rel="noreferrer">☕ {t.coffee} ↗</a>
      </section>
    </div>
    <p className="small-note">{t.contactFooter}</p>
  </SectionFrame>;
}
