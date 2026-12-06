import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { SitePage } from '@/components/site-page';
import { Downloads } from '@/components/sections/apps';
import { Finale } from '@/components/sections/closing';

export const metadata: Metadata = pageMetadata({
  title: 'The Krakye apps: admin, teacher and parent · Krakye',
  description:
    'Krakye Admin on the web for the head, bursar and office. Krakye Teacher and Krakye Parent for Android and iPhone. Who uses which app and how to sign in.',
  path: '/apps',
});

export default function AppsPage() {
  return (
    <SitePage>
      <Downloads standalone />
      <Finale />
    </SitePage>
  );
}
