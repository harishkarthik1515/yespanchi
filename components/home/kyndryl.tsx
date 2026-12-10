'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/components/motion';
import { Icon } from '@/components/Icon';

/* ------------------------------------------------------------------
 * Home-page sections modelled on large enterprise sites: a sticky pill
 * sub-nav, a recognition accordion and a customer-story
 * carousel.
 * ------------------------------------------------------------------ */

/* Sticky pill nav that tracks the section in view. Sits under the header (reads --hdr-offset). */
export function PillNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    // active = the last section whose top has scrolled above 35% of the screen
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = items[0].id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) cur = i.id;
      }
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [items]);
  return (
    <nav aria-label="On this page" className="pointer-events-none sticky z-40 flex h-0 items-start justify-center transition-[top] duration-300" style={{ top: 'var(--hdr-offset, 88px)' }}>
      <ul className="pointer-events-auto mx-3 mt-6 flex max-w-[calc(100vw-24px)] gap-1 overflow-x-auto rounded-full border border-line bg-ink/95 p-1.5 shadow-lg backdrop-blur [scrollbar-width:none]">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'true' : undefined}
              className={`flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 text-sm transition-colors ${active === i.id ? 'bg-cream font-semibold text-ink' : 'text-muted hover:text-cream'}`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* "We are YesPanchi" panel: the brand film plays muted on a loop, with a still frame while it loads. */
export function BrandFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // React does not put the muted attribute in the server HTML, and iOS only auto-plays muted video, so set it here.
    v.muted = true;
    if (prefersReducedMotion()) v.pause();
    else v.play().catch(() => {});
  }, []);
  return (
    <div className="relative isolate aspect-[16/9] w-full overflow-hidden bg-[#1F4E79]">
      {/* shortcut: the export has a green band in its last rows, so 2% overflows the clipped box; re-export the video cleanly to drop this */}
      <video
        ref={ref}
        src="/media/brand-film.mp4"
        poster="/media/brand-film.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="We are YesPanchi, brand film"
        className="absolute inset-x-0 top-0 h-[102%] w-full object-cover object-top"
      />
    </div>
  );
}

/* Industry recognition: one wide panel open, the rest as numbered strips. */
export function Recognition({ items }: { items: { title: string; by: string; year: string; image?: string }[] }) {
  const [i, setI] = useState(0);
  const shades = ['#1F4E79', '#1a4369', '#143657', '#0e2a45'];
  const go = (d: number) => setI((i + d + items.length) % items.length);
  return (
    <div className="grid overflow-hidden rounded-2xl md:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)]">
      <div className="flex flex-col justify-between gap-10 bg-surface p-10 md:p-12">
        <h2 className="text-[clamp(2.25rem,3.6vw,3.5rem)] font-light leading-[1.05]">
          Industry recognition.<br /><span className="text-accent">Customer trust.</span>
        </h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous award" className="flex h-11 w-11 items-center justify-center rounded-full text-xl text-cream hover:bg-raised">‹</button>
          <button type="button" onClick={() => go(1)} aria-label="Next award" className="flex h-11 w-11 items-center justify-center rounded-full text-xl text-cream hover:bg-raised">›</button>
        </div>
      </div>
      <ul className="flex flex-col md:min-h-[380px] md:flex-row">
        {items.map((a, n) => (
          <li key={a.title} style={{ background: shades[n % shades.length] }} className={`theme-dark relative overflow-hidden transition-[flex-grow] duration-500 md:basis-0 ${n === i ? 'min-h-[340px] md:min-h-0 md:grow-[8]' : 'md:grow'}`}>
            {n === i && a.image && (
              <>
                <Image src={a.image} alt="" fill sizes="(min-width:768px) 55vw, 100vw" className="animate-[heroIn_.6s_ease-out] object-cover" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/70" />
              </>
            )}
            <button type="button" onClick={() => setI(n)} aria-expanded={n === i} aria-label={`${String(n + 1).padStart(2, '0')}: ${a.title}`} className={`relative flex h-full w-full gap-4 p-5 text-left md:flex-col md:items-start ${n === i ? 'flex-col items-start' : 'items-center'}`}>
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white">{String(n + 1).padStart(2, '0')}</span>
              {n === i ? (
                <span className="mt-2 flex flex-1 animate-[heroIn_.6s_ease-out] flex-col justify-between gap-8 px-2 md:px-12">
                  <span className="max-w-[18ch] text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-tight text-white">{a.title}</span>
                  <span className="text-lg text-white/90">{a.by} · {a.year}</span>
                </span>
              ) : (
                // collapsed strips keep their title, read bottom-to-top on desktop
                <span className="text-base font-medium leading-snug text-white/90 md:mt-auto md:rotate-180 md:self-center md:whitespace-nowrap md:[writing-mode:vertical-rl]">{a.title}</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Customer stories: full-width image slides with progress bars. Label and headline only; stories do not link anywhere. */
type Story = { sector: string; title: string; image: string };
const STORY_MS = 8000;
export function Stories({ items }: { items: Story[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (prefersReducedMotion()) setPaused(true); }, []);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), STORY_MS);
    return () => clearTimeout(t);
  }, [i, paused, items.length]);
  const s = items[i];
  return (
    <div className="flex flex-col gap-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(prefersReducedMotion())}>
      <div className="theme-dark relative isolate flex min-h-[560px] items-center overflow-hidden md:min-h-[680px]">
        {items.map((x, n) => (
          <Image key={x.title} src={x.image} alt="" fill sizes="100vw" className={`-z-10 object-cover transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1424]/90 via-[#0b1424]/55 to-transparent" />
        <div className="mx-auto w-full max-w-wide px-6">
          <div key={i} className="flex max-w-xl animate-[heroIn_.6s_ease-out] flex-col gap-6">
            <p className="flex w-fit flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">{s.sector}<span aria-hidden="true" className="h-[3px] w-full bg-[#7DB8E8]" /></p>
            <h3 className="text-[clamp(1.9rem,3vw,2.75rem)] font-light leading-tight text-white">{s.title}</h3>
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-wide items-center gap-3 px-6" role="group" aria-label="Choose a story">
        {items.map((x, n) => (
          <button key={x.title} type="button" onClick={() => setI(n)} aria-label={`Story ${n + 1}: ${x.title}`} aria-current={n === i} className="group flex h-8 w-24 items-center">
            <span className="relative h-[3px] w-full overflow-hidden bg-line2">
              <span
                key={`${i}-${paused}`}
                className={`absolute inset-y-0 left-0 bg-accent ${n < i ? 'w-full' : n === i ? (paused ? 'w-full' : 'w-0 animate-[grow_8s_linear_forwards]') : 'w-0'}`}
              />
            </span>
          </button>
        ))}
        <span className="ml-auto font-mono text-sm text-muted" aria-live="polite">
          {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        {[
          { d: -1, label: 'Previous story', icon: 'rotate-180' },
          { d: 1, label: 'Next story', icon: '' }
        ].map((b) => (
          <button
            key={b.d}
            type="button"
            onClick={() => setI((i + b.d + items.length) % items.length)}
            aria-label={b.label}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line2 text-cream transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast"
          >
            <Icon name="arrow" size={18} className={b.icon} />
          </button>
        ))}
      </div>
    </div>
  );
}
