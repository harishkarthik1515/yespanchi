'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';

type Option = { value: string; label: string };

/* Styled single-select (the native <select> list cannot be styled). Focus stays on the button; arrows move, Enter picks, Esc closes. */
export function Dropdown({ id, value, options, onChange, placeholder = 'Select…', className = 'rounded-2xl py-3.5' }: { id: string; value: string; options: Option[]; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = () => { setActive(Math.max(0, options.findIndex((o) => o.value === value))); setOpen(true); };
  const pick = (i: number) => { onChange(options[i].value); setOpen(false); };

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) { e.preventDefault(); show(); }
      return;
    }
    if (k === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, options.length - 1)); }
    else if (k === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (k === 'Home') { e.preventDefault(); setActive(0); }
    else if (k === 'End') { e.preventDefault(); setActive(options.length - 1); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); pick(active); }
    else if (k === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (k === 'Tab') setOpen(false);
  };

  return (
    <div ref={box} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className={`relative w-full border bg-ink pl-4 pr-12 ${className} text-left transition-colors focus:outline-none focus:ring-4 focus:ring-accent/15 ${open ? 'border-accent' : 'border-line2 hover:border-line3 focus:border-accent'} ${current ? 'text-cream' : 'text-dim'}`}
      >
        <span className="block truncate">{current?.label ?? placeholder}</span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul ref={list} id={`${id}-list`} role="listbox" aria-labelledby={id} className="absolute inset-x-0 top-full z-30 mt-2 min-w-[9rem] max-h-72 overflow-auto rounded-2xl border border-line2 bg-ink p-1.5 shadow-xl">
          {options.map((o, i) => {
            const selected = o.value === value;
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(i)}
                className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-[15px] ${i === active ? 'bg-raised text-cream' : 'text-muted'} ${selected ? 'font-semibold text-cream' : ''}`}
              >
                {o.label}
                {selected && <Icon name="check" size={16} className="flex-none text-accent" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
