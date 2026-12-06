import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { SitePage } from '@/components/site-page';
import { Faq, Finale } from '@/components/sections/closing';
import { FAQS } from '@/lib/faqs';

export const metadata: Metadata = pageMetadata({
  title: 'Questions about Krakye school management · Krakye',
  description:
    'Who Krakye is for, how schools pay, what happens when a subscription ends, grading and fees, and who can see what.',
  path: '/faq',
});

/** The questions and answers in the form search engines read (schema.org FAQPage). */
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function FaqPage() {
  return (
    <SitePage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Faq standalone />
      <Finale />
    </SitePage>
  );
}
