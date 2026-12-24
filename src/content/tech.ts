export type TechName =
  | 'React'
  | 'Next.js'
  | 'TypeScript'
  | 'JavaScript'
  | 'HTML'
  | 'CSS'
  | 'Node.js'
  | 'Express'
  | 'NestJS'
  | 'PHP'
  | 'Laravel'
  | 'PostgreSQL'
  | 'MySQL'
  | 'Redis'
  | 'Socket.IO'
  | 'Mercado Pago'
  | 'Git'
  | 'GitHub'
  | 'VS Code'
  | 'Claude Code'
  | 'Postman';

interface Tech {
  /** File name in `public/logos/`. Sources in `docs/DESIGN.md`. */
  logo: string;
  /** Too dark for the dark theme: shown in its one-color white version there. */
  mono?: boolean;
}

export const TECH: Record<TechName, Tech> = {
  React: { logo: 'react' },
  'Next.js': { logo: 'nextjs', mono: true },
  TypeScript: { logo: 'typescript' },
  JavaScript: { logo: 'javascript' },
  HTML: { logo: 'html5' },
  CSS: { logo: 'css' },
  'Node.js': { logo: 'nodejs' },
  Express: { logo: 'express', mono: true },
  NestJS: { logo: 'nestjs' },
  PHP: { logo: 'php' },
  Laravel: { logo: 'laravel' },
  PostgreSQL: { logo: 'postgresql' },
  MySQL: { logo: 'mysql', mono: true },
  Redis: { logo: 'redis' },
  'Socket.IO': { logo: 'socketio', mono: true },
  'Mercado Pago': { logo: 'mercadopago' },
  Git: { logo: 'git' },
  GitHub: { logo: 'github', mono: true },
  'VS Code': { logo: 'vscode' },
  'Claude Code': { logo: 'claude-code' },
  Postman: { logo: 'postman' },
};
