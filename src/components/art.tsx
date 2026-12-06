import type { ReactNode } from 'react';

/**
 * Drawings for the site. Everything is line art in ink, filled with paper, lilac or amber, and
 * pushed through the #sketch filter so the lines wobble like a pen drawing.
 */

/** Filters every drawing uses. Render once, near the top of the page. */
export function SketchDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <filter id="sketch" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="sketch-strong" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/** The mortarboard from the Krakye logo. */
export function Cap({ className = '', board = '#5e17eb', band = '#fff' }: { className?: string; board?: string; band?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden>
      <path d="M32 6 62 18 32 30 2 18Z" fill={board} />
      <path d="M14 23.5v11c0 4 8 7.5 18 7.5s18-3.5 18-7.5v-11L32 31Z" fill={board} />
      <path className="cap-band" d="M14 26.5 32 33.5 50 26.5" fill="none" stroke={band} strokeWidth="2.4" strokeLinecap="round" />
      <g className="cap-board">
        <path d="M32 18h17.5c1.5 0 2.5 1 2.5 2.5" fill="none" stroke="#f5a623" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <g className="cap-tassel">
        <path d="M52 20.5V31" fill="none" stroke="#f5a623" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M52 30c-2.4 0-4 6-4.6 12h9.2C56 36 54.4 30 52 30Z" fill="#f5a623" />
      </g>
    </svg>
  );
}

const INK = '#16121f';

/** Two decimals, so the server and the browser write the same numbers. */
const round = (value: number) => Math.round(value * 100) / 100;

/**
 * A Ghanaian basic-school block at dawn: louvre windows, a zinc roof, the neem tree, the flag and
 * the bell on its post, which swings while `ringing`.
 */
export function SchoolBlock({ className = '' }: { className?: string }) {
  const louvres = (x: number) =>
    Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={x + 4} x2={x + 46} y1={176 + i * 8.5} y2={174 + i * 8.5} stroke={INK} strokeWidth="1.6" />
    ));
  return (
    <svg viewBox="0 0 720 330" className={className} role="img" aria-label="A school block at sunrise, with the bell ringing">
      <g filter="url(#sketch)" strokeLinecap="round" strokeLinejoin="round">
        {/* The sun, just up behind the roof. */}
        <g>
          <circle cx="470" cy="92" r="54" fill="#f5a623" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={round(470 + Math.cos(a) * 66)}
                y1={round(92 + Math.sin(a) * 66)}
                x2={round(470 + Math.cos(a) * 82)}
                y2={round(92 + Math.sin(a) * 82)}
                stroke="#f5a623"
                strokeWidth="5"
              />
            );
          })}
        </g>

        {/* Neem tree. */}
        <path d="M70 292c4-40 2-70-6-96M64 230c-14-10-22-20-26-34M66 214c12-8 22-20 26-36" fill="none" stroke={INK} strokeWidth="3" />
        <path
          d="M20 180c-16-12-8-40 14-40 2-24 34-34 50-16 16-14 46-4 44 20 22 4 26 34 6 44-2 22-30 30-46 18-14 14-44 10-50-8-20 2-32-12-18-18Z"
          fill="#c9e7b5"
          stroke={INK}
          strokeWidth="2.6"
        />

        {/* Classroom block. */}
        <path d="M118 150 600 150 572 104 146 104Z" fill="#d8d3ea" stroke={INK} strokeWidth="2.8" />
        {Array.from({ length: 26 }, (_, i) => (
          <line key={i} x1={152 + i * 16.4} y1="108" x2={130 + i * 17.6} y2="148" stroke={INK} strokeOpacity="0.55" strokeWidth="1.4" />
        ))}
        <rect x="134" y="150" width="450" height="142" fill="#fff8ec" stroke={INK} strokeWidth="2.8" />
        <rect x="134" y="262" width="450" height="30" fill="#e9e0ff" stroke={INK} strokeWidth="2.4" />
        {[160, 232, 304, 448, 520].map(x => (
          <g key={x}>
            <rect x={x} y="170" width="50" height="54" fill="#e9e0ff" stroke={INK} strokeWidth="2.4" />
            {louvres(x)}
          </g>
        ))}
        <rect x="378" y="176" width="48" height="86" fill="#5e17eb" stroke={INK} strokeWidth="2.6" />
        <circle cx="418" cy="222" r="3" fill="#f5a623" />
        <rect x="300" y="122" width="120" height="22" rx="3" fill="#fff8ec" stroke={INK} strokeWidth="2.2" />
        <text x="360" y="138" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700" fill={INK}>
          Basic School
        </text>

        {/* Flag. */}
        <line x1="640" y1="292" x2="640" y2="70" stroke={INK} strokeWidth="3" />
        <path d="M640 74c18-6 34 6 54 0v34c-20 6-36-6-54 0Z" fill="#5e17eb" stroke={INK} strokeWidth="2.4" />

        {/* Ground. */}
        <path d="M0 292c120-3 240 3 360 0s240-3 360 0" fill="none" stroke={INK} strokeWidth="3" />
        <path d="M40 306h60M190 312h90M420 306h40M560 314h110" stroke={INK} strokeOpacity="0.45" strokeWidth="2" />
      </g>

      {/* The bell on its post, outside the filter so it can swing. */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M676 292V150M652 150h48" fill="none" stroke={INK} strokeWidth="3.2" />
        <g style={{ transformOrigin: '676px 152px', transformBox: 'view-box', animation: 'ring 2.6s ease-in-out infinite' }}>
          <line x1="676" y1="152" x2="676" y2="162" stroke={INK} strokeWidth="2.6" />
          <path d="M660 192c0-18 6-30 16-30s16 12 16 30l4 6h-40Z" fill="#f5a623" stroke={INK} strokeWidth="2.6" />
          <circle cx="676" cy="202" r="4" fill={INK} />
        </g>
        <g stroke="#5e17eb" strokeWidth="3" style={{ animation: 'twinkle 2.6s ease-in-out infinite' }}>
          <path d="M704 166l10-6M708 182h12M704 198l10 6" />
          <path d="M648 166l-10-6M644 182h-12" />
        </g>
      </g>
    </svg>
  );
}

