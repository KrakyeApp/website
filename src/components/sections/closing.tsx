'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { Cap, Squiggle, Tick } from '@/components/art';
import { Logo } from '@/components/logo';
import { Scene } from '@/components/scene';
import { FAQS } from '@/lib/faqs';
import { plans, site } from '@/lib/site';

const WITHOUT = [
  'Fees owed, but nobody is sure by whom',
  'Report cards finished the night before vacation',
  'A missing register, a missing mark sheet, an argument',
  'Parents who hear about problems last',
  'The same pile waiting next term',
];
const WITH = [
  'Every cedi billed, paid and receipted, by pupil and by year',
  'Report cards ready the day you sign off',
  'Every register and score kept, for every year',
  'Parents who know before they ask',
  'A head with time to lead',
];

/** The cost of doing nothing, against what a term looks like with Krakye. */
export function Stakes() {
  const [withKrakye, setWithKrakye] = useState(true);
  const items = withKrakye ? WITH : WITHOUT;
  return (
    <Scene minute={1380} until={1785} label="Before You Sleep" className="sky-ink py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <h2 className="display text-[clamp(3rem,8vw,6.5rem)]">
          Picture the end of <span className="accent sky-accent">this term.</span>
        </h2>

        <div role="group" aria-label="Compare a term" className="mx-auto mt-10 inline-flex gap-2 rounded-full p-1.5"
          style={{ boxShadow: 'inset 0 0 0 1px var(--sky-line, rgba(22,18,31,0.08))' }}
        >
          {[false, true].map(value => {
            const active = withKrakye === value;
            return (
              <button
                key={String(value)}
                type="button"
                aria-pressed={active}
                onClick={() => setWithKrakye(value)}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition sm:px-6 ${
                  active
                    ? value
                      ? 'bg-amber text-ink shadow-[0_6px_20px_-6px_rgba(245,166,35,0.6)]'
                      : 'bg-white text-ink shadow-[0_6px_20px_-6px_rgba(255,255,255,0.4)]'
                    : 'sky-ink group hover:-translate-y-0.5'
                }`}
              >
                {/* Drawn in the text colour, so the pill shows on a light sky and a dark one alike. */}
                {active ? null : (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-current opacity-35 transition group-hover:opacity-60"
                  />
                )}
                <span aria-hidden className={value ? '' : 'text-red'}>
                  {value ? '✓' : '✗'}
                </span>
                {value ? 'With Krakye' : 'Without Krakye'}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.ul
              key={String(withKrakye)}
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
              className="space-y-3"
            >
              {items.map(item => (
                <motion.li
                  key={item}
                  variants={{ hidden: { opacity: 0, x: withKrakye ? 20 : -20 }, show: { opacity: 1, x: 0 } }}
                  className={`flex items-center justify-center gap-3 rounded-2xl px-5 py-4 text-lg sm:gap-4 ${
                    withKrakye ? 'bg-white/10 sky-ink' : 'bg-white/5 sky-ink opacity-60'
                  }`}
                >
                  {withKrakye ? (
                    <Tick className="sky-accent h-6 w-7 shrink-0" />
                  ) : (
                    <span className="w-7 shrink-0 text-center text-2xl text-[#ff8a8f]">✗</span>
                  )}
                  <span className={withKrakye ? '' : 'line-through decoration-white/30'}>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </Scene>
  );
}

const STEPS = [
  {
    title: 'Register your school',
    body: `It takes a few minutes and starts your ${site.trialDays}-day free trial of everything. No card needed.`,
  },
  {
    title: 'Add your classes, pupils and staff',
    body: 'Set up your terms, classes and fees once. Bring in your pupils and staff, and the school is ready.',
  },
  {
    title: 'Invite teachers and parents',
    body: 'They download the app and sign in with the details your school has for them. From tomorrow, the day runs itself.',
  },
];

export function Plan() {
  return (
    <Scene minute={1845} label="A New Day" id="start" className="pb-24 pt-32 sm:pb-32 sm:pt-44">
      <div className="mx-auto max-w-6xl px-5">
        {/* The night is still lifting while this heading comes in, so it follows the sky. */}
        <h2 className="display sky-ink max-w-4xl text-[clamp(3rem,8vw,6.5rem)] md:max-lg:mx-auto md:max-lg:text-center">
          Tomorrow can start <span className="accent sky-accent">differently.</span>
        </h2>
        <p className="sky-ink mt-6 max-w-xl text-lg opacity-80 md:max-lg:mx-auto md:max-lg:text-center">Three steps, and you don&apos;t need anyone from IT.</p>

        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="sketch relative rounded-3xl bg-white p-7 text-ink"
            >
              <span className="display block text-[5.5rem] leading-none text-purple">{i + 1}</span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <a
            href={site.startTrialUrl} target="_blank" rel="noopener"
            className="group inline-flex items-center gap-2 rounded-full bg-purple px-8 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgba(94,23,235,0.8)] transition hover:-translate-y-0.5 hover:bg-violet"
          >
            Register your school <span className="transition group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </Scene>
  );
}

/** `standalone`: on its own page (/pricing), where its heading is the page's main heading. */
export function Pricing({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <Scene minute={1860} label="Pricing" id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end md:max-lg:text-center">
          <Heading className="display text-[clamp(3rem,8vw,6.5rem)]">
            One price a year. <span className="accent text-purple">Every pupil included.</span>
          </Heading>
          <p className="max-w-sm text-lg text-ink-soft md:max-lg:mx-auto md:max-lg:max-w-md">
            No per-pupil fees. Pay once a year by mobile money or card, and start with {site.trialDays} days free.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {plans.map(plan => {
            const highlighted = 'highlighted' in plan && plan.highlighted;
            return (
              <motion.div
                key={plan.key}
                whileHover={{ y: -6 }}
                className={`sketch relative rounded-[2rem] p-8 sm:p-10 ${highlighted ? 'bg-purple text-white' : 'bg-white text-ink'}`}
              >
                {highlighted ? (
                  <span className="hand absolute -top-6 right-8 z-10 rotate-3 rounded-full bg-amber px-5 pb-1.5 pt-1 text-2xl leading-normal text-ink">
                    the full campus
                  </span>
                ) : null}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className={`mt-2 ${highlighted ? 'text-white/75' : 'text-ink-soft'}`}>{plan.tagline}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className="font-mono text-lg">GHS</span>
                  <span className="display text-7xl sm:text-8xl">{plan.priceGhs.toLocaleString('en-GH')}</span>
                  <span className={highlighted ? 'text-white/70' : 'text-ink-faint'}>/ year</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex gap-3">
                      <Tick className={`mt-0.5 h-5 w-6 shrink-0 ${highlighted ? 'text-amber' : 'text-purple'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.startTrialUrl} target="_blank" rel="noopener"
                  className={`mt-10 block rounded-full py-4 text-center font-semibold transition hover:-translate-y-0.5 ${
                    highlighted ? 'bg-white text-purple' : 'bg-ink text-white hover:bg-purple'
                  }`}
                >
                  Start free for {site.trialDays} days
                </a>
              </motion.div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-ink-faint">
          Your trial includes everything in Pro Campus. If you don&apos;t renew, your records stay safe and readable.
        </p>
      </div>
    </Scene>
  );
}

/**
 * `standalone`: on its own page (/faq). Its heading is the page's main heading and every answer
 * starts open, so the page reads as a list of answers.
 */
export function Faq({ standalone = false }: { standalone?: boolean }) {
  const [open, setOpen] = useState<number[]>(standalone ? FAQS.map((_, i) => i) : [0]);
  const toggle = (i: number) =>
    setOpen(current =>
      current.includes(i) ? current.filter(x => x !== i) : standalone ? [...current, i] : [i],
    );
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <Scene minute={1875} label="Questions" id="faq" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="md:max-lg:text-center">
          <Heading className="display text-[clamp(3rem,7vw,5.5rem)]">
            Fair <span className="accent text-purple">questions.</span>
          </Heading>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {FAQS.map(([question, answer], i) => (
            <div key={question}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={open.includes(i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-6"
              >
                <span className="text-base font-semibold tracking-tight sm:text-xl">{question}</span>
                <motion.span animate={{ rotate: open.includes(i) ? 45 : 0 }} className="text-2xl font-light text-purple sm:text-3xl">
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open.includes(i) ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-4 text-[0.95rem] leading-relaxed text-ink-soft sm:pb-6 sm:text-lg">{answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

export function Finale() {
  return (
    <Scene minute={1890} label="Your First Bell" className="pb-16 pt-24 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-purple px-6 py-20 text-center text-white sm:px-12 sm:py-28">
          <Cap board="#ffffff" band="#5e17eb" className="absolute -left-6 top-8 h-24 w-32 -rotate-12 opacity-25" />
          <Cap board="#ffffff" band="#5e17eb" className="absolute -right-4 bottom-6 h-28 w-36 rotate-12 opacity-25" />
          <h2 className="display mx-auto max-w-4xl text-[clamp(3.2rem,9vw,7.5rem)]">
            Ring in a <span className="accent relative inline-block text-amber">better term.<Squiggle className="absolute -bottom-3 left-0 h-5 w-full" color="#ffffff" /></span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white/80">
            Start your {site.trialDays}-day free trial today. Your registers, fees and report cards, in one place from this term.
          </p>
          <a
            href={site.startTrialUrl} target="_blank" rel="noopener"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-purple transition hover:-translate-y-0.5"
          >
            Start your free trial <span className="transition group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </Scene>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-28 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          <Link href="/" className="hover:text-ink">Home</Link>
          <Link href="/apps" className="hover:text-ink">Apps</Link>
          <Link href="/pricing" className="hover:text-ink">Pricing</Link>
          <Link href="/faq" className="hover:text-ink">Questions</Link>
          <Link href="/blog" className="hover:text-ink">Blog</Link>
          <Link href="/contact" className="hover:text-ink">Contact</Link>
          <a href={site.signInUrl} target="_blank" rel="noopener" className="hover:text-ink">Sign in</a>
        </nav>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-faint">
          <Link href="/support" className="hover:text-ink">Support</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
          <Link href="/privacy" className="hover:text-ink">Privacy</Link>
          <span>© Krakye</span>
        </div>
      </div>
    </footer>
  );
}
