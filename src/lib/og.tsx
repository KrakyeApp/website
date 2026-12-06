import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

/**
 * The picture shown when a page is shared (WhatsApp, X, Facebook, LinkedIn, Slack) and in some
 * search results: paper, the logo, the page's headline with its handwritten accent, a short line.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const PAPER = '#f6f2ea';
const INK = '#16121f';
const INK_SOFT = '#4b4658';
const PURPLE = '#5e17eb';
const AMBER = '#f5a623';

const font = (file: string) => readFile(join(process.cwd(), 'src/assets/fonts', file));

function Cap({ size }: { size: number }) {
  return (
    <svg width={size} height={(size * 48) / 64} viewBox="0 0 64 48">
      <path d="M32 6 62 18 32 30 2 18Z" fill={PURPLE} />
      <path d="M14 23.5v11c0 4 8 7.5 18 7.5s18-3.5 18-7.5v-11L32 31Z" fill={PURPLE} />
      <path d="M14 26.5 32 33.5 50 26.5" fill="none" stroke={PAPER} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M32 18h17.5c1.5 0 2.5 1 2.5 2.5" fill="none" stroke={AMBER} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M52 20.5V31" fill="none" stroke={AMBER} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M52 30c-2.4 0-4 6-4.6 12h9.2C56 36 54.4 30 52 30Z" fill={AMBER} />
    </svg>
  );
}

export async function renderOg({
  title,
  accent,
  line,
  small = false,
}: {
  title: string;
  accent: string;
  line: string;
  /** For a long title, such as a blog post's. */
  small?: boolean;
}) {
  const [display, hand, sans, sansBold] = await Promise.all([
    font('bricolage-800-condensed.ttf'),
    font('caveat-700.ttf'),
    font('jakarta-500.ttf'),
    font('jakarta-700.ttf'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          padding: '60px 80px',
          fontFamily: 'Jakarta',
          color: INK,
          position: 'relative',
        }}
      >
        {/* A warm glow in the corner, like the dawn sky at the top of the site. */}
        <div
          style={{
            position: 'absolute',
            right: -160,
            top: -160,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(251,217,182,0.95) 0%, rgba(246,242,234,0) 70%)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, color: PURPLE }}>
          <span style={{ fontSize: 46, fontWeight: 500, letterSpacing: -1 }}>Krakye</span>
          <span style={{ width: 3, height: 40, background: PURPLE, borderRadius: 2 }} />
          <Cap size={62} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 28 }}>
            <span style={{ fontFamily: 'Bricolage', fontSize: small ? 76 : 112, lineHeight: 1.02, letterSpacing: small ? -1 : -2 }}>
              {title}
            </span>
            {accent ? <span style={{ fontFamily: 'Caveat', fontSize: 116, lineHeight: 1, color: PURPLE }}>{accent}</span> : null}
          </div>
          <span style={{ marginTop: 26, fontSize: 32, fontWeight: 700, color: INK_SOFT }}>{line}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 26, fontWeight: 700, color: INK_SOFT }}>School management for Ghanaian schools</span>
          <span
            style={{
              display: 'flex',
              background: PURPLE,
              color: 'white',
              fontSize: 26,
              fontWeight: 700,
              padding: '14px 30px',
              borderRadius: 9999,
            }}
          >
            {site.trialDays} days free
          </span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Bricolage', data: display, weight: 800, style: 'normal' },
        { name: 'Caveat', data: hand, weight: 700, style: 'normal' },
        { name: 'Jakarta', data: sans, weight: 500, style: 'normal' },
        { name: 'Jakarta', data: sansBold, weight: 700, style: 'normal' },
      ],
    },
  );
}

/**
 * The site icon: a purple cap with an amber tassel. The browser-tab icon has no background; the
 * iPhone home-screen icon sits on white, because iOS fills a see-through icon with black.
 */
export function renderIcon(size: number, { background = 'transparent' }: { background?: 'transparent' | 'white' } = {}) {
  // Without a background the cap can fill the square; on white it keeps a margin.
  const cap = Math.round(size * (background === 'transparent' ? 0.96 : 0.8));
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background,
        }}
      >
        <svg width={cap} height={(cap * 48) / 64} viewBox="0 0 64 48">
          <path d="M32 6 62 18 32 30 2 18Z" fill={PURPLE} />
          <path d="M14 23.5v11c0 4 8 7.5 18 7.5s18-3.5 18-7.5v-11L32 31Z" fill={PURPLE} />
          <path d="M14 26.5 32 33.5 50 26.5" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 18h17.5c1.5 0 2.5 1 2.5 2.5" fill="none" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
          <path d="M52 20.5V31" fill="none" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
          <path d="M52 30c-2.4 0-4 6-4.6 12h9.2C56 36 54.4 30 52 30Z" fill={AMBER} />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
