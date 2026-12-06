import type { Metadata } from 'next';
import Link from 'next/link';
import { AbsentRegister } from '@/components/absent-register';
import { Arrow } from '@/components/art';
import { PlainPage } from '@/components/plain-page';

export const metadata: Metadata = {
  title: 'Page not found · Krakye',
};

export default function NotFound() {
  return (
    <PlainPage>
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <h1 className="display text-[clamp(3.6rem,11vw,8.5rem)]">
            This page is <span className="accent text-purple">absent.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
            We checked the register twice. The page you&apos;re looking for isn&apos;t in class today: it may have moved, or
            the link has a small typo.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-purple px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(94,23,235,0.8)] transition hover:-translate-y-0.5 hover:bg-violet"
            >
              Back to the first bell <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link href="/#pricing" className="sketch inline-flex items-center justify-center rounded-full px-7 py-4 font-semibold transition hover:-translate-y-0.5">
              See pricing
            </Link>
          </div>
        </div>
        <div className="relative">
          <AbsentRegister />
          <div className="pointer-events-none absolute -bottom-20 -left-6 hidden w-56 -rotate-3 text-purple lg:block">
            <Arrow className="ml-6 h-12 w-16 -scale-y-100" flip />
            <p className="hand text-2xl leading-tight">it happens to the best of us.</p>
          </div>
        </div>
      </div>
    </PlainPage>
  );
}
