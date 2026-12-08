import type { Project } from '@/constants/projects';
import type { Lang } from '@/constants/translations';
import { UI } from '@/constants/ui';

export default function ProjectVisual({ project, lang }: { project: Project; lang: Lang }) {
  const screenshot = project.visual.kind === 'screenshot';
  const icon = project.visual.kind === 'icon';
  const caption = icon ? { en: 'App icon', uz: 'Ilova belgisi', ru: 'Значок приложения' }[lang] : screenshot ? UI[lang].screenshot : UI[lang].branding;
  return <figure className={`project-visual ${screenshot ? 'custom-screenshot' : icon ? 'app-icon' : ''}`}>
    <div className="project-art">
      <img src={project.visual.src} alt={`${project.name} — ${caption}`} width={screenshot ? 166 : icon ? 144 : 88} height={screenshot ? 296 : icon ? 144 : 88} loading="lazy" decoding="async" />
      {!screenshot && <strong>{project.name}</strong>}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
