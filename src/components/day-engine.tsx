'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

/**
 * The page is one school day. Each scene is a <section data-minute="450">;
 * the time of day runs smoothly from one scene's minute to the next as it scrolls past the middle of
 * the screen. Minutes past 1440 belong to the next day.
 */

/** The sky through the day: minute of the day, colour. */
const SKY: [number, string][] = [
  [405, '#fbd9b6'], // 06:45 dawn
  [418, '#f8e6d2'],
  [432, '#f6f2ea'], // morning paper
  [840, '#f6f2ea'],
  [905, '#f7ead2'], // 15:05 warm afternoon
  [990, '#f6c98a'], // 16:30 golden hour
  [1065, '#7c3aed'], // dusk
  [1100, '#5e17eb'], // 18:20 Krakye purple
  [1190, '#2b1268'],
  [1270, '#120b26'], // night
  [1790, '#120b26'],
  [1825, '#3b1f6b'], // first light
  [1845, '#fbd9b6'], // 06:45, the next day
  [1880, '#f6f2ea'],
];

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function skyColor(minutes: number): string {
  if (minutes <= SKY[0][0]) return SKY[0][1];
  for (let i = 0; i < SKY.length - 1; i++) {
    const [m0, c0] = SKY[i];
    const [m1, c1] = SKY[i + 1];
    if (minutes <= m1) {
      const t = (minutes - m0) / (m1 - m0);
      const a = hexToRgb(c0);
      const b = hexToRgb(c1);
      const mix = a.map((v, k) => Math.round(v + (b[k] - v) * t));
      return `rgb(${mix[0]}, ${mix[1]}, ${mix[2]})`;
    }
  }
  return SKY[SKY.length - 1][1];
}

/** a to b, t from 0 to 1, as rgb(). */
function mix(a: number[], b: number[], t: number): string {
  const [r, g, bl] = a.map((v, k) => Math.round(v + (b[k] - v) * t));
  return `rgb(${r}, ${g}, ${bl})`;
}

/** 0 in daylight, 1 at night. */
function nightness(minutes: number): number {
  if (minutes < 1100) return 0;
  if (minutes < 1200) return (minutes - 1100) / 100;
  if (minutes < 1780) return 1;
  if (minutes < 1835) return 1 - (minutes - 1780) / 55;
  return 0;
}

function readMinutes(): number {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-minute]'));
  if (scenes.length === 0) return 405;
  const middle = window.innerHeight * 0.55;
  const tops = scenes.map(scene => scene.getBoundingClientRect().top);
  let index = -1;
  for (let i = 0; i < scenes.length; i++) if (tops[i] <= middle) index = i;
  if (index === -1) return Number(scenes[0].dataset.minute);
  const current = scenes[index];
  const from = Number(current.dataset.minute);
  const next = scenes[index + 1];
  if (!next) return from;
  const to = Number(next.dataset.minute);
  const progress = Math.min(1, Math.max(0, (middle - tops[index]) / Math.max(1, tops[index + 1] - tops[index])));
  return from + (to - from) * progress;
}

/** Runs the day: smooth scrolling, and the sky colour from the scroll position. */
export function DayEngine() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reduce ? null : new Lenis({ autoRaf: true, anchors: { offset: -16 }, lerp: 0.11 });
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    let frame = 0;
    const update = () => {
      frame = 0;
      const minutes = readMinutes();
      const sky = skyColor(minutes);
      document.body.style.setProperty('--sky', sky);
      // How dark the sky is, 0 to 1: text in the night scenes (.sky-ink) follows it, so it stays
      // readable while the light changes behind it.
      const [r, g, b] = sky.startsWith('#') ? hexToRgb(sky) : (sky.match(/\d+/g) ?? ['246', '242', '234']).map(Number);
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const dark = Math.min(1, Math.max(0, (0.72 - luminance) / 0.2));
      const root = document.documentElement.style;
      root.setProperty('--dark', dark.toFixed(3));
      root.setProperty('--sky-ink', mix([22, 18, 31], [255, 255, 255], dark));
      root.setProperty('--sky-accent', mix([94, 23, 235], [245, 166, 35], dark));
      // For the header, which stays on screen through the whole day.
      root.setProperty('--sky-brand', mix([94, 23, 235], [255, 255, 255], dark));
      root.setProperty('--sky-soft', mix([75, 70, 88], [214, 208, 230], dark));
      root.setProperty('--sky-on-accent', dark > 0.5 ? '#16121f' : '#fff');
      root.setProperty('--sky-line', dark > 0.5 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(22, 18, 31, 0.08)');
      document.documentElement.style.setProperty('--night', String(nightness(minutes)));
      if (meta) meta.content = sky;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // The header's Home link asks for this: Lenis owns the scroll, so it has to do the scrolling.
    const toTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0 }));
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('krakye:top', toTop);
    return () => {
      window.removeEventListener('krakye:top', toTop);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      lenis?.destroy();
      // Leave no sky behind for the next page (e.g. /contact), which is plain paper.
      document.body.style.removeProperty('--sky');
      for (const name of ['--dark', '--night', '--sky-ink', '--sky-accent', '--sky-brand', '--sky-soft', '--sky-on-accent', '--sky-line']) {
        document.documentElement.style.removeProperty(name);
      }
      if (meta) meta.content = '#f6f2ea';
    };
  }, []);

  return null;
}

/** A fixed scatter of stars, so the server and the browser draw the same sky. */
const STARS = (() => {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 90 }, (_, i) => ({
    id: i,
    left: random() * 100,
    top: random() * 100,
    size: random() < 0.15 ? 3 : random() < 0.5 ? 2 : 1.4,
    delay: random() * 4,
    duration: 2.5 + random() * 3,
  }));
})();

/** Stars that come out after dusk. Their opacity follows --night. */
export function Stars() {
  const stars = STARS;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0" style={{ opacity: 'var(--night, 0)' }}>
      {stars.map(star => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
