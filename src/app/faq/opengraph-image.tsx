import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Questions about Krakye';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: 'Fair',
    accent: 'questions.',
    line: 'Straight answers to what schools ask →',
  });
}
