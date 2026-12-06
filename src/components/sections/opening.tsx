'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Arrow, SchoolBlock, Squiggle } from '@/components/art';
import { Scene } from '@/components/scene';
import { site } from '@/lib/site';

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const } },
};

export function Hero() {
  return (
    <Scene minute={405} label="The First Bell" className="overflow-hidden pt-48 sm:pt-56">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="mx-auto max-w-6xl px-5 text-center"
      >
        <motion.h1 variants={rise} className="display text-[clamp(3.6rem,13vw,10.5rem)] text-ink">
          Run the school.
          <br />
          <span className="relative mr-[0.08em] inline-block">
            <span className="accent text-purple">Not</span>
            <Squiggle className="absolute -bottom-2 left-0 h-4 w-full sm:-bottom-3 sm:h-6" />
          </span>{' '}
          the paperwork.
        </motion.h1>
        <motion.p variants={rise} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
          Krakye keeps your registers, fees, grades and parent updates in one place, so you can lead your school instead
          of chasing it.
        </motion.p>
        <motion.div variants={rise} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={site.startTrialUrl} target="_blank" rel="noopener"
            className="group inline-flex items-center gap-2 rounded-full bg-purple px-7 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgba(94,23,235,0.8)] transition hover:-translate-y-0.5 hover:bg-violet"
          >
            Start your free {site.trialDays}-day trial
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <Link
            href={site.demoUrl}
            className="sketch inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-ink transition hover:-translate-y-0.5"
          >
            Book a demo session with us
          </Link>
        </motion.div>
        <motion.p variants={rise} className="mt-5 text-sm text-ink-faint">
          No card needed · Pay yearly by mobile money or card · Made for Ghanaian schools
        </motion.p>
      </motion.div>

      <div className="relative mx-auto mt-10 max-w-5xl px-2 sm:mt-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <SchoolBlock className="w-full" />
        </motion.div>
        <div className="pointer-events-none absolute -top-2 right-[3%] hidden w-44 rotate-6 text-purple md:block">
          <p className="hand text-2xl leading-tight">that&apos;s the bell. it rings at 6:45, every day.</p>
          <Arrow className="ml-24 h-14 w-20" />
        </div>
      </div>
    </Scene>
  );
}

const CHORES = [
  'Copy the JHS 2 register into the big book',
  'Chase 37 parents for second-term fees',
  "Find Kofi's marks from last term (which file??)",
  'Add up SBA + exam for 240 pupils',
  'Write every report card by Friday',
  "Answer the parents' WhatsApp group",
  'Receipt book no. 4 is full. Buy another',
];

/** The box in front of a chore: an empty pencil square, ticked in red pen when it's done. */
function TickBox({ checked }: { checked: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="mt-[0.55rem] h-6 w-6 shrink-0 overflow-visible">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        fill="none"
        className="stroke-ink-faint transition group-hover:stroke-ink-soft"
        strokeWidth="1.6"
        filter="url(#sketch)"
      />
      <motion.path
        d="M5.5 12.5 10 17.5 21 2.5"
        fill="none"
        stroke="#e5484d"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
        transition={{ pathLength: { duration: 0.3, ease: 'easeOut' }, opacity: { duration: 0.1 } }}
      />
    </svg>
  );
}

