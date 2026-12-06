import type { MetadataRoute } from 'next';
import { siteIndexable, siteUrl } from '@/lib/site-url';

/** Production lets search engines in (except the maintenance page); preview and dev copies don't. */
export default function robots(): MetadataRoute.Robots {
  if (!siteIndexable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/maintenance' },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
