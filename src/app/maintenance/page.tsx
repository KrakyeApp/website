import type { Metadata } from 'next';
import { Bell } from '@/components/art';
import { PlainPage } from '@/components/plain-page';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Back after the bell · Krakye',
  robots: { index: false },
};

/**
 * Shown for every address while MAINTENANCE_MODE=on (see src/proxy.ts), and at /maintenance to
 * preview it.
 */
export default function Maintenance() {
  return (
    <PlainPage>
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <h1 className="display text-[clamp(3.6rem,11vw,8.5rem)]">
            Short break. <span className="accent text-purple">Back after the bell.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
            We&apos;re doing some quick work on Krakye to make it better. Your school&apos;s records are safe and nothing has
            been lost. Please try again in a few minutes.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            {/* A full page load on purpose, so the request goes through the maintenance check again. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-purple px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(94,23,235,0.8)] transition hover:-translate-y-0.5 hover:bg-violet"
            >
              Try again ↻
            </a>
            {site.contactEmail ? (
              <a href={`mailto:${site.contactEmail}`} className="font-semibold text-purple underline-offset-4 hover:underline">
                Need something urgent? Email us
              </a>
            ) : null}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <Bell className="w-full" />
          <p className="hand -mt-2 rotate-2 text-center text-3xl text-purple">ding… ding… back soon</p>
        </div>
      </div>
    </PlainPage>
  );
}