/** The school bell on its own, swinging, with "ding" marks. */
export function Bell({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden>
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 18v22M70 40h80" fill="none" stroke={INK} strokeWidth="5" filter="url(#sketch)" />
        <g style={{ transformOrigin: '110px 42px', transformBox: 'view-box', animation: 'ring 2.4s ease-in-out infinite' }}>
          <path
            d="M62 158c0-58 18-104 48-104s48 46 48 104l12 16H50Z"
            fill="#f5a623"
            stroke={INK}
            strokeWidth="5"
            filter="url(#sketch)"
          />
          <path d="M84 96c4-14 12-24 22-28" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="6" />
          <circle cx="110" cy="186" r="12" fill={INK} />
        </g>
        <g stroke="#5e17eb" strokeWidth="6" style={{ animation: 'twinkle 2.4s ease-in-out infinite' }} filter="url(#sketch)">
          <path d="M182 88l20-12M188 120h24M182 152l20 12" />
          <path d="M38 88 18 76M32 120H8M38 152l-20 12" />
        </g>
      </g>
    </svg>
  );
}

/** A phone outline for the in-app scenes. */
export function Phone({ children, className = '', dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2.6rem] border-[10px] border-ink shadow-[0_30px_60px_-25px_rgba(22,18,31,0.6)] ${
        dark ? 'bg-[#120b26] text-white' : 'bg-white text-ink'
      } ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
      <div className="h-full overflow-hidden pt-9">{children}</div>
    </div>
  );
}

/** A loop of hand-drawn underline, for under a word. */
export function Squiggle({ className = '', color = '#f5a623' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        d="M4 16c30-10 54 6 84-2s46-12 74-2 52 8 78 0 38-8 56-4"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        filter="url(#sketch)"
      />
    </svg>
  );
}

/** A hand-drawn arrow, for margin notes. */
export function Arrow({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#sketch)">
        <path d="M8 10c30 4 70 18 86 52" />
        <path d="M80 56l15 8 3-17" />
      </g>
    </svg>
  );
}

/** A tick in red pen, the way a teacher marks. */
export function Tick({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden>
      <path d="M4 18l10 9L36 4" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#sketch)" />
    </svg>
  );
}
