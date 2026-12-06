'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { formatDate } from '@/components/ui';
import { Dropdown } from '@/components/Dropdown';
import {
  architecture, architectureLinks, story, topics, typeOf,
  type InsightItem, type InsightType, type Topic
} from '@/lib/mock/insights';

/* React 18 only emits `inert` when given a string, but its types want a boolean. */
const INERT = { inert: '' } as object;
const chip = (on: boolean) =>
  `min-h-[40px] whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${on ? 'border-accent bg-accent text-accent-contrast' : 'border-line2 text-muted hover:border-accent hover:text-accent'}`;

/* ---------------- Card ---------------- */
export function InsightCard({ item, size = 'md' }: { item: InsightItem; size?: 'md' | 'lg' }) {
  const t = typeOf(item.type);
  return (
    <article className="group flex h-full flex-col gap-4">
      <Link href={`/insights/${item.type}/${item.slug}`} className={`relative block overflow-hidden rounded-lg bg-raised ${size === 'lg' ? 'aspect-[16/9]' : 'aspect-[3/2]'}`}>
        <Image src={item.image} alt="" fill sizes={size === 'lg' ? '(min-width:1024px) 60vw, 100vw' : '(min-width:1024px) 30vw, 100vw'} className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col gap-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{t.title} · {item.topic}</p>
        <h3 className={`${size === 'lg' ? 'text-[clamp(1.6rem,2.4vw,2.2rem)]' : 'text-xl'} font-medium leading-snug`}>
          <Link href={`/insights/${item.type}/${item.slug}`} className="text-cream hover:text-accent">{item.title}</Link>
        </h3>
        <p className="text-[15px] text-muted">{item.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2 text-xs uppercase tracking-[0.1em] text-dim">
          <span><time dateTime={item.date}>{formatDate(item.date)}</time> · {item.read} min read</span>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Explore by topic + Research Library ---------------- */
export function Library({ type, items }: { type?: InsightType['slug']; items: InsightItem[] }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState<Topic | ''>('');
  const [year, setYear] = useState('');
  const pool = type ? items.filter((i) => i.type === type) : items;
  const years = Array.from(new Set(pool.map((i) => i.date.slice(0, 4))));
  const terms = q.toLowerCase().trim();
  const list = pool.filter((i) =>
    (!topic || i.topic === topic) && (!year || i.date.startsWith(year)) &&
    (!terms || `${i.title} ${i.excerpt} ${i.topic} ${typeOf(i.type).title}`.toLowerCase().includes(terms))
  );
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-0 flex-1 basis-80 items-center gap-3 rounded-full border border-line2 bg-ink px-5 focus-within:border-accent">
          <Icon name="search" size={20} className="flex-none text-dim" />
          <span className="sr-only">Search the library</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={type ? `Search ${typeOf(type).title.toLowerCase()}…` : "Search papers, issues, posts and case studies…"} className="min-h-[50px] w-full bg-transparent text-cream placeholder:text-dim focus:outline-none" />
        </label>
        {years.length > 1 && (
          <div className="flex items-center gap-2 text-sm text-muted">
            <label htmlFor="lib-year">Year</label>
            <div className="w-32"><Dropdown id="lib-year" value={year} onChange={setYear} className="min-h-[50px] rounded-full" options={[{ value: '', label: 'All' }, ...years.map((y) => ({ value: y, label: y }))]} /></div>
          </div>
        )}
      </div>
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={!topic} onClick={() => setTopic('')} className={chip(!topic)}>All topics</button>
        {topics.map((t) => {
          const n = pool.filter((i) => i.topic === t).length;
          return n ? <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={chip(topic === t)}>{t} <span className="opacity-70">({n})</span></button> : null;
        })}
      </div>
      <p className="text-sm text-dim" aria-live="polite">{list.length} result{list.length === 1 ? '' : 's'}</p>
      {list.length ? (
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {list.map((i) => <li key={i.slug}><InsightCard item={i} /></li>)}
        </ul>
      ) : (
        <p className="rounded-xl border border-line p-6 text-muted">Nothing matches yet. Try another word, topic or year.</p>
      )}
    </div>
  );
}


/* ---------------- Storytelling (newsletter) ---------------- */
export function Storytelling() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(refs.current.indexOf(e.target as HTMLLIElement))), { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/3] overflow-hidden rounded-xl">
          {story.chapters.map((c, n) => (
            <Image key={c.title} src={c.image} alt="" fill sizes="50vw" className={`object-cover transition-opacity duration-700 ${n === active ? 'opacity-100' : 'opacity-0'}`} />
          ))}
          <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">Chapter {active + 1} / {story.chapters.length}</span>
        </div>
      </div>
      <ol className="flex flex-col">
        {story.chapters.map((c, n) => (
          <li key={c.title} ref={(el) => { refs.current[n] = el; }} className={`flex min-h-[46vh] flex-col justify-center gap-3 border-l-2 pl-8 transition-colors ${n === active ? 'border-accent' : 'border-line'}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{c.title}</p>
            <p className={`text-2xl leading-snug transition-colors ${n === active ? 'text-cream' : 'text-dim'}`}>{c.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- Topic Discovery (blogs) ---------------- */
/* All blogs in one grid, filterable by topic (defaults to every post). */
export function TopicDiscovery({ items }: { items: InsightItem[] }) {
  const posts = items.filter((i) => i.type === 'blogs');
  const used = topics.filter((t) => posts.some((p) => p.topic === t));
  const [t, setT] = useState<Topic | 'All'>('All');
  const shown = t === 'All' ? posts : posts.filter((p) => p.topic === t);
  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="Filter blogs by topic" className="flex flex-wrap gap-2">
        {(['All', ...used] as const).map((x) => (
          <button key={x} type="button" aria-pressed={t === x} onClick={() => setT(x)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${t === x ? 'border-accent bg-accent text-accent-contrast' : 'border-line2 text-cream hover:border-accent hover:text-accent'}`}>
            {x === 'All' ? 'All topics' : x}
            <span className={`rounded-full px-2 py-0.5 text-xs ${t === x ? 'bg-white/20' : 'bg-raised text-muted'}`}>
              {x === 'All' ? posts.length : posts.filter((p) => p.topic === x).length}
            </span>
          </button>
        ))}
      </div>
      <ul aria-live="polite" className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <li key={p.slug}><InsightCard item={p} /></li>)}
      </ul>
    </div>
  );
}

