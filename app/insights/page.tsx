import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { insightTypes, typeOf } from '@/lib/mock/insights';
import { getInsights } from '@/lib/cms';
import { Container, PageHero, formatDate } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { Newsletter } from '@/components/interactive';
import { PillNav } from '@/components/home/kyndryl';
import { InsightCard } from '@/components/insights/experiences';

export const metadata: Metadata = {
  title: { absolute: 'Insights and White Papers | YesPanchi' },
  description: 'White papers and blogs on post-quantum security, AI governance, payments security and compliance from the YesPanchi team.',
  alternates: { canonical: '/insights' }
};

const SECTIONS = [
  { id: 'month', label: 'Insight of the Month' },
  { id: 'featured', label: 'Featured research' },
  { id: 'collections', label: 'Collections' },
  { id: 'newsletter', label: 'Newsletter' }
];

const eyebrow = 'text-[13px] font-semibold uppercase tracking-[0.2em] text-accent';
const band = 'scroll-mt-24 border-b border-line py-16';

export default async function InsightsPage() {
  const insightItems = await getInsights();
  const featured = insightItems.find((i) => i.type === 'white-papers') ?? insightItems[0];
  const secondary = insightItems.filter((i) => i !== featured && i.type !== 'newsletters').slice(0, 2);
  const latest = insightItems.slice(0, 6);
  const month = insightItems.find((i) => i.slug === 'pqc-payment-infrastructure') ?? featured;
  return (
    <>
      <PageHero
        image="/media/I1-insights.jpg"
        crumbs={[{ name: 'Insights', href: '/insights' }]}
        eyebrow="Insights from the YesPanchi team"
        title="Insights from the YesPanchi team"
        lead="White papers and blogs on post-quantum security, AI governance, payments security and compliance."
      >
        <ul className="mt-2 flex flex-wrap gap-2">
          {insightTypes.filter((t) => t.slug !== 'case-studies').map((t) => (
            <li key={t.slug}>
              <Link href={`/insights/${t.slug}`} className="inline-flex min-h-[44px] items-center gap-2 border border-white/60 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black">
                <Icon name={t.icon} size={16} /> {t.slug === 'newsletters' ? 'Newsletter' : t.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <PillNav items={SECTIONS} />

      {/* Insight of the Month */}
      <section id="month" aria-labelledby="month-h" className="theme-dark relative isolate scroll-mt-24 overflow-hidden bg-black">
        <Image src={month.image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <Container className="flex min-h-[520px] flex-col justify-center gap-6 py-16">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#7DB8E8]">Insight of the Month · {new Date(month.date + 'T00:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
          <h2 id="month-h" className="max-w-[22ch] text-d2 font-light text-white">{month.title}</h2>
          <p className="max-w-[56ch] text-lead text-white/80">{month.excerpt}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/insights/white-papers" className="inline-flex min-h-[52px] items-center border border-white px-6 font-semibold text-white transition-colors hover:bg-white hover:text-black">Read the white paper →</Link>
          </div>
        </Container>
      </section>

      {/* Featured research + latest publications (editorial lead grid with a right rail) */}
      <section id="featured" aria-labelledby="featured-h" className={band}>
        <Container className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-10">
            <h2 id="featured-h" className={eyebrow}>Featured research</h2>
            <InsightCard item={featured} size="lg" />
            <ul className="grid gap-10 border-t border-line pt-10 md:grid-cols-2">
              {secondary.map((i) => <li key={i.slug}><InsightCard item={i} /></li>)}
            </ul>
          </div>
          <aside aria-labelledby="latest-h" className="flex flex-col gap-6 lg:border-l lg:border-line lg:pl-10">
            <h2 id="latest-h" className={eyebrow}>Latest publications</h2>
            <ol className="flex flex-col divide-y divide-line">
              {latest.map((i, n) => (
                <li key={i.slug} className="flex gap-4 py-4">
                  <span className="font-mono text-2xl font-light text-line3">{String(n + 1).padStart(2, '0')}</span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-dim">{typeOf(i.type).title}</span>
                    <Link href={`/insights/${i.type}/${i.slug}`} className="font-medium leading-snug text-cream hover:text-accent">{i.title}</Link>
                    <span className="text-xs text-dim">{formatDate(i.date)} · {i.read} min</span>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </Container>
      </section>

      {/* The four collections */}
      <section id="collections" aria-labelledby="collections-h" className={`${band} theme-light`}>
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Collections</p>
            <h2 id="collections-h" className="text-d2 font-light">Four ways to go deeper</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {insightTypes.map((t) => (
              <li key={t.slug}>
                <Link href={`/insights/${t.slug}`} className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-ink p-6 transition-colors hover:border-accent">
                  <Icon name={t.icon} size={24} className="text-accent" />
                  <span className="text-lg font-medium text-cream group-hover:text-accent">{t.title}</span>
                  <span className="text-[15px] text-muted">{t.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Newsletter */}
      <section id="newsletter" aria-label="Newsletter" className={`${band} theme-light`}>
        <Container>
          <div className="grid items-center gap-8 rounded-xl border border-line bg-surface p-7 lg:grid-cols-2 lg:p-10">
            <div className="flex flex-col gap-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent"><Icon name="mail" size={16} /> Subscribe to Newsletter</p>
            <h3 className="text-2xl font-medium">Security Briefings, monthly</h3>
            <p className="text-muted">Threat round-up, regulatory updates, product news and upcoming events.</p></div>
            <Newsletter />
          </div>
        </Container>
      </section>

    </>
  );
}
