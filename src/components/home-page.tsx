import { CONTENT } from '@/content';
import { CONTACT, PATHS, SITE_URL } from '@/content/site';
import type { Locale } from '@/content/types';
import { About } from './about';
import { Contact } from './contact';
import { Experience } from './experience';
import { Hero } from './hero';
import { Projects } from './projects';
import { SiteHeader } from './site-header';
import { Skills } from './skills';

export function HomePage({ locale }: { locale: Locale }) {
  const content = CONTENT[locale];
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Alexis Cruz',
    jobTitle: content.hero.role,
    description: content.meta.description,
    url: new URL(PATHS[locale], SITE_URL).href,
    address: { '@type': 'PostalAddress', addressLocality: 'Salta', addressCountry: 'AR' },
    sameAs: [CONTACT.linkedin, CONTACT.github],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
      <a
        href="#main"
        className="fixed -top-20 left-3 z-20 bg-ink px-4 py-3 font-medium text-bg focus:top-3"
      >
        {content.ui.skip}
      </a>
      <SiteHeader locale={locale} content={content} />
      <main id="main" className="container-page">
        <Hero content={content} />
        <Projects content={content} />
        <About content={content} />
        <Skills content={content} />
        <Experience content={content} />
        <Contact content={content} locale={locale} />
      </main>
    </>
  );
}
