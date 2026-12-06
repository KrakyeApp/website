import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { SitePage } from '@/components/site-page';
import { Finale, Pricing } from '@/components/sections/closing';
import { plans, site } from '@/lib/site';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = pageMetadata({
  title: 'Pricing: one price a year, every pupil included · Krakye',
  description: `Simple yearly pricing for Ghanaian schools. No per-pupil fees, pay by mobile money or card, and start with a ${site.trialDays}-day free trial.`,
  path: '/pricing',
});

/** The plans described for search engines. */
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Krakye',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web, Android, iOS',
  url: siteUrl,
  offers: plans.map(plan => ({
    '@type': 'Offer',
    name: plan.name,
    description: plan.tagline,
    price: plan.priceGhs,
    priceCurrency: 'GHS',
  })),
};

export default function PricingPage() {
  return (
    <SitePage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Pricing standalone />
      <Finale />
    </SitePage>
  );
}
