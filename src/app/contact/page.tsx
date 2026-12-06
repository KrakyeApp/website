import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Suspense } from 'react';
import { ContactForm } from '@/components/contact-form';
import { SitePage } from '@/components/site-page';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Contact us · Krakye',
  description: 'Book a demo of Krakye, ask about pricing or get help with your school’s account.',
  path: '/contact',
});

const NEXT_STEPS = [
  'We reply to agree a time that suits your school.',
  'A demo takes about 30 minutes. We walk through a school day in Krakye: the register, fees, results and the parent app.',
  'Ask anything. If Krakye is right for you, your free trial starts the same day.',
];

export default function Contact() {
  return (
    <SitePage>
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:pt-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="md:max-lg:text-center">
            <h1 className="display text-[clamp(3.2rem,9vw,6.5rem)]">
              Let&apos;s talk about <span className="accent text-purple">your school.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft md:max-lg:mx-auto md:max-lg:max-w-xl">
              Book a demo, ask about pricing, or get help with your account. You&apos;ll hear back from a person, not a
              ticket number.
            </p>

            <h2 className="mt-12 text-xl font-bold">What happens after you book a demo</h2>
            <ol className="mt-5 space-y-5 md:max-lg:mx-auto md:max-lg:w-fit md:max-lg:max-w-xl md:max-lg:text-left">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="display text-4xl leading-none text-purple">{i + 1}</span>
                  <span className="pt-1 leading-relaxed text-ink-soft">{step}</span>
                </li>
              ))}
            </ol>

            {site.phone || site.whatsapp || site.contactEmail ? (
              <div className="mt-12">
                <h2 className="text-xl font-bold">Or reach us directly</h2>
                <ul className="mt-4 space-y-2 text-lg">
                  {site.phone ? (
                    <li>
                      Call <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="font-semibold text-purple hover:underline">{site.phone}</a>
                    </li>
                  ) : null}
                  {site.whatsapp ? (
                    <li>
                      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="font-semibold text-purple hover:underline">
                        Chat on WhatsApp
                      </a>
                    </li>
                  ) : null}
                  {site.contactEmail ? (
                    <li>
                      Email <a href={`mailto:${site.contactEmail}`} className="font-semibold text-purple hover:underline">{site.contactEmail}</a>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
            <p className="hand mt-10 -rotate-2 text-3xl text-purple">no sales script. just your questions.</p>
          </div>

          <Suspense fallback={<div className="sketch min-h-[40rem] rounded-[2rem] bg-white" />}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </SitePage>
  );
}
