import { getPost, getPosts } from '@/lib/blog';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'A post on the Krakye blog';
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await getPosts()).map(post => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return renderOg({
    title: post?.title ?? 'The Krakye blog',
    accent: '',
    line: 'Read it on the Krakye blog →',
    small: true,
  });
}
