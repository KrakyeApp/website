'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

/**
 * A dropdown in the site's own style, instead of the browser's. It behaves like a select: click or
 * Enter/Space to open, arrow keys, Home/End and typing a letter to move, Enter to choose, Escape or
 * clicking elsewhere to close. A hidden input carries the value, so forms read it like any field.
 */
export function Select({
  name,
  options,
  placeholder = 'Choose one',
  labelledBy,
  className = '',
}: {
  name: string;
  /** The id of the visible label, so screen readers announce it with the dropdown. */
  labelledBy?: string;
  options: readonly string[];
  placeholder?: string;
  className?: string;
}) {
  const id = useId();
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const choose = (option: string) => {
    setValue(option);
    setOpen(false);
    button.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    const moves: Record<string, () => number> = {
      ArrowDown: () => Math.min(last, active + 1),
      ArrowUp: () => Math.max(0, active - 1),
      Home: () => 0,
      End: () => last,
    };
    if (moves[event.key]) {
      event.preventDefault();
      setActive(moves[event.key]());
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(options[active]);
    } else if (event.key === 'Escape' || event.key === 'Tab') {
      setOpen(false);
    } else if (event.key.length === 1) {
      const next = options.findIndex(option => option.toLowerCase().startsWith(event.key.toLowerCase()));
      if (next !== -1) setActive(next);
    }
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-labelledby={labelledBy ? `${labelledBy} ${id}-value` : undefined}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`mt-2 flex w-full items-center justify-between gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-left text-base outline-none transition ${
          open ? 'border-purple' : 'border-ink/10 focus-visible:border-purple'
        }`}
      >
        <span id={`${id}-value`} className={value ? 'text-ink' : 'text-ink-faint'}>
          {value || placeholder}
        </span>
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className={`h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <path d="m3.5 6 4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            aria-labelledby={labelledBy}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-full z-30 mt-2 origin-top overflow-hidden rounded-2xl border-2 border-ink/10 bg-white p-1.5 shadow-[0_20px_40px_-20px_rgba(22,18,31,0.35)]"
          >
            {options.map((option, i) => {
              const selected = option === value;
              return (
                <li
                  key={option}
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={selected}
                  onPointerEnter={() => setActive(i)}
                  // Keep focus on the button so the keyboard keeps working.
                  onPointerDown={event => event.preventDefault()}
                  onClick={() => choose(option)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-base transition-colors ${
                    i === active ? 'bg-lilac text-purple' : 'text-ink'
                  } ${selected ? 'font-semibold' : ''}`}
                >
                  {option}
                  {selected ? (
                    <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4 shrink-0 text-purple">
                      <path d="m3 8.5 3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
