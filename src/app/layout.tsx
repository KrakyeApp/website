import type { Metadata, Viewport } from 'next';
import { siteIndexable, siteUrl } from '@/lib/site-url';
import { Bricolage_Grotesque, Caveat, Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

/** Headlines: Bricolage at its narrowest, heaviest cut. */
const display = Bricolage_Grotesque({
  variable: '--font-display-src',
  subsets: ['latin'],
  axes: ['wdth', 'opsz'],
});

/** The italic word that lands in each headline. */
const serif = Instrument_Serif({
  variable: '--font-serif-src',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});

/** Body text: the same face as the Krakye apps. */
const sans = Plus_Jakarta_Sans({ variable: '--font-sans-src', subsets: ['latin'] });

/** Clock times and small labels. */
const mono = JetBrains_Mono({ variable: '--font-mono-src', subsets: ['latin'] });

/** Notes written in the margins. */
const hand = Caveat({ variable: '--font-hand-src', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: siteIndexable ? undefined : { index: false, follow: false },
  title: 'Krakye: run the school, not the paperwork',
  description:
    'Attendance, fees, grades, report cards and parent updates in one place, built for Ghanaian schools. Admin on the web, apps for teachers and parents. Try it free for 14 days.',
  applicationName: 'Krakye',
  openGraph: { siteName: 'Krakye', type: 'website', locale: 'en_GH' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#f6f2ea',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} ${hand.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
