import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insightTypes, journey, typeOf, type InsightType } from '@/lib/mock/insights';
import { getInsights } from '@/lib/cms';
import { Button, Container, CtaBand, PageHero } from '@/components/ui';
import {
  ArchitectureExplorer, InsightCard, Library, TopicDiscovery
} from '@/components/insights/experiences';

type Props = { params: { type: string } };

export function generateStaticParams() {
  return insightTypes.map((t) => ({ type: t.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const t = insightTypes.find((x) => x.slug === params.type);
  if (!t) return {};
  return { title: `${t.title} | Insights`, description: t.desc, alternates: { canonical: `/insights/${t.slug}` } };
}

const eyebrow = 'text-[13px] font-semibold uppercase tracking-[0.2em] text-accent';

function Experience({ id, t, children, light }: { id: string; t: InsightType; children: React.ReactNode; light?: boolean }) {
  const e = t.experiences.find((x) => x.id === id)!;
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-24 border-b border-line py-16 ${light ? 'theme-light' : ''}`}>
      <Container className="flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className={eyebrow}>{t.title}</p>
          <h2 id={`${id}-h`} className="text-d2 font-light">{e.title}</h2>
          <p className="text-lead text-muted">{e.desc}</p>
        </div>
        {children}
      </Container>
    </section>
  );
}

export default async function InsightTypePage({ params }: Props) {
  const t = insightTypes.find((x) => x.slug === params.type);
  if (!t) notFound();
  const all = await getInsights();
  const items = all.filter((i) => i.type === t.slug);

  return (
    <>
      <PageHero image={t.image} crumbs={[{ name: 'Insights', href: '/insights' }, { name: t.title, href: `/insights/${t.slug}` }]} eyebrow="YesPanchi Insights" title={t.title} lead={t.desc}>
        {t.experiences.length > 1 && <ul className="mt-2 flex flex-wrap gap-2">
          {t.experiences.map((e) => (
            <li key={e.id}>
              <a href={`#${e.id}`} className="inline-flex min-h-[44px] items-center border border-white/60 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black">{e.title}</a>
            </li>
          ))}
        </ul>}
      </PageHero>

      {t.slug === 'white-papers' && (
        <>
          <Experience id="all-white-papers" t={t}><Library type="white-papers" items={all} /></Experience>
        </>
      )}

      {t.slug === 'blogs' && <Experience id="all-blogs" t={t}><TopicDiscovery items={all} /></Experience>}

      {t.slug === 'case-studies' && (
        <>
          <Experience id="solution-journey" t={t}>
            <p className="text-2xl font-medium">{journey.title}</p>
            <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
              {journey.steps.map((s, n) => (
                <li key={s.phase} className="flex flex-col gap-3 bg-ink p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent font-mono text-sm text-accent">0{n + 1}</span>
                  <span className="text-lg font-semibold">{s.phase}</span>
                  <span className="text-[15px] text-muted">{s.text}</span>
                </li>
              ))}
            </ol>
            <dl className="grid gap-6 sm:grid-cols-3">
              {journey.results.map((m) => (
                <div key={m.l} className="border-t-2 border-accent pt-4">
                  <dd className="text-5xl font-light text-accent">{m.v}</dd>
                  <dt className="mt-1 text-muted">{m.l}</dt>
                </div>
              ))}
            </dl>
          </Experience>
          <Experience id="architecture-explorer" t={t} light><ArchitectureExplorer /></Experience>
        </>
      )}

      {/* blogs and white papers already list every item above */}
      {t.slug !== "blogs" && t.slug !== "white-papers" && (
      <section aria-labelledby="more-h" className="py-16">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="more-h" className="text-d2 font-light">All {t.title.toLowerCase()}</h2>
            <div className="flex flex-wrap gap-3">
              {insightTypes.filter((x) => x.slug !== t.slug).map((x) => (
                <Link key={x.slug} href={`/insights/${x.slug}`} className="text-sm font-semibold text-accent hover:underline">{typeOf(x.slug).title} →</Link>
              ))}
            </div>
          </div>
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {items.map((i) => <li key={i.slug}><InsightCard item={i} /></li>)}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button href={`/contact?topic=other&item=${encodeURIComponent(t.title)}`}>Request a copy</Button>
            <Button href="/insights" variant="outline">All insights</Button>
          </div>
        </Container>
      </section>
      )}

      <CtaBand />
    </>
  );
}
