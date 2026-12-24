import type { MetadataRoute } from 'next';
import { PATHS, SITE_URL } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const languages = { es: url(PATHS.es), en: url(PATHS.en) };

  return Object.values(languages).map((page) => ({ url: page, alternates: { languages } }));
}
