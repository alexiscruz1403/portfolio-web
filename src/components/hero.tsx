import { PHOTO } from '@/content/site';
import type { Content } from '@/content/types';
import { ButtonLink } from './button-link';

export function Hero({ content }: { content: Content }) {
  const { hero, ui } = content;

  return (
    <section className="grid items-end gap-10 pt-12 pb-16 md:grid-cols-12 md:gap-6 md:py-24">
      <div className={PHOTO ? 'order-2 md:order-1 md:col-span-8' : 'md:col-span-12'}>
        <h1 className="text-[clamp(2.75rem,8vw,6rem)] leading-[0.98] tracking-[-0.04em]">
          <span className="block text-xl leading-[1.3] font-medium tracking-normal text-muted md:text-2xl">
            {hero.greeting}
          </span>
          <span className="mt-3 block">{hero.role}</span>
        </h1>
        <p className="mt-7 max-w-[38ch] text-xl leading-relaxed text-muted">{hero.text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink variant="solid" href="#projects">
            {hero.projects}
          </ButtonLink>
          <ButtonLink href="#contact">{hero.contact}</ButtonLink>
        </div>
      </div>
      {PHOTO && (
        <div className="order-1 aspect-square w-3/5 max-w-60 overflow-hidden bg-photo md:order-2 md:col-span-4 md:aspect-4/5 md:w-full md:max-w-none">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no optimizer */}
          <img
            src={PHOTO}
            alt={ui.photo}
            width={800}
            height={1000}
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
      )}
    </section>
  );
}
