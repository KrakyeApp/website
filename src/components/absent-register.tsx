'use client';

import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';

/** Today's register for the site: the real pages are present, the address that was asked for is not. */
export function AbsentRegister() {
  const pathname = usePathname() || '/this-page';
  const rows: [string, string, boolean][] = [
    ['/', 'Home', true],
    ['/#pricing', 'Pricing', true],
    ['/#faq', 'Questions', true],
    [pathname, 'The page you asked for', false],
  ];
  return (
    <div className="sketch rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(22,18,31,0.45)]">
      <p className="font-mono text-xs tracking-[0.12em] text-ink-faint">Today&apos;s Register</p>
      <p className="mt-1 text-xl font-bold">krakye · pages</p>
      <ul className="mt-4 divide-y divide-ink/10">
        {rows.map(([path, name, present], i) => (
          <motion.li
            key={path + name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.18 }}
            className="flex items-center gap-3 py-3"
          >
            <span className="w-6 font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{name}</span>
              <span className="block truncate font-mono text-xs text-ink-faint">{path}</span>
            </span>
            {present ? (
              <span className="rounded-full bg-[#dff3e6] px-3 py-1 text-xs font-semibold text-[#0b7a3b]">Present</span>
            ) : (
              <motion.span
                initial={{ scale: 1.8, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: -6 }}
                transition={{ delay: 1.05, type: 'spring', stiffness: 260, damping: 14 }}
                className="rounded-md border-2 border-red px-3 py-1 text-xs font-bold text-red"
              >
                Absent
              </motion.span>
            )}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
