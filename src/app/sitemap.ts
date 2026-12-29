import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';

const SITE_URL = 'https://veldo.ca';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [''];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: path === '' ? 1 : 0.8,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${path}`,
            fr: `${SITE_URL}/fr${path}`,
            'en-CA': `${SITE_URL}/en${path}`,
            'fr-CA': `${SITE_URL}/fr${path}`,
          },
        },
      });
    }
  }

  return entries;
}
