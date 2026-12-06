'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from './motion';

/* ------------------------------------------------------------------
 * Hero: full-bleed video carousel (3 slides) under the floating header,
 * then a strip of three timely highlights.
 * ------------------------------------------------------------------ */
const SLIDES = [
  {
    media: 'hero-quantum',
    eyebrow: 'POST-QUANTUM SECURITY, AI GOVERNANCE AND DIGITAL TRUST',
    title: 'Quantum-Safe Enterprise\nStarts TODAY!!',
    text: 'YesPanchi helps banks, governments and enterprises find security gaps, stay audit-ready, and move to quantum-safe infrastructure before the threat arrives.',
    cta: 'Talk to an expert',
    href: '/contact?topic=expert',
    cta2: 'Explore QSecura PQ-SSL',
    href2: '/products/qsecura-pq-ssl'
  },
  {
    media: 'hero-ai',
    eyebrow: 'ENTERPRISE AI GOVERNANCE',
    title: 'Enterprise AI\nGoverned and Trusted !!',
    text: 'YP-RAKSHA brings AI agents, models and decisions under one trusted, auditable layer, aligned with DPDP and responsible AI expectations.',
    cta: 'See YP-RAKSHA',
    href: '/products/yp-raksha',
    cta2: 'Learn more',
    href2: '/products/yp-raksha'
  }
];

const DURATION = 9000;

export function Hero({ blog }: { blog?: { title: string; href: string } }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused]);

  const s = SLIDES[i];
  const highlights = [
    { label: 'Blog', title: blog?.title ?? 'Read our latest blog', cta: 'Read now', href: blog?.href ?? '/insights/blogs' },
    { label: 'Launch', title: 'QSecura PQ-SSL brings quantum-safe security to websites and mobile platforms. Built on NIST post-quantum cryptography. Ready for deployment today.', cta: 'Learn more', href: '/products/qsecura-pq-ssl' },
    { label: 'White paper', title: 'Planning a post-quantum migration for payment infrastructure. A step-by-step approach for banks, UPI providers and payment gateways.', cta: 'Read the white paper', href: '/insights/white-papers/pqc-payment-infrastructure' }
  ];

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="Highlights"
        className="theme-dark relative isolate -mt-[76px] flex h-[max(620px,min(100svh,1000px))] items-end overflow-hidden bg-black"
      >
        {SLIDES.map((sl, n) => (
          <div key={sl.media} aria-hidden={n !== i} className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${n === i ? 'opacity-100' : 'opacity-0'}`}>
            <Image src={`/media/${sl.media}.jpg`} alt="" fill priority={n === 0} sizes="100vw" className="object-cover" />
            {/* only the visible slide streams its video */}
            {n === i && (
              <video
                key={sl.media}
                className="absolute inset-0 h-full w-full object-cover"
                src={`/media/${sl.media}.mp4`}
                poster={`/media/${sl.media}.jpg`}
                autoPlay={!paused}
                muted
                loop
                playsInline
                preload="auto"
              />
            )}
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="mx-auto w-full max-w-wide px-6 pb-28">
          <div key={i} aria-live={paused ? 'polite' : 'off'} className="flex max-w-[920px] animate-[heroIn_.9s_ease-out] flex-col gap-6">
            {s.eyebrow && <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">{s.eyebrow}</p>}
            <h1 className="whitespace-pre-line text-[clamp(1.75rem,5vw,4.25rem)] font-light leading-[1.05] tracking-[-0.02em] text-white">{s.title}</h1>
            <p className="max-w-[52ch] text-lg leading-relaxed text-white/85">{s.text}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={s.href}
                className="inline-flex min-h-[52px] items-center border border-white px-6 font-semibold text-white transition-colors hover:bg-white hover:text-black"
              >
                {s.cta}
              </Link>
              {s.cta2 && (
                <Link
                  href={s.href2!}
                  target={s.href2!.startsWith('http') ? '_blank' : undefined}
                  rel={s.href2!.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[52px] items-center border border-white/50 px-6 font-semibold text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  {s.cta2}
                </Link>
              )}
            </div>
            {i === 0 && (
              <p className="text-[13px] text-white/60 tracking-wide">Harvest now, decrypt later is already happening.</p>
            )}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-3">
          {SLIDES.map((sl, n) => (
            <button
              key={sl.media}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Slide ${n + 1} of ${SLIDES.length}: ${sl.title.replace(/\s+/g, ' ')}`}
              aria-current={n === i}
              className="flex h-8 w-8 items-center justify-center"
            >
              <span className={`h-3.5 w-3.5 rounded-full border border-white/80 transition-colors ${n === i ? 'bg-white' : 'bg-white/20 hover:bg-white/60'}`} />
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setPaused((p) => !p);
              document.querySelectorAll<HTMLVideoElement>('section[aria-roledescription] video').forEach((v) => (paused ? v.play() : v.pause()));
            }}
            aria-label={paused ? 'Play carousel' : 'Pause carousel'}
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 text-[10px] text-white hover:bg-white/20"
          >
            {paused ? '▶' : '❚❚'}
          </button>
        </div>
      </section>

      <section aria-label="Latest from YesPanchi" className="border-b border-line bg-ink">
        <ul className="mx-auto grid w-full max-w-wide gap-10 px-6 py-12 md:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.label} className="flex flex-col gap-4">
              <p className="flex w-fit flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cream">
                {h.label}
                <span aria-hidden="true" className="h-[3px] w-full bg-accent" />
              </p>
              <h2 className="text-[1.6rem] font-light leading-snug text-cream"><Link href={h.href} className="hover:text-accent">{h.title}</Link></h2>
              <Link
                href={h.href}
                target={h.href.startsWith('http') ? '_blank' : undefined}
                rel={h.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="mt-auto inline-flex min-h-[44px] items-center self-start border border-cream/70 px-5 text-sm font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
              >
                {h.cta} →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
