import type { SectionId } from '@/content/types';

export const SECTION_TITLE = 'text-[clamp(1.875rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.03em]';

/** Title on the left four columns, content on the other eight. */
export function Section({
  id,
  title,
  children,
}: {
  id: SectionId;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-x-6 gap-y-8 border-t border-line py-16 md:py-24 lg:grid-cols-12"
    >
      <h2 id={`${id}-title`} className={`lg:col-span-4 ${SECTION_TITLE}`}>
        {title}
      </h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  );
}
