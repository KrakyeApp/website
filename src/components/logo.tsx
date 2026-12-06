import { Cap } from '@/components/art';

/**
 * The Krakye wordmark. On hover the cap is tossed (CSS, in globals.css). Its colour follows the
 * sky (--sky-brand, set by the day engine): purple by day, white at night.
 */
export function Logo() {
  return (
    <span className="logo inline-flex items-center gap-2 sm:gap-2.5" style={{ color: 'var(--sky-brand, var(--purple))' }}>
      <span className="text-[1.35rem] font-medium tracking-tight sm:text-[1.7rem]">Krakye</span>
      <span className="h-5 w-[2px] rounded bg-current sm:h-6" />
      <Cap className="logo-cap h-[22px] w-7 overflow-visible sm:h-7 sm:w-9" board="currentColor" />
    </span>
  );
}
