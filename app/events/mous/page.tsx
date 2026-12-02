import type { Metadata } from 'next';
import Image from 'next/image';
import { groupCompanies, mous } from '@/lib/data';
import { getCollaborations } from '@/lib/cms';
import { Container, CtaBand, PageHero, SectionHeading, formatDate } from '@/components/ui';
import { MouGallery } from '@/components/events/client';
import { Icon } from '@/components/Icon';

export const metadata: Metadata = {
  title: 'MoUs & Collaborations',
  description: 'YesPanchi MoUs, group companies and collaborations.',
  alternates: { canonical: '/events/mous' }
};

export default async function MousPage() {
  const collaborations = await getCollaborations();
  return (
    <>
      <PageHero image="/mous/iitm-cdot-samgnya-banner.jpg" dim position="center 30%" crumbs={[{ name: 'Events', href: '/events' }, { name: 'MoUs & Collaborations', href: '/events/mous' }]} eyebrow="Partnerships" title="MoUs &" accent="collaborations." lead="The MoUs, group companies and collaborations that extend what YesPanchi delivers.">
        <dl className="mt-2 flex flex-wrap gap-3">
          {[{ k: 'Group companies', n: groupCompanies.length }, { k: 'Collaborations', n: collaborations.length }].map((c) => (
            <div key={c.k} className="flex items-baseline gap-2 rounded-full border border-white/30 bg-black/30 px-4 py-2">
              <dd className="text-xl font-medium text-accent">{c.n}</dd><dt className="text-sm text-white/85">{c.k}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-labelledby="mous-h" className="py-16 md:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="mous-h" eyebrow="MoUs" title="Signed" accent="agreements." />
          {mous.map((m) => (
            <article key={m.headline} className="flex flex-col gap-8 rounded-2xl border border-line bg-surface p-6 md:p-10">
              <div className="flex flex-col gap-5">
                <time dateTime={m.date} className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{formatDate(m.date)}</time>
                {/* logos sit on white tiles so both read in light and dark mode */}
                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-ink p-4 sm:gap-6">
                  <span className="flex items-center gap-3">
                    <span className="relative h-12 w-28 flex-none rounded-lg bg-white"><Image src="/logo.png" alt="" fill sizes="112px" className="object-contain p-1.5" /></span>
                    <span className="text-sm font-semibold text-cream">YesPanchi Tech Services Pvt. Ltd.</span>
                  </span>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent-contrast">MoU Signed</span>
                  <span className="flex items-center gap-3">
                    <span className="relative h-12 w-12 flex-none rounded-lg bg-white"><Image src={m.partnerLogo} alt="" fill sizes="48px" className="object-contain p-1" /></span>
                    <span className="text-sm font-semibold text-cream">{m.partner}</span>
                  </span>
                </div>
                <h3 className="max-w-[40ch] text-[clamp(1.5rem,2.4vw,2.1rem)] font-light leading-snug">{m.headline}</h3>
                <ul className="flex flex-wrap gap-2">
                  {m.tags.map((t) => <li key={t} className="rounded-full bg-raised px-3 py-1 text-xs font-medium text-muted">{t}</li>)}
                </ul>
              </div>

              <div className="grid gap-10 lg:grid-cols-2">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-3">
                    <h4 className="text-xl font-medium text-accent">{m.summaryTitle}</h4>
                    {m.summary.map((p) => <p key={p} className="leading-relaxed text-muted">{p}</p>)}
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">Focus areas of collaboration</h4>
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {m.focus.map((f) => <li key={f} className="rounded-lg border border-line2 px-3 py-2 text-sm text-cream">{f}</li>)}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream">Key leadership & team collaborators</h4>
                    <p className="text-muted">{m.collaborators.join(' · ')}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-6">
                  <MouGallery photos={m.photos} />
                  {m.document && (
                    <figure className="flex flex-col gap-2">
                      <span className="relative block aspect-[3/4] overflow-hidden rounded-xl border border-line bg-white"><Image src={m.document} alt={`Signed MoU with ${m.partner}`} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-contain" /></span>
                      <a href={m.document} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent hover:underline">Open full high-res image ↗</a>
                    </figure>
                  )}
                </div>
              </div>

              <blockquote className="border-l-[3px] border-accent pl-5 text-lg italic leading-relaxed text-cream">“{m.quote}”</blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <p className="text-sm text-dim">Source: {m.source}</p>
                <a href={m.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream px-5 text-sm font-semibold hover:border-accent hover:text-accent">
                  View Original Post on LinkedIn <Icon name="arrow" size={14} className="-rotate-45" />
                </a>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section aria-labelledby="collab" className="py-16 md:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="collab" eyebrow="Collaborations" title="Working" accent="together." />
          <ul className="grid gap-5 md:grid-cols-2">
            {collaborations.map((c) => (
              <li key={c.partner} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative aspect-[16/9]"><Image src={c.image} alt="" fill unoptimized className="object-cover" /></div>
                <div className="flex flex-col gap-2 p-6">
                  <h3>{c.partner}</h3>
                  <p className="text-muted">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="group" className="theme-light py-16 md:py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="group" eyebrow="Group companies" title="The YesPanchi" accent="group." />
          <ul className="grid gap-5 sm:grid-cols-3">
            {groupCompanies.map((g) => (
              <li key={g.name} className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-7 text-center">
                {/* Logos are supplied on dark artwork, so they sit on a navy tile in both themes. */}
                <span className="theme-dark relative block h-28 w-full overflow-hidden rounded-xl bg-ink"><Image src={g.logo} alt="" fill unoptimized className="object-contain p-3" /></span>
                <h3 className="text-lg">{g.name}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
