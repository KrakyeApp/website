import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { site, plans } from '@/lib/site';
import { siteUrl } from '@/lib/site-url';
import { SketchDefs } from '@/components/art';
import { DayEngine, Stars } from '@/components/day-engine';
import { Nav } from '@/components/nav';
import { TheDay } from '@/components/sections/day';
import { Downloads } from '@/components/sections/apps';
import { Faq, Finale, Footer, Plan, Pricing, Stakes } from '@/components/sections/closing';
import { Guide, Hero, Problem } from '@/components/sections/opening';

export const metadata: Metadata = pageMetadata({
  title: 'Krakye: run the school, not the paperwork',
  description:
    'School management software for Ghanaian schools: attendance, fees, SBA and exam results, report cards and parent updates in one place. Admin on the web, apps for teachers and parents. Try it free for 14 days.',
  path: '/',
});

/** Who Krakye is and what it offers, in the form search engines read (schema.org). */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Krakye',
      url: siteUrl,
      logo: `${siteUrl}/icon`,
      ...(site.contactEmail ? { email: site.contactEmail } : {}),
      areaServed: 'GH',
    },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Krakye', url: siteUrl, publisher: { '@id': `${siteUrl}/#organization` } },
    {
      '@type': 'SoftwareApplication',
      name: 'Krakye',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android, iOS',
      description: 'School management for Ghanaian schools: attendance, fees, results, report cards and parent updates.',
      publisher: { '@id': `${siteUrl}/#organization` },
      offers: plans.map(plan => ({ '@type': 'Offer', name: plan.name, price: plan.priceGhs, priceCurrency: 'GHS' })),
    },
  ],
};

/**
 * The Krakye site is one school day, told the StoryBrand way: the head is the hero, the paper
 * pile is the problem, Krakye is the guide with a plan, and the day shows what success looks like.
 */
export default function Home() {
  return (
    <div className="grain relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SketchDefs />
      <DayEngine />
      <Stars />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Guide />
        <TheDay />
        <Stakes />
        <Plan />
        <Downloads />
        <Pricing />
        <Faq />
        <Finale />
      </main>
      <Footer />
    </div>
  );
}
