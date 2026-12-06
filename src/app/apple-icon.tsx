import { renderIcon } from '@/lib/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** iPhone home screen: on white, square (iOS rounds the corners itself). */
export default function AppleIcon() {
  return renderIcon(180, { background: 'white' });
}
