import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'The Krakye apps: admin, teacher and parent';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: 'One school.',
    accent: 'Three ways in.',
    line: 'Find the one made for you →',
  });
}
