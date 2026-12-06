import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getInsights } from '@/lib/cms';
import { insightTypes, typeOf } from '@/lib/mock/insights';
import { Button, Container, PageHero, btnClass, formatDate } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { Markdown } from '@/components/Markdown';
import { InsightCard } from '@/components/insights/experiences';

type Props = { params: { type: string; slug: string } };

// New articles added in the console render on first visit.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getInsights()).map((i) => ({ type: i.type, slug: i.slug }));
}

async function find(params: Props['params']) {
  if (!insightTypes.some((t) => t.slug === params.type)) return undefined;
  return (await getInsights()).find((i) => i.type === params.type && i.slug === params.slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = await find(params);
  if (!i) return {};
  return {
    title: { absolute: `${i.title} | YesPanchi` },
    description: i.excerpt,
    alternates: { canonical: `/insights/${i.type}/${i.slug}` },
    openGraph: { title: i.title, description: i.excerpt, images: [i.image], type: 'article' }
  };
}

export default async function ArticlePage({ params }: Props) {
  const item = await find(params);
  if (!item) notFound();
  const t = typeOf(item.type);
  const related = (await getInsights()).filter((i) => i.type === item.type && i.slug !== item.slug).slice(0, 3);
  const paper = item.type === 'white-papers';

  return (
    <>
      <PageHero
        image={item.image}
        crumbs={[{ name: 'Insights', href: '/insights' }, { name: t.title, href: `/insights/${t.slug}` }, { name: item.title, href: `/insights/${t.slug}/${item.slug}` }]}
        eyebrow={`${t.title} · ${item.topic}`}
        title={item.title}
        lead={item.excerpt}
      >
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80">
          <span>{item.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{item.read} min read</span>
        </p>
      </PageHero>

      {paper ? (
        <article className="py-16">
          <Container className="grid items-start gap-12 lg:grid-cols-[1fr_340px]">
            <div className="flex min-w-0 max-w-[72ch] flex-col gap-12">
              <section aria-labelledby="overview-h" className="flex flex-col gap-4">
                <h2 id="overview-h" className="text-d3 font-light">Overview</h2>
                {item.body ? <Markdown text={item.body} /> : <p className="text-lg leading-relaxed text-muted">{item.excerpt}</p>}
              </section>
              {!!item.takeaways?.length && (
                <section aria-labelledby="takeaways-h" className="flex flex-col gap-4">
                  <h2 id="takeaways-h" className="text-d3 font-light">Key takeaways</h2>
                  <ul className="flex flex-col gap-3">
                    {item.takeaways.map((k) => (
                      <li key={k} className="flex gap-3 text-lg leading-relaxed text-muted"><Icon name="check" size={20} className="mt-1 flex-none text-accent" />{k}</li>
                    ))}
                  </ul>
                </section>
              )}
              {!!item.audience?.length && (
                <section aria-labelledby="audience-h" className="flex flex-col gap-4">
                  <h2 id="audience-h" className="text-d3 font-light">Who it is for</h2>
                  <ul className="flex flex-wrap gap-2">
                    {item.audience.map((a) => <li key={a} className="rounded-full bg-raised px-4 py-2 text-[15px] text-muted">{a}</li>)}
                  </ul>
                </section>
              )}
            </div>
            <aside className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-28">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-raised">
                <Image src={item.image} alt="" fill sizes="340px" className="object-cover" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{item.topic} · <time dateTime={item.date}>{formatDate(item.date)}</time></p>
              {item.file ? (
                <a href={item.file} target="_blank" rel="noopener noreferrer" download className={btnClass('primary', 'w-full')}>
                  <Icon name="doc" size={18} /> Download PDF
                </a>
              ) : (
                <Button href={`/contact?topic=other&item=${encodeURIComponent('White paper PDF: ' + item.title)}`} className="w-full">Request the PDF</Button>
              )}
            </aside>
          </Container>
        </article>
      ) : (
      <article className="py-16">
        <Container>
          <div className="mx-auto flex max-w-3xl flex-col gap-10">
          {item.body ? <Markdown text={item.body} /> : <p className="text-lg leading-relaxed text-muted">{item.excerpt}</p>}
          {item.file && <div><Button href={item.file} external>Download PDF</Button></div>}
          {!item.body && !item.file && (
            <div className="flex flex-wrap gap-3">
              <Button href={`/contact?topic=other&item=${encodeURIComponent(item.title)}`}>Request a copy</Button>
              <Button href={`/insights/${t.slug}`} variant="outline">More {t.title.toLowerCase()}</Button>
            </div>
          )}
          </div>
        </Container>
      </article>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-h" className="border-t border-line bg-surface py-16">
          <Container className="flex flex-col gap-10">
            <h2 id="related-h" className="text-d3 font-light">More {t.title.toLowerCase()}</h2>
            <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
              {related.map((i) => <li key={i.slug}><InsightCard item={i} /></li>)}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
