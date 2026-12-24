import './globals.css';
import type { Metadata } from 'next';
import { ButtonLink } from '@/components/button-link';
import { Document } from '@/components/document';
import { CONTENT } from '@/content';
import { PATHS } from '@/content/site';
import type { Locale } from '@/content/types';

export const metadata: Metadata = { title: '404 | Alexis Cruz', robots: { index: false } };

const LOCALES: Locale[] = ['es', 'en'];

/** One static file answers every wrong URL, so it speaks both languages. */
export default function GlobalNotFound() {
  return (
    <Document locale="es">
      <main className="container-page grid min-h-dvh content-center gap-12 py-16 md:grid-cols-2">
        {LOCALES.map((locale) => {
          const { notFound } = CONTENT[locale];
          const Heading = locale === 'es' ? 'h1' : 'h2';
          return (
            <div key={locale} lang={locale}>
              <Heading className="text-4xl leading-tight tracking-[-0.03em]">
                {notFound.title}
              </Heading>
              <p className="mt-4 text-lg text-muted">{notFound.text}</p>
              <ButtonLink
                href={PATHS[locale]}
                variant={locale === 'es' ? 'solid' : 'outline'}
                className="mt-8"
              >
                {notFound.home}
              </ButtonLink>
            </div>
          );
        })}
      </main>
    </Document>
  );
}