/* ---------------- Architecture Explorer (case studies) ---------------- */
export function ArchitectureExplorer() {
  const [sel, setSel] = useState(architecture[1].id);
  const cur = architecture.find((a) => a.id === sel)!;
  const at = (id: string) => architecture.find((a) => a.id === id)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div className="relative aspect-[16/9] rounded-xl border border-line bg-surface" style={{ backgroundImage: 'radial-gradient(rgb(var(--c-line2)) 1px, transparent 1px)', backgroundSize: '22px 22px' }}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {architectureLinks.map(([a, b]) => (
            <line key={a + b} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} stroke={sel === a || sel === b ? 'rgb(var(--c-accent))' : 'rgb(var(--c-line3))'} strokeWidth={sel === a || sel === b ? 0.6 : 0.3} strokeDasharray="1.2 0.8" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {architecture.map((a) => (
          <button key={a.id} type="button" onClick={() => setSel(a.id)} aria-pressed={sel === a.id}
            style={{ left: `${a.x}%`, top: `${a.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold shadow-md transition-colors sm:text-sm ${sel === a.id ? 'border-accent bg-accent text-accent-contrast' : 'border-line2 bg-ink text-cream hover:border-accent'}`}>
            {a.label}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-xl border border-line p-6" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Component</p>
        <p className="text-2xl font-medium">{cur.label}</p>
        <p className="text-muted">{cur.text}</p>
        <p className="mt-auto pt-4 text-sm text-dim">From: State department moves citizen portal to hybrid PQ-TLS (sample).</p>
      </div>
    </div>
  );
}
