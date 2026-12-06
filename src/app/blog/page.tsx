import type { Metadata } from 'next';
import Link from 'next/link';
import { SitePage } from '@/components/site-page';
import { Finale } from '@/components/sections/closing';
import { formatDate, getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Blog · Krakye',
  description:
    'Practical notes for heads, bursars and teachers in Ghanaian schools: grading, fees, attendance, report cards and working with parents.',
  path: '/blog',
});

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <SitePage>
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:pt-32">
        <div className="md:max-lg:text-center">
          <h1 className="display text-[clamp(3rem,8vw,6.5rem)]">
            Notes from <span className="accent text-purple">the staff room.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:max-lg:mx-auto">
            Practical writing for heads, bursars and teachers: grading, fees, attendance, report cards and working with
            parents.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="sketch group flex flex-col rounded-3xl bg-white p-6 text-ink transition hover:-translate-y-1"
            >
              <p className="font-mono text-[11px] tracking-[0.12em] text-ink-faint">
                {formatDate(post.date)} · {post.minutes} min read
              </p>
              <h2 className="mt-3 text-xl font-bold leading-snug tracking-tight sm:text-2xl">{post.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{post.description}</p>
              <span className="mt-auto pt-6 font-semibold text-purple">
                Read <span className="inline-block transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Finale />
    </SitePage>
  );
}
