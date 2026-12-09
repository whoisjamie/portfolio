import { CONTENT, PROFILE, SOCIAL, type Lang } from '@/constants/translations';
import { PROJECTS } from '@/constants/projects';
import { UI } from '@/constants/ui';
import { sectionPath } from '@/lib/routes';
import GridBg from '@/components/ui/GridBg';
import CursorBlink from '@/components/ui/CursorBlink';
import { Badges, Command, TerminalHeader } from '@/components/ui/SectionFrame';
import ProfileFlip from '@/components/ui/ProfileFlip';
import ResumeDownload from '@/components/ui/ResumeDownload';
import CopyEmail from '@/components/ui/CopyEmail';
import { CAREER } from '@/constants/career';

export default function HomeSection({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  const u = UI[lang];
  return <div className="section-scroll"><GridBg />
    <div className="home-content refreshed-home">
      <section className="hero-copy">
        <div className="hero-brandline">
          <ProfileFlip lang={lang} availability={t.available} />
        </div>
        <div><p className="eyebrow">{t.title}</p><h1 className="profile-name">{PROFILE.name}</h1><p className="hero-statement">{u.hero}</p></div>
        <div className="hero-actions">
          <a className="btn-glow primary" href={sectionPath(lang, 'Projects')}>{t.projectsAction} →</a>
          <ResumeDownload lang={lang} />
        </div>
        <div className="hero-contact"><a className="text-link" href={`mailto:${PROFILE.email}`}>{t.contactAction} ↗</a><CopyEmail lang={lang} /></div>
        <p className="prose-copy">{t.intro}</p>
        <Badges items={['Kotlin', 'Jetpack Compose', 'Android', 'Kotlin Multiplatform']} />
        <div className="hero-socials">{SOCIAL.slice(0, 3).map(s => <a className="text-link" key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>)}</div>
      </section>
      <aside className="hero-side">
        <section className="glass-panel hero-terminal" aria-label={t.title}>
          <TerminalHeader file="profile.sh" />
          <div className="terminal-body">
            <Command>whoami</Command>
            <div className="hero-identity"><p>{t.softwareEngineer}</p><span>Kotlin / Jetpack Compose / KMP</span></div>
            <dl className="terminal-data">
              {[[t.terminalLabels.location, t.location], [t.terminalLabels.focus, t.focus], [t.terminalLabels.education, t.education]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <div className="line-h" />
            <a className="current-role" href={`${sectionPath(lang, 'About')}#experience`}><span className="eyebrow">{u.current}</span><strong>{t.softwareEngineer}</strong><span className="small-note">{CAREER.tarmoqda.start} — {t.present} · KMP</span><span className="text-link">{t.experience} →</span></a>
            <div className="flex items-center gap-2" aria-hidden="true"><span className="small-note">whoisjamie@portfolio:~$</span><CursorBlink /></div>
          </div>
        </section>
        <p className="small-note">{t.since} · {t.location}</p>
      </aside>
      <section className="home-work content-group">
        <div className="card-heading"><h2>{u.selected}</h2><a className="text-link" href={sectionPath(lang, 'Projects')}>{u.back} →</a></div>
        <div className="work-strip">{PROJECTS.map(project => <a className="work-link" key={project.id} href={`/${lang}/projects/${project.id}`}>
          <span className="eyebrow">{t.status[project.status]}</span><strong>{project.name} <span aria-hidden="true">↗</span></strong><span className="small-note">{project.content[lang].role}</span>
        </a>)}</div>
      </section>
    </div>
  </div>;
}
