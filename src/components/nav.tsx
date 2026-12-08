'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { Logo } from '@/components/logo';
import { site } from '@/lib/site';

/**
 * Each link: its label, where it goes on the home page (a section, so the story keeps scrolling) and
 * where it goes from any other page (its own page, which search engines can index).
 */
const LINKS = [
  { label: 'Home', home: '/', page: '/' },
  { label: 'Apps', home: '/#apps', page: '/apps' },
  { label: 'Pricing', home: '/#pricing', page: '/pricing' },
  { label: 'Questions', home: '/#faq', page: '/faq' },
  { label: 'Blog', home: '/blog', page: '/blog' },
  { label: 'Contact', home: '/contact', page: '/contact' },
] as const;

/**
 * Where each home-page link's part of the page starts and ends (element ids). "Home" runs from the
 * top of the page until the apps; the last one ends with its own section.
 */
const REGIONS: [label: string, start: string | null, end: string | null][] = [
  ['Home', null, 'apps'],
  ['Apps', 'apps', 'pricing'],
  ['Pricing', 'pricing', 'faq'],
  ['Questions', 'faq', null],
];

/** On the home page, Home goes back to the top smoothly instead of reloading the page. */
function scrollToTop(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  window.history.replaceState(null, '', '/');
  // The day engine scrolls the page (it runs the smooth scrolling).
  window.dispatchEvent(new Event('krakye:top'));
}

