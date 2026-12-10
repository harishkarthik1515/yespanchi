'use client';

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from './motion';
import { Icon } from './Icon';

/**
 * Scroll-snap carousel: native swipe on touch, arrows, optional dots, auto-advance that pauses on hover/focus.
 * Slides per view come from itemClass (e.g. "basis-full md:basis-1/2"); one "page" is one container width.
 */
export function Carousel({
  children, label, interval = 5000, itemClass, gapClass = 'gap-6', dots = true, small = false, className = ''
}: {
  children: ReactNode; label: string; interval?: number; itemClass: string; gapClass?: string; dots?: boolean; small?: boolean; className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);
  const items = Children.toArray(children);

  const step = () => {
    const el = ref.current!;
    return el.clientWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
  };
  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const s = step();
    setPages(Math.max(1, Math.round((el.scrollWidth - el.clientWidth) / s) + 1));
    setPage(Math.round(el.scrollLeft / s));
  }, []);
  const go = (p: number) => {
    const el = ref.current!;
    el.scrollTo({ left: ((p + pages) % pages) * step(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, items.length]);

  useEffect(() => {
    if (paused || pages < 2 || prefersReducedMotion()) return;
    const t = setTimeout(() => go(page + 1), interval);
    return () => clearTimeout(t);
  });

  const arrow = small
    ? 'flex h-7 w-7 flex-none items-center justify-center rounded-full text-base text-muted hover:text-cream'
    : 'flex h-12 w-12 flex-none items-center justify-center rounded-full border border-line2 text-cream transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast';
  const multi = pages > 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={`flex flex-col gap-5 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center gap-2">
        {multi && small && <button type="button" onClick={() => go(page - 1)} aria-label="Previous" className={arrow}>‹</button>}
        <ul ref={ref} onScroll={measure} className={`flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${gapClass}`}>
          {items.map((c, n) => <li key={n} className={`flex-none snap-start ${itemClass}`}>{c}</li>)}
        </ul>
        {multi && small && <button type="button" onClick={() => go(page + 1)} aria-label="Next" className={arrow}>›</button>}
      </div>
      {multi && !small && (
        <div className="flex items-center gap-3">
          {dots && (
            <div className="flex flex-1 flex-wrap gap-1">
              {Array.from({ length: pages }, (_, n) => (
                <button key={n} type="button" onClick={() => go(n)} aria-label={`Go to slide ${n + 1} of ${pages}`} aria-current={n === page} className="flex h-8 w-8 items-center justify-center">
                  <span className={`h-2.5 w-2.5 rounded-full transition-colors ${n === page ? 'bg-accent' : 'bg-line3 hover:bg-muted'}`} />
                </button>
              ))}
            </div>
          )}
          <button type="button" onClick={() => go(page - 1)} aria-label="Previous" className={arrow}><Icon name="arrow" size={18} className="rotate-180" /></button>
          <button type="button" onClick={() => go(page + 1)} aria-label="Next" className={arrow}><Icon name="arrow" size={18} /></button>
        </div>
      )}
    </div>
  );
}
