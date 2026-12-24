import type { Content } from '@/content/types';
import { Section } from './section';

export function About({ content }: { content: Content }) {
  const { about } = content;

  return (
    <Section id="about" title={about.title}>
      <div className="max-w-[66ch] space-y-4.5 text-lg text-muted">
        {about.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === 0 ? 'text-[19px] leading-normal text-ink md:text-[22px]' : undefined
            }
          >
            {paragraph}
          </p>
        ))}
      </div>
      <p className="mt-8 flex max-w-[66ch] flex-wrap gap-x-6 gap-y-1 border border-line bg-card px-5 py-4.5">
        <span>{about.learning}</span>
        <strong className="font-semibold">{about.learningItems}</strong>
      </p>
    </Section>
  );
}
