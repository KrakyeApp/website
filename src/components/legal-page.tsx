import Link from 'next/link';
import type { ReactNode } from 'react';
import { SitePage } from '@/components/site-page';
import { site } from '@/lib/site';

/** The frame for the terms, privacy and support pages: a heading, the date, and a readable column. */
export function LegalPage({
  title,
  accent,
  updated,
  intro,
  children,
}: {
  title: string;
  accent: string;
  updated?: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <SitePage>
      <article className="mx-auto max-w-3xl px-5 pb-28 pt-24 sm:pt-32">
        <h1 className="display text-[clamp(2.6rem,7vw,4.75rem)]">
          {title} <span className="accent text-purple">{accent}</span>
        </h1>
        {updated ? <p className="mt-5 font-mono text-xs tracking-[0.12em] text-ink-faint">Last updated {updated}</p> : null}
        <div className="mt-8 text-xl leading-relaxed text-ink-soft">{intro}</div>
        <div className="post mt-10">{children}</div>
      </article>
    </SitePage>
  );
}

/** How to reach Krakye, as a list: email, WhatsApp and phone where set, and always the contact form. */
export function ContactList() {
  return (
    <ul>
      {site.contactEmail ? (
        <li>
          Email: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
        </li>
      ) : null}
      {site.whatsapp ? (
        <li>
          WhatsApp:{' '}
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
            chat with us
          </a>
        </li>
      ) : null}
      {site.phone ? (
        <li>
          Phone: <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
        </li>
      ) : null}
      <li>
        The <Link href={site.supportUrl}>contact form</Link> on this website
      </li>
      {site.legal.address ? <li>Post: {site.legal.name}, {site.legal.address}</li> : null}
    </ul>
  );
}
