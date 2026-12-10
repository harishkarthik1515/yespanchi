import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { products } from '@/lib/data';
import { absoluteUrl } from '@/lib/site';
import { Button, Container, CtaBand, Eyebrow, JsonLd, PageHero } from '@/components/ui';
import { Icon, IconTile } from '@/components/Icon';
import { Faq } from '@/components/interactive';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name} | ${p.tag}`,
    description: p.description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} | YesPanchi`, description: p.description, url: `/products/${p.slug}` }
  };
}

const HERO: Record<string, string> = { 'yp-raksha': '/media/hero-ai.jpg', 'qsecura-pq-ssl': '/media/H3-pqc.webp' };

/* Product page section with an eyebrow label; n only alternates the background. */
function Numbered({ n, id, label, title, subtitle, children }: { n: number; id: string; label: string; title: ReactNode; subtitle?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={`py-16 ${n % 2 === 0 ? 'bg-surface' : ''}`}>
      <Container className="flex flex-col gap-10">
        <div className="flex max-w-[68ch] flex-col gap-3">
          <Eyebrow>{label}</Eyebrow>
          <h2 id={id} className="text-d3 font-medium">{title}</h2>
          {subtitle && <p className="text-lead text-muted">{subtitle}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}

export default function ProductPage({ params }: Props) {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const related = products.filter((x) => x.slug !== p.slug).slice(0, 2);
  const demo = `/contact?topic=demo&item=${encodeURIComponent(p.name)}#form`;
  let n = 0;
  const next = () => ++n;

  return (
    <>
      <PageHero image={HERO[p.slug] ?? '/media/hero-quantum.jpg'} crumbs={[{ name: 'Products', href: '/products' }, { name: p.name, href: `/products/${p.slug}` }]} eyebrow={p.tag} title={p.name} lead={p.short}>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button href={demo}>Request Product Demo</Button>
          {p.website && (
            <a href={p.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-2 border border-cream px-5 font-semibold text-cream transition-colors hover:border-accent hover:text-accent">
              Visit {new URL(p.website).hostname} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </PageHero>

      <Numbered n={next()} id="card" label={p.tag} title={p.name} subtitle={p.short}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          {p.image && (
            <span className="relative block aspect-[16/9] overflow-hidden rounded-2xl bg-[#1c120c]">
              <Image src={p.image} alt={`${p.name} logo`} fill sizes="(min-width:1024px) 50vw, 100vw" unoptimized className="object-cover" />
            </span>
          )}
          <div className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-muted">{p.description}</p>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {p.tags.map((t) => <li key={t} className="rounded-full border border-line2 px-3.5 py-1.5 text-sm text-muted">{t}</li>)}
            </ul>
            {p.tagline && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{p.tagline}</p>}
          </div>
        </div>
      </Numbered>

      <Numbered n={next()} id="overview" label="Overview" title="Product Overview">
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-5">{p.overview.map((para) => <p key={para} className="text-lg leading-relaxed text-muted">{para}</p>)}</div>
          <aside className="flex flex-col gap-3 rounded-2xl border border-accent/40 border-l-4 border-l-accent bg-accent/[0.06] p-7">
            <p className="text-lg font-semibold text-cream">{p.highlight.title}</p>
            <p className="leading-relaxed text-muted">{p.highlight.body}</p>
          </aside>
        </div>
      </Numbered>

      <Numbered n={next()} id="pillars" label="Core" title={p.pillars.title} subtitle={p.pillars.subtitle}>
        <ul className={`grid gap-5 sm:grid-cols-2 ${p.pillars.items.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          {p.pillars.items.map((f) => (
            <li key={f.title} className="flex flex-col gap-2 rounded-2xl border border-line bg-ink p-6">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              {f.text && <p className="text-sm leading-relaxed text-muted">{f.text}</p>}
            </li>
          ))}
        </ul>
      </Numbered>

      <Numbered n={next()} id="features" label="Features" title="Key Features">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f) => (
            <li key={f.title} className="flex gap-3 rounded-2xl border border-line bg-surface p-6">
              <Icon name="check" size={18} className="mt-0.5 flex-none text-accent" />
              <span className="flex flex-col gap-1.5">
                <span className="font-semibold leading-snug">{f.title}</span>
                {f.text && <span className="text-sm text-muted">{f.text}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Numbered>

      <Numbered n={next()} id="value" label="Value" title="Strategic Value">
        <ul className="grid gap-4 sm:grid-cols-2">
          {p.value.map((v) => (
            <li key={v.title} className="flex gap-3 border-t border-line2 pt-4">
              <Icon name="arrow" size={18} className="mt-1 flex-none text-accent" />
              <span className="flex flex-col gap-1">
                <span className={v.text ? 'font-semibold' : 'text-lg leading-snug'}>{v.title}</span>
                {v.text && <span className="text-sm text-muted">{v.text}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Numbered>

      {p.comparison && (
        <Numbered n={next()} id="compare" label="Comparison" title={p.comparison.title ?? `Why Choose ${p.name}?`} subtitle={p.comparison.subtitle}>
          <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-raised text-xs uppercase tracking-[0.12em] text-dim">
                <tr>{p.comparison.headers.map((h) => <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-line">
                {p.comparison.rows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="px-5 py-4 font-semibold">{row[0]}</th>
                    <td className="px-5 py-4 text-muted">{row[1]}</td>
                    <td className="px-5 py-4 font-semibold text-accent">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Numbered>
      )}

      {p.roadmap && (
        <Numbered n={next()} id="roadmap" label="Roadmap" title={p.roadmap.title} subtitle={p.roadmap.subtitle}>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {p.roadmap.items.map((r) => (
              <li key={r.label} className={`flex flex-col gap-3 p-6 ${r.now ? 'bg-accent/[0.08]' : 'bg-ink'}`}>
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-semibold text-accent">{r.label}</span>
                  {r.now && <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-contrast">You are here</span>}
                </span>
                <span className="text-[15px] leading-relaxed text-muted">{r.text}</span>
              </li>
            ))}
          </ol>
          {p.roadmap.note && (
            <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-line3 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-dim">{p.roadmap.note.title}</p>
              <p className="text-muted">{p.roadmap.note.text}</p>
            </div>
          )}
        </Numbered>
      )}

      {p.useCases && (
      <Numbered n={next()} id="use-cases" label="Use Cases" title="Target Use Cases">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.useCases.map((u) => (
            <li key={u.title} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-ink p-5">
              <span className="font-semibold">{u.title}</span>
              {u.text && <span className="text-sm text-muted">{u.text}</span>}
            </li>
          ))}
        </ul>
        {p.scenarios && (
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-medium">Three scenarios</h3>
            <ul className="grid gap-4 md:grid-cols-3">
              {p.scenarios.map((s) => (
                <li key={s.title} className="flex flex-col gap-2 rounded-2xl border border-line border-t-4 border-t-accent bg-ink p-6">
                  <span className="font-semibold">{s.title}</span>
                  <span className="text-sm leading-relaxed text-muted">{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {p.tech && <p className="max-w-4xl text-sm text-dim"><span className="font-semibold text-muted">{p.tech.label}:</span> {p.tech.text}</p>}
      </Numbered>
      )}

      {related.length > 0 && (
        <section aria-labelledby="more" className="border-t border-line py-16">
          <Container className="flex flex-col gap-10">
            <h2 id="more" className="text-3xl">Related products</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {related.map((o) => (
                <li key={o.slug}>
                  <Link href={`/products/${o.slug}`} className="group flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6 hover:border-accent">
                    <span className="flex items-center gap-4">
                      <IconTile name={o.icon} />
                      <span className="flex flex-col"><span className="font-semibold">{o.name}</span><span className="text-sm text-dim">{o.tag}</span></span>
                    </span>
                    <span className="text-sm text-muted">{o.short}</span>
                    <span className="mt-auto text-sm font-semibold text-accent group-hover:underline">View product →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />

      {/* FAQ: last section above the footer, same accordion as the home page */}
      <section id="faq" aria-labelledby="faq-h" className="pb-16">
        <Container className="grid gap-10 border-t border-line pt-12 lg:grid-cols-[300px_1fr]">
          <h2 id="faq-h" className="text-3xl font-normal">FAQ</h2>
          <Faq items={p.faqs} />
        </Container>
      </section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'SecurityApplication', operatingSystem: 'Web', description: p.description, url: absoluteUrl(`/products/${p.slug}`), publisher: { '@type': 'Organization', name: 'YesPanchi Tech Services Pvt. Ltd.' } }} />
    </>
  );
}
