'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Phone, Tick } from '@/components/art';
import { Scene } from '@/components/scene';

/* ------------------------------------------------------------------------------------------------
 * Layout shared by the scenes of the day.
 * ----------------------------------------------------------------------------------------------*/

function DayScene({
  id,
  minute,
  until,
  label,
  title,
  accent,
  body,
  points,
  demo,
  flip = false,
  hint,
}: {
  id?: string;
  minute: number;
  until?: number;
  label: string;
  title: string;
  accent: string;
  body: string;
  points: string[];
  demo: ReactNode;
  flip?: boolean;
  hint: string;
}) {
  return (
    <Scene id={id} minute={minute} until={until} label={label} className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20">
        {/* The sky can change behind this text while it is on screen, so its colour follows the sky. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.8 }}
          className={`sky-ink min-w-0 md:max-lg:text-center ${flip ? 'lg:order-2' : ''}`}
        >
          <h2 className="display text-[clamp(2.8rem,7vw,5.6rem)]">
            {title} <span className="accent sky-accent">{accent}</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-80 md:max-lg:mx-auto">{body}</p>
          <ul className="mt-7 space-y-3 md:max-lg:mx-auto md:max-lg:w-fit md:max-lg:text-left">
            {points.map(point => (
              <li key={point} className="flex gap-3 text-base opacity-90">
                <Tick className="sky-accent mt-0.5 h-5 w-6 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: flip ? -1.5 : 1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.9, delay: 0.1 }}
          // min-w-0: a wide demo (the grades table) scrolls inside its card instead of widening the page.
          className={`relative min-w-0 text-ink ${flip ? 'lg:order-1' : ''}`}
        >
          {demo}
          <p className="hand sky-accent mt-4 text-center text-2xl">{hint}</p>
        </motion.div>
      </div>
    </Scene>
  );
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`sketch rounded-[1.75rem] bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(22,18,31,0.45)] sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

function money(value: number) {
  return value.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function ordinal(value: number) {
  const mod100 = value % 100;
  const suffix = mod100 >= 11 && mod100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[value % 10] ?? 'th';
  return `${value}${suffix}`;
}

/* ------------------------------------------------------------------------------------------------
 * 07:30 Register
 * ----------------------------------------------------------------------------------------------*/

type Mark = 'present' | 'absent' | 'late' | null;
const NEXT_MARK: Record<string, Mark> = { null: 'present', present: 'absent', absent: 'late', late: 'present' };
const MARK_STYLE: Record<Exclude<Mark, null>, { label: string; className: string }> = {
  present: { label: 'Present', className: 'bg-[#dff3e6] text-[#0b7a3b]' },
  absent: { label: 'Absent', className: 'bg-[#fde2e3] text-[#c4262e]' },
  late: { label: 'Late', className: 'bg-amber-soft text-[#9a5b00]' },
};
const PUPILS = ['Ama Owusu', 'Kwame Mensah', 'Yaw Boateng', 'Akosua Asante', 'Kofi Adjei', 'Efua Ansah', 'Kojo Tetteh', 'Abena Darko'];
const START_MARKS: Mark[] = ['present', 'present', 'present', 'late', 'present', 'present', null, null];

function RegisterDemo() {
  const [marks, setMarks] = useState<Mark[]>(START_MARKS);
  const count = (mark: Mark) => marks.filter(m => m === mark).length;
  const done = marks.every(Boolean);
  return (
    <Card className="max-sm:p-4">
      <div className="flex items-center gap-2.5 rounded-2xl bg-[#dff3e6] px-3 py-2.5 text-xs text-[#0b5c2e] sm:gap-3 sm:px-4 sm:py-3 sm:text-sm">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0b7a3b] text-[10px] font-bold text-white sm:h-8 sm:w-8 sm:text-xs">MA</span>
        <span>
          <b>Ms. Adjei</b> checked in at 07:24 · photo ✓ · on campus ✓
        </span>
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 sm:mt-5">
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.12em] text-ink-faint sm:text-xs">JHS 2 · Morning Register</p>
          <p className="mt-1 text-base font-bold sm:text-xl">Tap a name to mark it</p>
        </div>
        <button
          type="button"
          onClick={() => setMarks(PUPILS.map(() => 'present'))}
          className="shrink-0 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-purple sm:px-4 sm:py-2 sm:text-xs"
        >
          All present
        </button>
      </div>
      <ul className="mt-3 divide-y divide-ink/10 sm:mt-4">
        {PUPILS.map((name, i) => {
          const mark = marks[i];
          return (
            <li key={name}>
              <button
                type="button"
                onClick={() => setMarks(current => current.map((m, k) => (k === i ? NEXT_MARK[String(m)] : m)))}
                className="flex w-full items-center gap-2.5 py-2 text-left transition hover:bg-lilac/40 sm:gap-3 sm:py-2.5"
              >
                <span className="w-5 font-mono text-[10px] text-ink-faint sm:w-6 sm:text-xs">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-sm font-medium sm:text-base">{name}</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={mark ?? 'none'}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:px-3 sm:py-1 sm:text-xs ${mark ? MARK_STYLE[mark].className : 'border border-dashed border-ink/25 text-ink-faint'}`}
                  >
                    {mark ? MARK_STYLE[mark].label : 'Not marked'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center sm:mt-4">
        {(['present', 'absent', 'late'] as const).map(mark => (
          <div key={mark} className="rounded-xl bg-paper py-1.5 sm:py-2">
            <div className="font-mono text-base font-semibold tabular-nums sm:text-lg">{count(mark)}</div>
            <div className="text-[11px] text-ink-soft sm:text-xs">{MARK_STYLE[mark].label}</div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {done && (count('absent') > 0 || count('late') > 0) ? (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 text-xs text-ink-soft sm:text-sm"
          >
            🔔 {count('absent') + count('late')} parent{count('absent') + count('late') === 1 ? '' : 's'} told on their phones.
          </motion.p>
        ) : null}
      </AnimatePresence>
    </Card>
  );
}

/* ------------------------------------------------------------------------------------------------
 * 10:00 Fees
 * ----------------------------------------------------------------------------------------------*/

const FEE_ITEMS = [
  ['Tuition', 950],
  ['Feeding', 300],
  ['Books and stationery', 150],
  ['PTA levy', 50],
] as const;
const FEE_TOTAL = FEE_ITEMS.reduce((sum, [, amount]) => sum + amount, 0);
const FIRST_PAYMENT = { receipt: 'RCP-0412', method: 'Mobile money', amount: 600 };

function FeesDemo() {
  const [payments, setPayments] = useState([FIRST_PAYMENT]);
  const paid = payments.reduce((sum, p) => sum + p.amount, 0);
  const balance = Math.max(0, FEE_TOTAL - paid);
  const next = Math.min(425, balance);
  const record = () =>
    setPayments(current => [
      ...current,
      { receipt: `RCP-04${13 + current.length}`, method: current.length % 2 ? 'Mobile money' : 'Cash', amount: next },
    ]);
  return (
    <Card className="overflow-hidden max-sm:p-4">
      <div className="-mx-4 -mt-4 bg-lilac px-4 py-3 sm:-mx-6 sm:-mt-6 sm:px-6 sm:py-4">
        <p className="font-mono text-[10px] tracking-[0.12em] text-purple sm:text-xs">Second Term Bill</p>
        <p className="mt-1 text-base font-bold sm:text-xl">Kwame Mensah · Basic 6</p>
      </div>
      <div className="mt-3 divide-y divide-ink/10 text-[13px] sm:mt-4 sm:text-sm">
        {FEE_ITEMS.map(([item, amount]) => (
          <div key={item} className="flex justify-between py-1.5 sm:py-2">
            <span className="text-ink-soft">{item}</span>
            <span className="font-mono tabular-nums">{money(amount)}</span>
          </div>
        ))}
        <div className="flex justify-between py-1.5 font-semibold sm:py-2">
          <span>Total</span>
          <span className="font-mono tabular-nums">GHS {money(FEE_TOTAL)}</span>
        </div>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper sm:h-3">
        <motion.div className="h-full rounded-full bg-purple" animate={{ width: `${(paid / FEE_TOTAL) * 100}%` }} transition={{ type: 'spring', stiffness: 80, damping: 16 }} />
      </div>

      <ul className="mt-3 space-y-2 sm:mt-4">
        <AnimatePresence initial={false}>
          {payments.map(payment => (
            <motion.li
              key={payment.receipt}
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              className="flex items-center justify-between rounded-xl bg-paper px-3 py-1.5 text-xs sm:py-2 sm:text-sm"
            >
              <span>
                <span className="font-mono text-[10px] text-ink-faint sm:text-xs">{payment.receipt}</span> · {payment.method}
              </span>
              <span className="font-mono font-semibold text-[#0b7a3b] tabular-nums">+{money(payment.amount)}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="relative mt-4 flex items-center justify-between gap-3 sm:mt-5">
        <div>
          <p className="text-[11px] text-ink-soft sm:text-xs">Amount owed</p>
          <motion.p key={balance} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="whitespace-nowrap font-mono text-lg font-bold tabular-nums text-purple sm:text-2xl">
            GHS {money(balance)}
          </motion.p>
        </div>
        {balance > 0 ? (
          <button type="button" onClick={record} className="shrink-0 whitespace-nowrap rounded-full bg-purple px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet sm:px-5 sm:py-3 sm:text-sm">
            Record GHS {money(next)}
          </button>
        ) : (
          <button type="button" onClick={() => setPayments([FIRST_PAYMENT])} className="shrink-0 whitespace-nowrap rounded-full border border-ink/15 px-4 py-2.5 text-xs font-semibold sm:px-5 sm:py-3 sm:text-sm">
            Start over
          </button>
        )}
        <AnimatePresence>
          {balance === 0 ? (
            <motion.div
              initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14 }}
              className="pointer-events-none absolute -top-14 left-[18%] sm:-top-[4.5rem] sm:left-[22%] whitespace-nowrap rounded-lg border-[3px] border-[#0b7a3b] px-3 py-1.5 font-mono text-base font-black sm:border-4 sm:px-4 sm:py-2 sm:text-xl tracking-wide text-[#0b7a3b]"
            >
              Paid in Full
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------------------------------------
 * 12:30 News
 * ----------------------------------------------------------------------------------------------*/

function MiniPhone({ who, sent }: { who: string; sent: boolean }) {
  return (
    <Phone className="h-56 w-full">
      <div className="px-3">
        <p className="text-center font-mono text-[10px] text-ink-faint">12:31</p>
        <AnimatePresence>
          {sent ? (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: who === 'Parent' ? 0.35 : 0.15 }}
              className="mt-2 rounded-xl bg-paper p-2 text-left shadow-sm"
            >
              <p className="flex items-center gap-1 text-[8px] font-semibold text-ink-soft">
                <Image
                  src={who === 'Parent' ? '/apps/parent-icon.png' : '/apps/teacher-icon.png'}
                  alt=""
                  width={14}
                  height={14}
                  className="h-3.5 w-3.5 rounded-full bg-white object-cover ring-[0.5px] ring-purple/35"
                />
                Krakye {who} · now
              </p>
              <p className="mt-1 text-[10px] font-bold leading-snug">PTA meeting this Saturday</p>
              <p className="mt-0.5 text-[9px] leading-snug text-ink-soft">The PTA meets at 10am in the assembly hall.</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <p className="absolute inset-x-0 bottom-3 text-center font-mono text-[10px] tracking-[0.14em] text-ink-faint">{who}</p>
      </div>
    </Phone>
  );
}

function NewsDemo() {
  const [sent, setSent] = useState(false);
  return (
    <div className="grid gap-5">
      <Card className="max-sm:p-4">
        <p className="font-mono text-[10px] tracking-[0.12em] text-ink-faint sm:text-xs">New Post</p>
        <p className="mt-2 text-base font-bold sm:mt-3 sm:text-xl">PTA meeting this Saturday</p>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-soft sm:text-sm">
          Dear parents, the PTA meets on Saturday at 10am in the assembly hall. Please come with your ward&apos;s report book.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Parents', 'Teachers'].map(chip => (
            <span key={chip} className="rounded-full bg-lilac px-3 py-1 text-xs font-semibold text-purple">
              {chip}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSent(value => !value)}
          className={`mt-4 w-full rounded-full py-2.5 text-xs sm:mt-6 sm:py-3 sm:text-sm font-semibold transition ${sent ? 'bg-paper text-ink' : 'bg-purple text-white hover:bg-violet'}`}
        >
          {sent ? 'Sent ✓  (tap to reset)' : 'Publish to the school'}
        </button>
      </Card>
      <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4">
        <MiniPhone who="Parent" sent={sent} />
        <MiniPhone who="Teacher" sent={sent} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * 14:00 Grades
 * ----------------------------------------------------------------------------------------------*/

const SCORES = [
  { name: 'Ama Owusu', sba: 92, exam: 71 },
  { name: 'Kwame Mensah', sba: 64, exam: 88 },
  { name: 'Yaw Boateng', sba: 78, exam: 76 },
  { name: 'Akosua Asante', sba: 85, exam: 58 },
  { name: 'Efua Ansah', sba: 55, exam: 93 },
];

function letter(total: number) {
  if (total >= 90) return 'A+';
  if (total >= 80) return 'A';
  if (total >= 70) return 'B';
  if (total >= 60) return 'C';
  if (total >= 50) return 'D';
  return 'F';
}

function GradesDemo() {
  const [sbaWeight, setSbaWeight] = useState(30);
  const [released, setReleased] = useState(false);
  const rows = useMemo(() => {
    const scored = SCORES.map(row => {
      const sba = (row.sba * sbaWeight) / 100;
      const exam = (row.exam * (100 - sbaWeight)) / 100;
      return { ...row, sbaMarks: sba, examMarks: exam, total: sba + exam };
    });
    return scored.sort((a, b) => b.total - a.total).map((row, i) => ({ ...row, position: i + 1 }));
  }, [sbaWeight]);

  return (
    <Card className="max-sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.12em] text-ink-faint sm:text-xs">Basic 6 · Mathematics</p>
          <p className="mt-1 text-base font-bold sm:text-xl">Second term results</p>
        </div>
        <div className="flex rounded-full bg-paper p-1 text-[11px] font-semibold sm:text-xs">
          {[30, 50].map(weight => (
            <button
              key={weight}
              type="button"
              onClick={() => setSbaWeight(weight)}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 transition sm:px-3 sm:py-1.5 ${sbaWeight === weight ? 'bg-ink text-white' : 'text-ink-soft'}`}
            >
              SBA {weight} · Exam {100 - weight}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 overflow-x-auto sm:mt-4">
        <table className="w-full min-w-[380px] text-xs sm:min-w-[420px] sm:text-sm">
          <thead>
            <tr className="text-left text-[11px] text-ink-faint sm:text-xs">
              <th className="py-2 font-medium">Student</th>
              <th className="py-2 text-right font-medium">SBA</th>
              <th className="py-2 text-right font-medium">Exam</th>
              <th className="py-2 text-right font-medium">Total</th>
              <th className="py-2 text-center font-medium">Grade</th>
              <th className="py-2 text-right font-medium">Position</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <motion.tr key={row.name} layout transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="border-t border-ink/10">
                <td className="py-2 sm:py-2.5 font-medium">{row.name}</td>
                <td className="py-2 sm:py-2.5 text-right font-mono tabular-nums text-ink-soft">{row.sbaMarks.toFixed(1)}</td>
                <td className="py-2 sm:py-2.5 text-right font-mono tabular-nums text-ink-soft">{row.examMarks.toFixed(1)}</td>
                <td className="py-2 sm:py-2.5 text-right font-mono font-semibold tabular-nums">{row.total.toFixed(1)}</td>
                <td className="py-2 sm:py-2.5 text-center">
                  <span className="rounded-md bg-lilac px-1.5 py-0.5 text-[11px] sm:px-2 sm:text-xs font-bold text-purple">{letter(row.total)}</span>
                </td>
                <td className="py-2 sm:py-2.5 text-right font-mono tabular-nums">{ordinal(row.position)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-paper px-3 py-2.5 sm:mt-5 sm:px-4 sm:py-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={String(released)}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={`text-xs font-semibold sm:text-sm ${released ? 'text-[#0b7a3b]' : 'text-[#9a5b00]'}`}
          >
            {released ? 'Final · parents can see these now' : 'Provisional · only staff can see these'}
          </motion.span>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setReleased(value => !value)}
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-xs font-semibold transition ${released ? 'border border-ink/15' : 'bg-purple text-white hover:bg-violet'}`}
        >
          {released ? 'Undo' : 'Release results'}
        </button>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------------------------------------
 * 18:00 Home
 * ----------------------------------------------------------------------------------------------*/

function HomeDemo() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShown(true), 1400);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="relative mx-auto max-w-[19rem]">
      <Phone className="h-[34rem]">
        <div className="px-4 pb-6">
          <AnimatePresence>
            {shown ? (
              <motion.div
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="absolute inset-x-3 top-9 z-20 rounded-xl bg-white/95 p-2.5 shadow-xl ring-1 ring-ink/5"
              >
                <p className="flex items-center gap-1 text-[9px] font-semibold text-ink-soft">
                  <Image
                    src="/apps/parent-icon.png"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 rounded-full bg-white object-cover ring-[0.5px] ring-purple/35"
                  />
                  Krakye Parent · now
                </p>
                <p className="mt-1 text-[11px] font-bold leading-snug">Kwame&apos;s second-term results are out</p>
                <p className="mt-0.5 text-[10px] leading-snug text-ink-soft">Tap to see his report card.</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
          <p className="mt-24 text-sm text-ink-soft">Good evening,</p>
          <p className="text-2xl font-bold">Mrs Mensah</p>
          <div className="mt-4 rounded-2xl bg-purple p-4 text-white">
            <p className="text-xs opacity-75">Your child</p>
            <p className="text-lg font-bold">Kwame · Basic 6</p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {[
              ['Attendance', '96%', 'this term'],
              ['Average', '78.4', 'grade B'],
              ['Position', '2nd', 'in class'],
              ['Fees owed', 'GHS 0', 'all paid ✓'],
            ].map(([label, value, note]) => (
              <div key={label} className="rounded-2xl bg-paper p-3">
                <p className="text-[11px] text-ink-soft">{label}</p>
                <p className="font-mono text-xl font-bold">{value}</p>
                <p className="text-[11px] text-ink-faint">{note}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-2xl border border-ink/10 p-3">
            <p className="text-[11px] font-semibold text-purple">School news</p>
            <p className="text-sm font-semibold">PTA meeting this Saturday</p>
          </div>
        </div>
      </Phone>
      <button
        type="button"
        onClick={() => {
          setShown(false);
          setTimeout(() => setShown(true), 300);
        }}
        className="sky-ink mx-auto mt-4 block text-sm opacity-70 underline-offset-4 hover:underline"
      >
        Send it again
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * 21:00 The head's evening
 * ----------------------------------------------------------------------------------------------*/

function NightDemo() {
  const tiles = [
    ['Attendance today', '94%', 'of pupils present'],
    ['Staff checked in', '23 of 24', 'on campus, with a photo'],
    ['Fees this term', '78%', 'collected, every receipt filed'],
    ['Report cards', '12 of 12', 'classes released'],
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {tiles.map(([label, value, note], i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i, duration: 0.6 }}
          className="rounded-3xl bg-white/8 p-4 text-center ring-1 sm:p-5 ring-white/15 backdrop-blur-sm"
        >
          <p className="sky-ink text-xs opacity-65 sm:text-sm">{label}</p>
          <p className="display sky-ink mt-2 whitespace-nowrap text-[2rem] sm:mt-3 sm:text-5xl">{value}</p>
          <p className="sky-ink mt-2 text-[11px] opacity-55 sm:text-xs">{note}</p>
        </motion.div>
      ))}
      <p className="col-span-2 text-center font-mono text-[11px] tracking-[0.14em] sky-ink opacity-45">Example Figures</p>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * The day
 * ----------------------------------------------------------------------------------------------*/

export function TheDay() {
  return (
    <>
      <DayScene
        id="register"
        minute={450}
        label="Morning Register"
        title="The register,"
        accent="marked in a minute."
        body="Teachers take the register on their phones. They check themselves in too, with a photo and, if you want, proof they're on the school grounds."
        points={['Absent or late? The parent knows before break', 'Staff check-in with photo and location', 'Every register saved, no big book to copy into']}
        demo={<RegisterDemo />}
        hint="go on, tap a name ↑"
      />
      <DayScene
        minute={600}
        label="The Bursar's Desk"
        title="Fees,"
        accent="without the chasing."
        body="Bills go out per term. Record a payment once and the receipt, the balance and the parent's app all update together, including arrears from past years."
        points={['Bills, payments and receipts in one place', 'Mobile money, card, cash or bank, all recorded', 'Parents see what they owe, and get a push when you bill them']}
        demo={<FeesDemo />}
        flip
        hint="record a payment, watch the balance"
      />
      <DayScene
        minute={750}
        label="Lunch Break"
        title="One post."
        accent="Every phone."
        body="Write the news once. It goes to the parents and teachers you choose, straight to their phones, and it stays in the app for anyone who missed it."
        points={['Choose who hears it: parents, teachers or both', 'Push notification the moment you publish', 'No more forwarding in five WhatsApp groups']}
        demo={<NewsDemo />}
        hint="publish it ↑"
      />
      <DayScene
        minute={840}
        until={950}
        label="Marking Time"
        title="Report cards"
        accent="that add themselves up."
        body="Teachers enter scores. Krakye weights the SBA and the exam the way your school does, ranks every pupil and prepares the report card. Parents see nothing until you release it."
        points={["Your weights, your grade scale", 'Positions in class and in each subject', 'Provisional until you sign off and release']}
        demo={<GradesDemo />}
        flip
        hint="switch the weights. watch them re-rank."
      />
      <DayScene
        minute={1080}
        label="At Home"
        title="Parents stop asking."
        accent="They already know."
        body="Every parent has their child's attendance, grades, fees and school news in their pocket. The question at the gate, “How is my child doing?”, has an answer before it's asked."
        points={['One app for every child in the family', 'Notified when it matters, not spammed', 'Read-only for parents: your records stay yours']}
        demo={<HomeDemo />}
        hint="this is what Mrs Mensah sees"
      />
      <DayScene
        minute={1260}
        label="Lights Off"
        title="Lights off."
        accent="Nothing's lost."
        body="At the end of the day, the head can see the whole school in one glance: who came, what was paid, what's ready. No ledgers to lock away. Nothing to redo tomorrow."
        points={['A live view of attendance, fees and results', 'Every record safe, searchable, by year and term', 'Past years kept, read-only, for when you need them']}
        demo={<NightDemo />}
        flip
        hint="the whole school, at a glance"
      />
    </>
  );
}
