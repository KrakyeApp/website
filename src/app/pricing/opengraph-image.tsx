import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Krakye pricing';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: 'One price a year.',
    accent: 'Every pupil included.',
    line: 'See what your school would pay →',
  });
}
