'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Scene } from '@/components/scene';
import { site } from '@/lib/site';

type Stores = { play: string; appStore: string };

const PHONE_APPS: {
  key: 'teacher' | 'parent';
  name: string;
  icon: string;
  who: string;
  signIn: string;
  tint: string;
  wallpaper: string;
  stores: Stores;
}[] = [
  {
    key: 'teacher',
    name: 'Krakye Teacher',
    icon: '/apps/teacher-icon.png',
    who: 'For class and subject teachers',
    signIn: 'Your school code and the email address your school added for you.',
    tint: 'bg-amber-soft',
    wallpaper: 'from-[#5e17eb] via-[#7c3aed] to-[#f5a623]',
    stores: site.stores.teacher,
  },
  {
    key: 'parent',
    name: 'Krakye Parent',
    icon: '/apps/parent-icon.png',
    who: 'For parents and guardians',
    signIn: 'Your school code and the phone number the school has for you. We text a code the first time.',
    tint: 'bg-[#dff3e6]',
    wallpaper: 'from-[#1d4ed8] via-[#3b82f6] to-[#34d399]',
    stores: site.stores.parent,
  },
];

function AppleLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function PlayLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M3.6 1.8 13.6 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" fill="#00c3ff" />
      <path d="M3.6 1.8 13.6 12l3.3-3.3L4.8 1.8c-.4-.2-.8-.2-1.2 0Z" fill="#00e676" />
      <path d="M3.6 22.2 13.6 12l3.3 3.3-12.1 6.9c-.4.2-.8.2-1.2 0Z" fill="#ff3d5a" />
      <path d="m16.9 8.7-3.3 3.3 3.3 3.3 3.5-2c1-.6 1-2 0-2.6Z" fill="#ffc400" />
    </svg>
  );
}

/** A store badge. Until the store link is set it shows, dimmed, with a "Soon" sticker. */
function StoreBadge({ store, url }: { store: 'play' | 'appStore'; url: string }) {
  const inner = (
    <>
      {store === 'play' ? <PlayLogo className="h-6 w-6 shrink-0" /> : <AppleLogo className="h-6 w-6 shrink-0" />}
      <span className="flex flex-col whitespace-nowrap text-left leading-none">
        <span className="text-[9px] font-medium text-white/75">{store === 'play' ? 'Get it on' : 'Download on the'}</span>
        <span className="mt-1 text-[0.95rem] font-semibold tracking-tight">{store === 'play' ? 'Google Play' : 'App Store'}</span>
      </span>
    </>
  );
  const shape = 'relative flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-ink px-3 py-2.5 text-white';
  if (url) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className={`${shape} transition hover:-translate-y-0.5 hover:bg-black`}>
        {inner}
      </a>
    );
  }
  return (
    <span className={shape} aria-label={`${store === 'play' ? 'Google Play' : 'App Store'}: coming soon`}>
      <span className="flex items-center gap-2 opacity-55">{inner}</span>
      <span className="hand absolute -right-2 -top-3 rotate-6 rounded-full bg-amber px-2.5 text-lg leading-snug text-ink">soon</span>
    </span>
  );
}

/** The top of a phone, on its home screen, with the app's icon in the middle of the dock row. */
function PhoneHome({ icon, name, wallpaper }: { icon: string; name: string; wallpaper: string }) {
  return (
    <div className="relative mx-auto h-40 w-44 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-64 rounded-[2.2rem] border-[7px] border-ink bg-ink shadow-[0_24px_40px_-24px_rgba(22,18,31,0.6)]">
        <div className={`relative h-full overflow-hidden rounded-[1.9rem] bg-gradient-to-br ${wallpaper}`}>
          <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-ink" />
          <div className="mt-2 flex justify-between px-5 text-[9px] font-semibold text-white/90">
            <span>06:45</span>
            <span>● ● ●</span>
          </div>
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.3 }}
            className="mt-3.5 flex flex-col items-center"
          >
            <span className="overflow-hidden rounded-[1.15rem] bg-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] ring-2 ring-white/70">
              <Image src={icon} alt={`${name} app icon`} width={60} height={60} className="block h-[60px] w-[60px]" />
            </span>
            <span className="mt-1.5 text-[11px] font-semibold text-white drop-shadow">{name}</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/** A browser window on the admin panel's address, with a sketch of the dashboard inside. */
