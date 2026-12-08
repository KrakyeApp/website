import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/blog';
import { siteUrl } from '@/lib/site-url';

/** Every page search engines should know about. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [path: string, priority: number][] = [
    ['', 1],
    ['/pricing', 0.9],
    ['/apps', 0.8],
    ['/faq', 0.7],
    ['/blog', 0.7],
    ['/contact', 0.6],
    ['/support', 0.4],
    ['/terms', 0.3],
    ['/privacy', 0.3],
  ];
  const posts = await getPosts();
  return [
    ...pages.map(([path, priority]) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: 'monthly' as const,
      priority,
    })),
    ...posts.map(post => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: post.date, priority: 0.6 })),
  ];
}
