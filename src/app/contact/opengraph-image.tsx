import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Contact Krakye';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: "Let's talk about",
    accent: 'your school.',
    line: 'Book a demo with us →',
  });
}
