import type { Announcement } from '@/lib/cms-schema';
import { Carousel } from './Carousel';

/** Top announcement strip; messages are managed in the admin console (Announcement bar) and rotate every 5 seconds. */
export default function AnnouncementBar({ items }: { items: Announcement[] }) {
  if (!items.length) return null;
  return (
    <div className="theme-dark relative bg-ink px-2 py-1.5 text-sm text-muted sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(90deg, transparent, rgb(var(--c-accent) / .1), transparent)' }}
      />
      <Carousel label="Announcements" small gapClass="gap-0" itemClass="basis-full" className="relative mx-auto max-w-wide">
        {items.map((a) => <Slide key={a.id ?? a.message} a={a} />)}
      </Carousel>
    </div>
  );
}

function Slide({ a }: { a: Announcement }) {
  // stored links may carry a dev-machine origin; keep only the path so they never point at localhost
  const link = (a.link ?? '').trim().replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, '') || (a.link ? '/' : '');
  return (
    <p className="flex h-full flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2 py-0.5 text-center">
      {a.badge && (
        <span className="flex items-center gap-2 rounded-full border border-accent/40 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          {a.badge}
        </span>
      )}{' '}
      <span>{a.message}</span>{' '}
      {link && a.linkText && (
        <a href={link} target={a.newTab ? '_blank' : undefined} rel={a.newTab ? 'noopener noreferrer' : undefined} className="group relative whitespace-nowrap font-medium text-cream">
          <span className="relative">
            {a.linkText}
            <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
          </span>
          <span aria-hidden="true"> →</span>
        </a>
      )}
    </p>
  );
}
