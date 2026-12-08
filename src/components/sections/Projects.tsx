import { PROJECTS, type Project } from '@/constants/projects';
import { CONTENT, type Lang } from '@/constants/translations';
import { UI } from '@/constants/ui';
import { sectionPath } from '@/lib/routes';
import SectionFrame, { Badges } from '@/components/ui/SectionFrame';
import ProjectVisual from '@/components/ui/ProjectVisual';
import ProjectGallery from '@/components/ui/ProjectGallery';
import { INTERACTIONS } from '@/constants/interactions';
export default function ProjectsSection({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  return <SectionFrame command="ls ./projects" title={t.projects} intro={t.projectsIntro}>
    <div className="projects-grid">{PROJECTS.map(project => <article className="project-card compact-project" key={project.id}>
      <ProjectVisual project={project} lang={lang} />
      <div className="project-card-copy">
        <div className="project-heading"><h2>{project.name}</h2><span className={`project-status ${project.status}`}>{t.status[project.status]}</span></div>
        <p className="prose-copy">{project.content[lang].description}</p>
        <p className="accent-note">{project.content[lang].role}</p>
        <Badges items={project.stack.slice(0, 4)} />
        <a className="btn-glow project-detail-link" href={`/${lang}/projects/${project.id}`} aria-label={`${UI[lang].details} — ${project.name}`}>{UI[lang].details} →</a>
      </div>
    </article>)}</div>
  </SectionFrame>;
}
export function ProjectDetail({ project, lang }: { project: Project; lang: Lang }) {
  const t = CONTENT[lang], u = UI[lang], p = project.content[lang];
  const links = [
    { href: project.github, label: t.source },
    { href: project.demo, label: INTERACTIONS[lang].website },
    { href: project.play, label: t.play },
    { href: project.telegram, label: INTERACTIONS[lang].telegram },
  ].filter(link => link.href);
  const architecture = project.architecture;
  return <SectionFrame command={`cat projects/${project.id}.md`} title={project.name} intro={p.description}>
    <a className="text-link self-start" href={sectionPath(lang, 'Projects')}>← {u.back}</a>
    <div className="project-detail-grid">
      <ProjectVisual project={project} lang={lang} />
      <section className="content-group">
        <div className="flex flex-wrap gap-3 items-center"><span className={`project-status ${project.status}`}>{t.status[project.status]}</span>{project.year && <span className="small-note">{project.year}</span>}</div>
        <h2>{t.contribution}</h2><p className="accent-note">{p.role}</p><p className="prose-copy">{p.contribution}</p>
        <div className="flex flex-wrap gap-3">{links.map(link => <a className="btn-glow primary" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
        {project.id === 'tarmoqda' && <a className="text-link" href={`${sectionPath(lang, 'About')}#experience`}>{t.experience} · Tarmoqda LLC →</a>}
      </section>
    </div>
    <ProjectGallery projectId={project.id} lang={lang} />
    {architecture && <section className="content-group"><h2>{u.overview}</h2><div className="architecture-strip">{architecture.map((layer, i) => <div key={layer}><span className="eyebrow">0{i + 1}</span><p>{layer}</p></div>)}</div></section>}
    <section className="content-group"><h2>{u.decisions}</h2><div className="engineering-grid">{u.engineering[project.id].map(item => <article key={item.title}><h3>{item.title}</h3><p className="prose-copy mt-3">{item.text}</p></article>)}</div></section>
    <section className="content-group"><h2>{t.features}</h2><ul className="detail-list">{p.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
    <section className="content-group"><h2>{u.stack}</h2><Badges items={project.stack} /></section>
  </SectionFrame>;
}
