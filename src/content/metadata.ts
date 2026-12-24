import type { Metadata } from 'next';
import { CONTENT } from '.';
import { PATHS, SITE_URL } from './site';
import type { Locale } from './types';

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = CONTENT[locale].meta;
  const image = { url: `/og-${locale}.png`, width: 1200, height: 630, alt: title };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: PATHS[locale],
      languages: { es: PATHS.es, en: PATHS.en, 'x-default': PATHS.es },
    },
    openGraph: {
      type: 'website',
      siteName: 'Alexis Cruz',
      url: PATHS[locale],
      locale: locale === 'es' ? 'es_AR' : 'en_US',
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
