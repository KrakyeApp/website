import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Krakye: run the school, not the paperwork';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: 'Run the school.',
    accent: 'Not the paperwork.',
    line: 'See how a school day runs on Krakye →',
  });
}
