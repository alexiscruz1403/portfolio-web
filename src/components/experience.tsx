import type { Content, Milestone } from '@/content/types';
import { Section } from './section';

export function Experience({ content }: { content: Content }) {
  const { experience } = content;

  return (
    <Section id="experience" title={experience.title}>
      <div className="space-y-12">
        <Group title={experience.work} items={experience.workItems} />
        <Group title={experience.education} items={experience.educationItems} />
        <Group title={experience.certifications} items={experience.certificationItems} />
      </div>
    </Section>
  );
}

function Group({ title, items }: { title: string; items: Milestone[] }) {
  return (
    <div>
      <h3 className="text-xl">{title}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item.title}
            className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[2fr_6fr]"
          >
            <p className="text-muted">{item.when}</p>
            <div>
              <p className="text-[17px] font-semibold">{item.title}</p>
              {item.place && <p className="text-muted">{item.place}</p>}
              {item.text && <p className="mt-2 text-muted">{item.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
