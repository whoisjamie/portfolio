// Read the actual TypeScript portfolio data through Vite, not fragile regexes.
// JSON goes to stdout for the PDF generator; nothing is written into public/.
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const server = await createServer({ root, logLevel: 'silent', server: { middlewareMode: true, hmr: false } });
try {
  const { PROFILE, SOCIAL, CONTENT } = await server.ssrLoadModule('/src/constants/translations.ts');
  const { CAREER } = await server.ssrLoadModule('/src/constants/career.ts');
  const { PROJECTS } = await server.ssrLoadModule('/src/constants/projects.ts');
  const { BEYOND_SKILLS } = await server.ssrLoadModule('/src/constants/skills.ts');
  process.stdout.write(JSON.stringify({ profile: PROFILE, social: SOCIAL, content: CONTENT, career: CAREER, projects: PROJECTS, beyond: BEYOND_SKILLS }));
} finally { await server.close(); }