export function Problem() {
  const [done, setDone] = useState<number[]>([]);
  const toggle = (i: number) => setDone(current => (current.includes(i) ? current.filter(x => x !== i) : [...current, i]));
  const allDone = done.length === CHORES.length;
  return (
    <Scene minute={415} label="Before Krakye" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <h2 className="display text-[clamp(3rem,8vw,6.5rem)] md:max-lg:text-center">
            Every school day starts with <span className="accent text-purple">a pile.</span>
          </h2>

          <div className="mt-12 space-y-9 md:max-lg:mx-auto md:max-lg:w-fit">
            {[
              ['The work is real.', 'Registers, receipt books, mark sheets and report cards. All by hand, all in different places.'],
              [
                'So is the feeling.',
                'You end most days feeling behind, and parents still ask, “How is my child doing?”',
              ],
              [
                'And it shouldn’t be this way.',
                'Teachers should spend their time teaching and heads should spend theirs leading, not copying numbers from one book into another.',
              ],
            ].map(([title, body], i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="flex gap-5"
              >
                <span className="font-mono text-sm text-ink-faint">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 max-w-md text-lg leading-relaxed text-ink-soft">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* The to-do list, written in an exercise book, getting longer. */}
        <motion.div
          initial={{ rotate: 0, opacity: 0, y: 40 }}
          whileInView={{ rotate: 2.2, opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.9 }}
          className="relative self-start"
        >
          <div className="relative overflow-hidden rounded-sm bg-[#fffdf7] shadow-[0_30px_60px_-30px_rgba(22,18,31,0.55)]">
            <div className="absolute inset-y-0 left-12 w-[2px] bg-red/50" />
            <div className="ruled pb-10 pl-16 pr-6 pt-12 sm:pr-16">
              <p className="hand text-3xl leading-[2.4rem] text-ink">To do — today</p>
              <ul className="mt-[2.4rem]">
                {CHORES.map((chore, i) => (
                  <motion.li
                    key={chore}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.35, delay: 0.35 + i * 0.28 }}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done.includes(i)}
                      onClick={() => toggle(i)}
                      className="hand group flex w-full cursor-pointer gap-3 text-left text-[1.55rem] leading-[2.4rem] text-[#1f3a8a]"
                    >
                      <TickBox checked={done.includes(i)} />
                      <span className="min-w-0">
                        <span className="strike" data-done={done.includes(i)}>
                          {chore}
                        </span>
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <AnimatePresence mode="wait" initial={false}>
                {allDone ? (
                  <motion.p
                    key="done"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="hand mt-[2.4rem] -rotate-2 text-3xl leading-[2.4rem] text-purple"
                  >
                    …all done. That&apos;s every day with Krakye.
                  </motion.p>
                ) : (
                  <motion.p
                    key="again"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: done.length ? 0 : 0.45 + CHORES.length * 0.28, duration: 0.4 }}
                    className="hand mt-[2.4rem] -rotate-3 text-3xl leading-[2.4rem] text-red"
                  >
                    …and tomorrow, all of it again.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            {/* A ring from a cup of tea. */}
            <svg viewBox="0 0 100 100" aria-hidden className="absolute -right-6 bottom-10 h-36 w-36 opacity-30">
              <circle cx="50" cy="50" r="36" fill="none" stroke="#8a5a2b" strokeWidth="5" filter="url(#sketch-strong)" />
            </svg>
          </div>
          <p
            aria-hidden
            className={`hand mt-4 text-center text-2xl text-purple transition-opacity duration-500 ${done.length ? 'opacity-0' : 'opacity-100'}`}
          >
            go on, tick one off ↑
          </p>
        </motion.div>
      </div>
    </Scene>
  );
}

const APPS = [
  {
    name: 'Admin, on the web',
    who: 'For the Head, the Bursar and the Office',
    body: 'Students, classes, staff, fees, results and school news, all in one place.',
    tint: 'bg-lilac',
  },
  {
    name: 'Teacher app',
    who: 'For Every Teacher',
    body: 'Mark the register, enter scores and check in for the day from a phone.',
    tint: 'bg-amber-soft',
  },
  {
    name: 'Parent app',
    who: 'For Every Family',
    body: 'Attendance, grades, fees and school news for each child, the moment they change.',
    tint: 'bg-[#dff3e6]',
  },
];

export function Guide() {
  return (
    <Scene minute={430} label="Enter Krakye" className="pb-8 pt-24 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end md:max-lg:text-center">
          <h2 className="display text-[clamp(3rem,8vw,6.5rem)]">
            We know the pile. <span className="accent text-purple">So we built a home for it.</span>
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft md:max-lg:mx-auto md:max-lg:max-w-2xl">
            Krakye was made for the way Ghanaian schools actually run: terms and academic years, SBA and exam scores, fees
            in cedis paid by mobile money, and parents who live on their phones. One system, three ways in.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {APPS.map((app, i) => (
            <motion.article
              key={app.name}
              initial={{ opacity: 0, y: 40, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: i === 1 ? 0 : i === 0 ? -1.2 : 1.2 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -8, rotate: 0 }}
              className={`sketch rounded-3xl p-7 ${app.tint}`}
            >
              <p className="font-mono text-xs tracking-[0.12em] text-ink-soft">{app.who}</p>
              <h3 className="display mt-4 text-5xl">{app.name}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">{app.body}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {['Cedis and mobile money', 'SBA + exam weighting', 'Terms and academic years', 'Report cards with positions', 'Android and iPhone apps'].map(chip => (
            <span key={chip} className="rounded-full border border-ink/15 bg-white/60 px-4 py-2 text-sm font-medium text-ink-soft">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </Scene>
  );
}
