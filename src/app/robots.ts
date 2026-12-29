import type { MetadataRoute } from 'next';

const SITE_URL = 'https://veldo.ca';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/en', '/fr'],
        disallow: ['/api/', '/_next/', '/checkout', '/account'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
