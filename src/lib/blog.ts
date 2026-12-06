import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { marked } from 'marked';

/**
 * The blog. Each post is a Markdown file in content/blog, named after its address
 * (content/blog/fees-and-mobile-money.md → /blog/fees-and-mobile-money), with a short header:
 *
 *   ---
 *   title: The post's title
 *   description: One or two sentences for the blog page, search results and link previews.
 *   date: 2026-12-06
 *   author: The Krakye team
 *   ---
 */

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  minutes: number;
};
export type Post = PostMeta & { html: string };

const DIR = join(process.cwd(), 'content/blog');

function parse(slug: string, source: string): Post {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`content/blog/${slug}.md needs a --- header with a title, description and date.`);
  const fields = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map(line => /^(\w+):\s*(.*)$/.exec(line))
      .filter(found => found !== null)
      .map(([, key, value]) => [key, value.trim().replace(/^["']|["']$/g, '')]),
  );
  for (const key of ['title', 'description', 'date']) {
    if (!fields[key]) throw new Error(`content/blog/${slug}.md is missing "${key}" in its header.`);
  }
  const body = match[2];
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: fields.title,
    description: fields.description,
    date: fields.date,
    author: fields.author || 'The Krakye team',
    minutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(body, { async: false }),
  };
}

async function readAll(): Promise<Post[]> {
  // The posts only change when the site is rebuilt, so read them once and keep them.
  'use cache';
  const files = (await readdir(DIR)).filter(file => file.endsWith('.md'));
  const posts = await Promise.all(
    files.map(async file => parse(file.replace(/\.md$/, ''), await readFile(join(DIR, file), 'utf8'))),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/** Every published post, newest first, without the body. */
export async function getPosts(): Promise<PostMeta[]> {
  return (await readAll()).map(({ slug, title, description, date, author, minutes }) => ({ slug, title, description, date, author, minutes }));
}

export async function getPost(slug: string): Promise<Post | null> {
  return (await readAll()).find(post => post.slug === slug) ?? null;
}

/** 6 December 2026 */
export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
