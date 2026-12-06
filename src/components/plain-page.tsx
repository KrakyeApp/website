import Link from 'next/link';
import type { ReactNode } from 'react';
import { SketchDefs } from '@/components/art';
import { Logo } from '@/components/logo';

/** The frame for pages outside the story, such as 404 and maintenance: paper, logo, content. */
export function PlainPage({ children }: { children: ReactNode }) {
  return (
    <div className="grain relative flex min-h-screen flex-col bg-paper">
      <SketchDefs />
      <header className="mx-auto w-full max-w-6xl px-5 py-6">
        <Link href="/" aria-label="Krakye home">
          <Logo />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pb-20 pt-6">{children}</main>
    </div>
  );
}
