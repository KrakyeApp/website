import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Krakye',
    short_name: 'Krakye',
    description: 'School management for Ghanaian schools.',
    start_url: '/',
    display: 'browser',
    background_color: '#f6f2ea',
    theme_color: '#5e17eb',
    icons: [{ src: '/icon', sizes: '512x512', type: 'image/png' }],
  };
}