/** The active link's underline: one soft curve that rises to its peak right of centre. */
function Swoosh() {
  return (
    <svg viewBox="0 0 100 12" preserveAspectRatio="none" className="block h-2 w-full overflow-visible" aria-hidden>
      <path
        d="M2 10 Q 68 -3 98 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * The menu button's icon: three lines of different lengths, aligned right, with an amber full stop
 * on the middle one. On hover or press they settle to the same length.
 */
function MenuIcon() {
  const line = 'block h-[2px] rounded-full bg-current transition-all duration-300 ease-out';
  return (
    <span className="flex w-[22px] flex-col items-end gap-[5px]" aria-hidden>
      <span className={`${line} w-[22px]`} />
      <span className="flex items-center gap-[3px]">
        <span className={`${line} w-[11px] group-hover:w-[15px] group-active:w-[15px]`} />
        <span className="block h-[4px] w-[4px] rounded-full bg-amber" />
      </span>
      <span className={`${line} w-[16px] group-hover:w-[22px] group-active:w-[22px]`} />
    </span>
  );
}

/** The label of the link for the part of the page under the header, or for the current page. */
function useActiveLabel() {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== '/') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let found: string | null = null;
      for (const [label, startId, endId] of REGIONS) {
        const start = startId ? document.getElementById(startId) : document.body;
        if (!start) continue;
        const top = startId ? start.getBoundingClientRect().top : -Infinity;
        const bottom = endId
          ? document.getElementById(endId)?.getBoundingClientRect().top ?? Infinity
          : start.getBoundingClientRect().bottom;
        if (top <= line && bottom > line) found = label;
      }
      setSection(found);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return pathname === '/'
    ? section
    : (LINKS.find(link => link.page !== '/' && (pathname === link.page || pathname.startsWith(`${link.page}/`)))?.label ?? null);
}

/**
 * The header stays at the top of the screen in the colour of the section behind it: its background
 * is the sky and its text, logo and button follow the sky's colours (set by the day engine).
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveLabel();
  const onHome = usePathname() === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled;
  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50"
        // The same colour as the sky behind it, so it reads as part of the section, not a bar on top.
        style={{ background: 'var(--sky, var(--paper))', color: 'var(--sky-soft, var(--ink-soft))' }}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[padding] duration-300 ${solid ? 'py-3.5' : 'py-6'}`}>
          <Link href="/" aria-label="Krakye home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-8 text-[0.95rem] font-medium lg:flex">
            {LINKS.map(({ label, home, page }) => (
              <Link
                key={label}
                href={onHome ? home : page}
                onClick={onHome && home === '/' ? scrollToTop : undefined}
                aria-current={active === label ? 'page' : undefined}
                className="relative transition hover:text-[var(--sky-ink,var(--ink))] aria-[current=page]:text-[var(--sky-ink,var(--ink))]"
              >
                {label}
                {active === label ? (
                  // A hand-drawn underline that slides from link to link.
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute -bottom-2 left-[-6%] w-[112%]"
                    style={{ color: 'var(--sky-accent, var(--purple))' }}
                  >
                    <Swoosh />
                  </motion.span>
                ) : null}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-5">
            <a href={site.signInUrl} target="_blank" rel="noopener" className="hidden text-[0.95rem] font-medium transition hover:text-[var(--sky-ink,var(--ink))] sm:block">
              Sign in
            </a>
            <a
              href={site.startTrialUrl} target="_blank" rel="noopener"
              className="rounded-full px-4 py-2 text-[13px] font-semibold transition hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
              style={{ background: 'var(--sky-accent, var(--purple))', color: 'var(--sky-on-accent, #fff)' }}
            >
              Start free
            </a>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(value => !value)}
              className="group -mr-2 grid h-10 w-10 place-items-center text-[var(--sky-ink,var(--ink))] lg:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open ? <MenuScreen active={active} onHome={onHome} onClose={close} /> : null}
      </AnimatePresence>
    </>
  );
}

/**
 * The phone menu: a full screen in Krakye purple, opening in a circle from the menu button. It looks
 * the same over any section, and the page behind it doesn't scroll while it's open.
 */
function MenuScreen({ active, onHome, onClose }: { active: string | null; onHome: boolean; onClose: () => void }) {
  useEffect(() => {
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    const onResize = () => window.innerWidth >= 1024 && onClose();
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      root.style.overflow = before;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.6rem)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 2.6rem) 2.6rem)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.6rem)' }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[60] flex flex-col bg-purple text-white lg:hidden"
      // The logo takes its colours from these: white cap and word, purple band.
      style={{ '--sky-brand': '#ffffff', '--sky': '#5e17eb' } as CSSProperties}
    >
      <div className="flex items-center justify-between px-5 py-6">
        <Link href="/" onClick={onClose} aria-label="Krakye home">
          <Logo />
        </Link>
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid h-10 w-10 place-items-center">
          <span className="relative block h-3 w-5">
            <span className="absolute left-0 top-1.5 h-0.5 w-5 rotate-45 bg-current" />
            <span className="absolute left-0 top-1.5 h-0.5 w-5 -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <nav className="flex flex-1 flex-col items-center justify-evenly py-6">
        {LINKS.map(({ label, home, page }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 + i * 0.06, duration: 0.4 }}
          >
            <Link
              href={onHome ? home : page}
              onClick={event => {
                if (onHome && home === '/') scrollToTop(event);
                onClose();
              }}
              aria-current={active === label ? 'page' : undefined}
              className="display relative block text-[clamp(2.6rem,12vw,3.6rem)] leading-none"
            >
              {label}
              {active === label ? (
                <span className="absolute -bottom-3 left-[-4%] w-[108%] text-amber">
                  <Swoosh />
                </span>
              ) : null}
            </Link>
          </motion.div>
        ))}
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex gap-3 px-5 pb-8"
      >
        <a
          href={site.signInUrl}
          target="_blank"
          rel="noopener"
          className="flex-1 rounded-full border-2 border-white/40 py-3.5 text-center font-semibold"
        >
          Sign in
        </a>
        <a
          href={site.startTrialUrl}
          target="_blank"
          rel="noopener"
          className="flex-1 rounded-full bg-white py-3.5 text-center font-semibold text-purple"
        >
          Start free
        </a>
      </motion.div>
    </motion.div>
  );
}
