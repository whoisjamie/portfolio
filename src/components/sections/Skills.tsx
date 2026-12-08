import { CONTENT, type Lang } from "@/constants/translations";
import { BEYOND_SKILLS, LEARNING } from "@/constants/skills";
import { UI } from '@/constants/ui';
import { CERTIFICATE_UI } from '@/constants/certificates';
import SectionFrame, { Badges } from "@/components/ui/SectionFrame";

export default function SkillsSection({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  return <SectionFrame command="cat skills.json" title={t.skills} intro={t.skillsIntro}>
    <section className="content-group">
      <h2>{t.android}</h2>
      <div className="grid lg:grid-cols-3 gap-4">{t.expertise.map(item => <article className="glass-panel panel-body flex flex-col gap-4" key={item.title}><h3>{item.title}</h3><p className="prose-copy">{item.text}</p><div className="mt-auto"><Badges items={item.items} /></div></article>)}</div>
    </section>
    <section className="content-group"><h2>{UI[lang].proof}</h2><div className="work-strip">
      {[['tarmoqda', 'Tarmoqda', 'Kotlin Multiplatform / Ktor / Room'], ['mydoners', 'MyDoners', 'Jetpack Compose / REST APIs / Socket.io'], ['pic2pdf', 'Pic2PDF', 'Android / PDF']].map(([id, name, stack]) => <a className="work-link" key={id} href={`/${lang}/projects/${id}`}><strong>{name} ↗</strong><span className="small-note">{stack}</span></a>)}
    </div></section>
    <section className="content-group">
      <div className="card-heading"><h2>{t.beyond}</h2><span className="small-note">{t.working}</span></div>
      <div className="beyond-stack">{BEYOND_SKILLS.slice(0, 5).map((items, i) => <article key={t.skillCategories[i]}><h3>{t.skillCategories[i]}</h3><Badges items={items} /></article>)}</div>
    </section>
    <section className="content-group"><h2>{t.learning}</h2><Badges items={LEARNING[lang].filter((_, i) => [5, 8, 10, 11].includes(i))} /><a className="text-link" href={`/${lang}/certificates`}>{CERTIFICATE_UI[lang].related} →</a></section>
  </SectionFrame>;
}
