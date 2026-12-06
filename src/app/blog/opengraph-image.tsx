import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'The Krakye blog';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: 'Notes from',
    accent: 'the staff room.',
    line: 'Practical writing for Ghanaian schools →',
  });
}
