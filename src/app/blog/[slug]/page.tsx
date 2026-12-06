import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { SitePage } from '@/components/site-page';
import { Finale } from '@/components/sections/closing';
import { formatDate, getPost, getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { siteUrl } from '@/lib/site-url';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const meta = pageMetadata({ title: `${post.title} · Krakye`, description: post.description, path: `/blog/${post.slug}` });
  return {
    ...meta,
    authors: [{ name: post.author }],
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date, authors: [post.author] },
  };
}

export default function PostPage({ params }: Props) {
  // The page around the post is the same for every post; only the article reads the address, so
  // links to any post share one prefetched frame and the article streams in.
  return (
    <SitePage>
      <Suspense fallback={<div className="mx-auto min-h-[70vh] max-w-3xl px-5 pt-24 sm:pt-32" />}>
        <Article params={params} />
      </Suspense>
      <Finale />
    </SitePage>
  );
}

async function Article({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  /** The post in the form search engines read (schema.org BlogPosting). */
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'Krakye', logo: `${siteUrl}/icon` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    image: `${siteUrl}/blog/${post.slug}/opengraph-image`,
  };

  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-24 sm:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Link href="/blog" className="group inline-flex items-center gap-2 text-sm font-semibold text-purple">
        <span className="transition group-hover:-translate-x-1">←</span> All posts
      </Link>
      <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4.25rem)]">{post.title}</h1>
      <p className="mt-5 font-mono text-xs tracking-[0.12em] text-ink-faint">
        {formatDate(post.date)} · {post.minutes} min read · {post.author}
      </p>
      <div className="post mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
