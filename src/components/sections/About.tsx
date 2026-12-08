import { CONTENT, type Lang } from "@/constants/translations";
import SectionFrame, { Badges, TerminalHeader } from "@/components/ui/SectionFrame";
import { sectionPath } from '@/lib/routes';
import { CAREER } from '@/constants/career';
import { CERTIFICATE_UI } from '@/constants/certificates';
import { CertificateCollection } from './Certificates';

export default function AboutSection({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  return <SectionFrame command="cat about.md" title={t.about}>
    <nav className="section-shortcuts" aria-label={t.about}>
      {[["experience", t.experience], ["education", t.educationHeading], ["certificates", CERTIFICATE_UI[lang].title], ["architecture", t.architecture]].map(([id, label]) => <a className="btn-glow" key={id} href={`${sectionPath(lang, 'About')}#${id}`}>{label} ↓</a>)}
    </nav>
    <article className="glass-panel">
      <TerminalHeader file="about.md" />
      <div className="panel-body flex flex-col gap-4">{t.aboutParagraphs.map(p => <p key={p} className="prose-copy">{p}</p>)}</div>
    </article>
    <section className="content-group" id="achievements">
      <h2>{t.achievements}</h2>
      <ul className="detail-list">{t.achievementsList.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="content-group experience-timeline" id="experience">
      <h2>{t.experience}</h2>
      <article className="glass-panel panel-body experience-card">
        <div className="card-heading"><div><h3>{t.softwareEngineer}</h3><p className="accent-note">{CAREER.tarmoqda.company}</p></div><span className="small-note">{CAREER.tarmoqda.start} — {t.present}</span></div>
        <ul className="detail-list">{t.tarmoqdaWork.map(item => <li key={item}>{item}</li>)}</ul>
        <Badges items={["Kotlin", "Kotlin Multiplatform", "Android", "REST APIs", "Git / GitHub"]} />
        <a className="text-link" href={`/${lang}/projects/tarmoqda`}>Tarmoqda →</a>
      </article>
      <article className="glass-panel panel-body experience-card">
        <div className="card-heading"><h3>{t.freelance}</h3><span className="small-note">{CAREER.freelance.start} — {CAREER.freelance.end}</span></div>
        <ul className="detail-list">{t.freelanceWork.map(item => <li key={item}>{item}</li>)}</ul>
      </article>
    </section>
    <section className="content-group" id="education">
      <h2>{t.educationHeading}</h2>
      <div className="glass-panel panel-body">
        <div className="card-heading"><h3>{t.degree}</h3><span className="small-note">{CAREER.education.start} — {CAREER.education.end}</span></div>
        <p className="accent-note mt-2">{t.university}</p><p className="prose-copy mt-4">{t.educationText}</p>
      </div>
    </section>
    <section className="content-group" id="certificates">
      <div className="card-heading"><h2>{CERTIFICATE_UI[lang].title}</h2><a className="text-link" href={`/${lang}/certificates`}>{CERTIFICATE_UI[lang].all} →</a></div>
      <CertificateCollection lang={lang} featured />
    </section>
    <section className="content-group" id="architecture">
      <h2>{t.architecture}</h2>
      <div className="grid md:grid-cols-2 gap-4">{t.principles.map(p => <article className="glass-panel panel-body" key={p.title}><h3>{p.title}</h3><p className="prose-copy mt-3">{p.text}</p></article>)}</div>
    </section>
    <section className="glass-panel panel-body flex flex-col gap-4"><h2>{t.languages}</h2><Badges items={t.languageLevels} /><h3 className="mt-2">{t.interests}</h3><p className="prose-copy">{t.interestsText}</p></section>
  </SectionFrame>;
}
