'use client';

import { PATHS } from '@/content/site';
import type { Locale } from '@/content/types';

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const target: Locale = locale === 'es' ? 'en' : 'es';

  /** Opens the other language at the section on screen, not at the top. */
  function keepSection(event: React.MouseEvent<HTMLAnchorElement>) {
    const current = [...document.querySelectorAll<HTMLElement>('main > section[id]')].findLast(
      (section) => section.getBoundingClientRect().top < window.innerHeight / 2,
    );
    event.currentTarget.hash = current?.id ?? '';
  }

  return (
    <a
      href={PATHS[target]}
      hrefLang={target}
      lang={target}
      onClick={keepSection}
      className="inline-flex min-h-11 items-center px-3 text-[15px] font-medium text-muted transition-colors duration-200 hover:text-accent"
    >
      {label}
    </a>
  );
}
