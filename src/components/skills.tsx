import { SKILLS } from '@/content/site';
import type { Content, SkillGroupId } from '@/content/types';
import { Section } from './section';
import { TechLogo } from './tech-logo';

const GROUPS: SkillGroupId[] = ['frontend', 'backend', 'database', 'tools'];

export function Skills({ content }: { content: Content }) {
  const { skills } = content;

  return (
    <Section id="skills" title={skills.title}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 xl:grid-cols-4">
        {GROUPS.map((group) => (
          <div key={group}>
            <h3 className="border-b border-line pb-3 text-lg">{skills.groups[group]}</h3>
            <ul className="mt-3">
              {SKILLS[group].map((name) => (
                <li key={name} className="flex min-h-12 items-center gap-3">
                  <TechLogo name={name} className="size-7" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
