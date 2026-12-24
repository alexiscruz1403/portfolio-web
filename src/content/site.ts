import type { TechName } from './tech';
import type { Locale, ProjectId, SkillGroupId } from './types';

export const SITE_URL = 'https://alexis-cruz.website';

export const PATHS: Record<Locale, string> = { es: '/', en: '/en' };

export const CONTACT = {
  email: 'jr.alexis.cruz.2003@gmail.com',
  phone: '3873597373',
  phoneHref: 'tel:+543873597373',
  linkedin: 'https://www.linkedin.com/in/jr-alexis-cruz',
  github: 'https://github.com/alexiscruz1403',
};

/**
 * Set to a file in `public/`, such as '/photo.webp', to show it. Without it, the hero is text only.
 * It is shown at a 4:5 ratio, so at least 800 x 1000 px.
 */
export const PHOTO: string | undefined = undefined;

/** The download button of a language only appears once its PDF is in `public/cv/` and set here. */
export const CV: Partial<Record<Locale, string>> = {
  es: '/cv/alexis-cruz-cv-es.pdf',
  en: '/cv/alexis-cruz-cv-en.pdf',
};

interface Project {
  id: ProjectId;
  name: string;
  demoUrl: string;
  /** Leave it out while the repository is private: visitors would get a 404. */
  repoUrl?: string;
  stack: TechName[];
}

export const PROJECTS: Project[] = [
  {
    id: 'ruta',
    name: 'Ruta Nacional',
    demoUrl: 'https://rutanacional.alexis-cruz.website',
    repoUrl: 'https://github.com/alexiscruz1403/ruta-nacional',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Socket.IO', 'Mercado Pago'],
  },
  {
    id: 'tano',
    name: 'Bodegón Tano',
    demoUrl: 'https://bodegontano.alexis-cruz.website',
    repoUrl: 'https://github.com/alexiscruz1403/bodegon-tano',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Socket.IO'],
  },
  {
    id: 'mesa',
    name: 'Mesa de ayuda',
    demoUrl: 'https://mesadeayuda.alexis-cruz.website',
    repoUrl: 'https://github.com/alexiscruz1403/mesa-de-ayuda',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'Redis', 'Socket.IO'],
  },
];

export const SKILLS: Record<SkillGroupId, TechName[]> = {
  frontend: [
    'React',
    'Next.js',
    'Angular',
    'TypeScript',
    'JavaScript',
    'HTML',
    'CSS',
    'Tailwind CSS',
  ],
  backend: ['Node.js', 'Express', 'NestJS', 'Socket.IO', 'PHP', 'Laravel'],
  database: ['PostgreSQL', 'MySQL', 'Redis'],
  tools: ['Vitest', 'Playwright', 'Git', 'GitHub', 'VS Code', 'Claude Code', 'Postman'],
};