function BrowserWindow() {
  return (
    <div className="relative mx-auto h-40 w-full max-w-[17rem] overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-60 overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-[0_24px_40px_-24px_rgba(22,18,31,0.6)]">
        <div className="flex items-center gap-2 border-b border-ink/10 bg-paper px-3 py-2.5">
          <span className="flex gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[11px] text-ink-soft">
            <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0" aria-hidden>
              <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span className="truncate">admin.krakye.app</span>
          </span>
        </div>
        <div className="flex h-full">
          <div className="w-14 space-y-2 bg-purple p-2.5">
            <div className="h-2 w-full rounded bg-white/80" />
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className={`h-1.5 rounded bg-white/35 ${i === 1 ? 'w-3/4' : 'w-full'}`} />
            ))}
          </div>
          <div className="flex-1 p-3">
            <div className="h-2.5 w-24 rounded bg-ink/80" />
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                ['Attendance', '94%'],
                ['Fees', '78%'],
                ['Pupils', '412'],
                ['Staff', '24'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-paper p-2">
                  <p className="text-[8px] text-ink-faint">{label}</p>
                  <p className="display text-lg leading-none text-ink">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-2 flex h-10 items-end gap-1 rounded-lg bg-paper px-2 pb-1.5">
              {[40, 65, 50, 80, 72, 90, 60].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-purple/70" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const card = 'sketch relative flex flex-col rounded-3xl p-6 text-ink';
const reveal = (i: number) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10% 0px' },
  transition: { delay: i * 0.12, duration: 0.7 },
});

/**
 * Which app is for whom, and where to get it. `standalone`: on its own page (/apps), where its
 * heading is the page's main heading.
 */
export function Downloads({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <Scene minute={1852} label="The Apps" id="apps" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end md:max-lg:text-center">
          <Heading className="display text-[clamp(3rem,8vw,6.5rem)]">
            One school. <span className="accent text-purple">Three ways in.</span>
          </Heading>
          <p className="max-w-md text-lg leading-relaxed text-ink-soft md:max-lg:mx-auto md:max-lg:max-w-xl">
            Your school signs up once. Then everyone uses the part made for them, and teachers and parents never create an
            account: your school adds them.
          </p>
        </div>

        {/* Tablet: two cards a row on a four-column grid, so the last one can sit centred below. */}
        <div className="mt-16 grid gap-6 md:grid-cols-4 lg:grid-cols-3">
          <motion.article {...reveal(0)} className={`${card} bg-lilac md:col-span-2 lg:col-span-1`}>
            <BrowserWindow />
            <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-ink-soft">On the Web</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight">Krakye Admin</h3>
            <p className="mt-1 text-sm text-ink-soft">For the head, the bursar and the office</p>
            <div className="mt-auto pt-5">
              <a
                href={site.startTrialUrl} target="_blank" rel="noopener"
                className="group flex items-center justify-center gap-2 rounded-xl bg-purple px-4 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-violet"
              >
                Get in <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <p className="mt-2 text-center text-sm text-ink-soft">
                Already registered?{' '}
                <a href={site.signInUrl} target="_blank" rel="noopener" className="font-semibold text-purple hover:underline">
                  Sign in
                </a>
              </p>
            </div>
          </motion.article>

          {PHONE_APPS.map((app, i) => (
            <motion.article key={app.key} {...reveal(i + 1)} className={`${card} ${app.tint} md:col-span-2 lg:col-span-1 ${i === 1 ? 'md:col-start-2 lg:col-start-auto' : ''}`}>
              <PhoneHome icon={app.icon} name={app.name} wallpaper={app.wallpaper} />
              <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-ink-soft">Android and iPhone</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight">{app.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{app.who}</p>
              <div className="mt-auto flex gap-3 pt-5">
                <StoreBadge store="play" url={app.stores.play} />
                <StoreBadge store="appStore" url={app.stores.appStore} />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div {...reveal(0)} className="sketch relative mt-6 rounded-3xl bg-white p-6 text-ink sm:p-7">
          <h3 className="text-lg font-bold">How to sign in</h3>
          <ul className="mt-3 grid gap-4 text-sm leading-relaxed md:grid-cols-3 md:gap-8">
            {[
              ['Krakye Admin', 'Open the address in any browser on a laptop or desktop and sign in with your school account. Nothing to install.'],
              ...PHONE_APPS.map(app => [app.name, app.signIn]),
            ].map(([name, how]) => (
              <li key={name}>
                <span className="block font-semibold">{name}</span>
                <span className="text-ink-soft">{how}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="hand text-3xl text-purple">
            the phone apps are in testing with our first schools. they&apos;ll be on the stores soon.
          </p>
          <Link href="/contact?topic=early-access" className="font-semibold text-purple underline-offset-4 hover:underline">
            Want your school in the early group? Talk to us →
          </Link>
        </div>
      </div>
    </Scene>
  );
}
