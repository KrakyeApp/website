import type { ReactNode } from 'react';

/**
 * One moment of the school day. `minute` is minutes after midnight on Monday (past 1440 is
 * Tuesday); the sky and the clock follow it as the scene scrolls by.
 */
export function Scene({
  minute,
  until,
  label,
  id,
  className = '',
  children,
}: {
  minute: number;
  /**
   * The time when the scene's end reaches the middle of the screen. Use it to hold the sky while
   * the scene is still in view, so the change of light happens in the gap after it, not behind
   * its text.
   */
  until?: number;
  label: string;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-minute={minute} data-label={label} className={`relative z-10 ${className}`}>
      {children}
      {until !== undefined ? <div aria-hidden data-minute={until} className="absolute inset-x-0 bottom-0 h-0" /> : null}
    </section>
  );
}

