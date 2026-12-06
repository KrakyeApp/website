import type { Metadata } from 'next';

/**
 * Everything a page needs to describe itself to search engines and to apps a link is shared in:
 * title, description, its preferred address, and the same for Open Graph and X. The picture comes
 * from the page's opengraph-image / twitter-image file.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Krakye', type: 'website', locale: 'en_GH' },
    twitter: { card: 'summary_large_image', title, description },
  };
}
