export type Locale = 'es' | 'en';

export type SectionId = 'projects' | 'about' | 'skills' | 'experience' | 'contact';

export type ProjectId = 'ruta' | 'tano' | 'mesa';

export type SkillGroupId = 'frontend' | 'backend' | 'database' | 'tools';

export interface ProjectCopy {
  headline: string;
  summary: string;
  problem: string;
  thinking: string;
  decision: string;
  result: string;
}

export interface Milestone {
  title: string;
  when: string;
  place?: string;
  text?: string;
}

/** Everything a visitor reads. Both languages implement it, so a missing translation does not compile. */
export interface Content {
  meta: { title: string; description: string };
  nav: Record<SectionId, string>;
  ui: {
    skip: string;
    sections: string;
    openMenu: string;
    closeMenu: string;
    theme: string;
    otherLanguage: string;
    demo: string;
    code: string;
    newTab: string;
    photo: string;
    screenshot: string;
  };
  hero: { greeting: string; role: string; text: string; projects: string; contact: string };
  projects: {
    title: string;
    intro: string;
    labels: Record<'problem' | 'thinking' | 'decision' | 'result', string>;
    items: Record<ProjectId, ProjectCopy>;
  };
  about: { title: string; paragraphs: string[]; learning: string; learningItems: string };
  skills: { title: string; groups: Record<SkillGroupId, string> };
  experience: {
    title: string;
    work: string;
    education: string;
    certifications: string;
    workItems: Milestone[];
    educationItems: Milestone[];
    certificationItems: Milestone[];
  };
  contact: { title: string; text: string; cv: string };
  notFound: { title: string; text: string; home: string };
}
