import type { ReactNode } from 'react';
import { SketchDefs } from '@/components/art';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/sections/closing';

/** The frame for the site's other pages (/apps, /pricing, /faq, /contact): header, paper, footer. */
export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="grain relative min-h-screen bg-paper">
      <SketchDefs />
      <Nav />
      <main className="relative z-10 pt-8 sm:pt-4">{children}</main>
      <Footer />
    </div>
  );
}
