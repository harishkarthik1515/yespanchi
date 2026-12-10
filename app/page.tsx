import Image from 'next/image';
import Link from 'next/link';
import { awards, faqs } from '@/lib/data';
import { caseStudies } from '@/lib/mock/home';
import { typeOf } from '@/lib/mock/insights';
import { getClientSectors, getInsights } from '@/lib/cms';
import { JsonLd } from '@/components/ui';
import { Faq } from '@/components/interactive';
import { Hero } from '@/components/Hero';
import { ClientSectors } from '@/components/motion';
import { BrandFilm, PillNav, Recognition, Stories } from '@/components/home/kyndryl';
import { Carousel } from '@/components/Carousel';

const SECTIONS = [
  { id: 'who-we-are', label: 'About' },
  { id: 'customer-stories', label: 'Customer stories' },
  { id: 'insights', label: 'Trends and insights' },
  { id: 'faq', label: 'FAQ' }
];

const STORY_IMAGES = ['/media/H2-banking.webp', '/media/H2-government.webp'];
const IDEA_IMAGES = ['/media/H3-pqc.webp', '/media/H3-ai.webp', '/media/H3-security.webp'];
const AWARD_IMAGES = ['/media/H1-ficci.webp', '/media/H1-visionary-woman-leader.webp', '/media/H1-best-speaker.webp', '/media/H1-professional-of-the-year.webp'];

function Watermark({ children, tone = 'ink' }: { children: string; tone?: 'ink' | 'surface' }) {
  return (
    <div aria-hidden="true" className={`select-none overflow-hidden whitespace-nowrap ${tone === 'surface' ? 'bg-ink' : ''}`}>
      <p className="-mb-[0.1em] text-center text-[clamp(2.5rem,10.8vw,14rem)] font-bold leading-none tracking-[-0.04em] text-raised">{children}</p>
    </div>
  );
}

const label = 'flex w-fit flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cream';
const bar = <span aria-hidden="true" className="h-[3px] w-full bg-accent" />;

export default async function HomePage() {
  const [insightItems, clientSectors] = await Promise.all([getInsights(), getClientSectors()]);
  // Home picks are the entries ticked "Show on the home page" in the console (latest first), topped up with the newest.
  const ideas = [...insightItems.filter((i) => i.featured), ...insightItems.filter((i) => !i.featured && i.type !== 'newsletters')].slice(0, 6);
  // shortcut: features the newest blog post until a specific post is chosen for this slide
  const blog = insightItems.filter((i) => i.type === 'blogs').sort((a, b) => b.date.localeCompare(a.date))[0];

  return (
    <>
      <Hero blog={blog && { title: blog.title, href: `/insights/blogs/${blog.slug}` }} />

      <div className="relative">
        <PillNav items={SECTIONS} />

        {/* About */}
        <section id="who-we-are" aria-labelledby="who-h" className="scroll-mt-32 pt-24">
          <div className="mx-auto grid max-w-[1920px] items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col gap-6 px-6 lg:pl-[max(1.5rem,calc((100vw-1480px)/2+1.5rem))]">
              <p className={label}>About{bar}</p>
              <h2 id="who-h" className="max-w-[24ch] text-[clamp(1.6rem,2.2vw,2rem)] font-normal leading-snug">Where security-first innovation meets digital trust</h2>
              <p className="max-w-[52ch] text-muted">
                YesPanchi Group of Companies, an India-based technology and innovation-driven organization focused on
                cybersecurity, digital forensics, AI, fintech, governance products, and emerging quantum-safe solutions.
              </p>
              <ul className="mt-6 flex flex-wrap divide-x divide-line2 text-[15px]">
                {[['Our story', '/about#mission'], ['Awards and recognition', '/about#awards'], ['Leadership', '/about#team']].map(([t, h]) => (
                  <li key={h} className="px-4 first:pl-0"><Link href={h} className="text-muted hover:text-accent">{t}</Link></li>
                ))}
              </ul>
            </div>
            <BrandFilm />
          </div>
        </section>

        {/* Industry recognition */}
        <section aria-label="Industry recognition" className="py-16">
          <div className="mx-auto w-full max-w-wide px-6"><Recognition items={awards.slice(0, 4).map((a, n) => ({ ...a, image: AWARD_IMAGES[n] }))} /></div>
        </section>

        {/* Customer stories */}
        <section id="customer-stories" aria-labelledby="stories-h" className="scroll-mt-32 bg-surface pb-16">
          <Watermark tone="surface">stories that inspire</Watermark>
          <div className="mx-auto flex w-full max-w-wide flex-col gap-4 px-6 py-16">
            <h2 id="stories-h" className="text-[clamp(2rem,3vw,3rem)] font-light">Progress, one customer at a time</h2>
            <p className="max-w-[60ch] text-lg text-muted">Real security improvements, measured in audits passed, gaps closed and risks removed.</p>
          </div>
          <Stories items={caseStudies.map((c, n) => ({ ...c, image: STORY_IMAGES[n] }))} />
          <p className="mx-auto mt-6 w-full max-w-wide px-6 text-sm text-dim">Client stories are anonymised samples.</p>
        </section>

        {/* Trends and insights: carousel, 3 cards on desktop, 2 on tablet, 1 on mobile */}
        <section id="insights" aria-labelledby="insights-h" className="scroll-mt-32">
          <div className="mx-auto flex w-full max-w-wide flex-col gap-10 px-6 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className={label}>Trends and insights{bar}</p>
                <h2 id="insights-h" className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-light text-accent">Discover ideas that drive transformation</h2>
              </div>
              <Link href="/insights" className="text-sm font-semibold text-cream hover:text-accent">View all insights ›</Link>
            </div>
            <Carousel label="Trends and insights" interval={6000} gapClass="gap-8" itemClass="flex basis-full md:basis-[calc((100%-2rem)/2)] lg:basis-[calc((100%-4rem)/3)]">
              {ideas.map((i, n) => (
                <div key={i.slug} className="group flex w-full flex-col gap-4">
                  <Link href={`/insights/${i.type}/${i.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                    <Image src={IDEA_IMAGES[n] ?? i.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </Link>
                  <p className={label}>{typeOf(i.type).title}{bar}</p>
                  <h3 className="text-xl font-normal leading-snug">{i.title}</h3>
                  <p className="line-clamp-3 text-[15px] text-muted">{i.excerpt}</p>
                  <Link href={`/insights/${i.type}/${i.slug}`} className="mt-auto text-sm font-medium text-cream hover:text-accent">Read the {typeOf(i.type).title.toLowerCase().replace(/s$/, '')} ›</Link>
                </div>
              ))}
            </Carousel>
          </div>

          {/* PQC checker call to action */}
          <div className="bg-surface">
            <div className="mx-auto flex w-full max-w-wide flex-col gap-5 px-6 py-16 md:flex-row md:items-center md:gap-16">
              <div className="flex flex-col gap-3 flex-1">
                <h2 className="text-2xl font-medium text-accent">Is your website quantum-safe?</h2>
                <p className="max-w-[70ch] text-muted">Attackers are already collecting encrypted data to unlock later. Run our free PQC checker to see whether your website supports post-quantum key agreement, then talk to us about what to fix first.</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a href="https://yespanchi.qsecura.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border border-accent bg-accent px-5 text-sm font-semibold text-accent-contrast hover:brightness-110">Check your website now →</a>
                <Link href="/contact?topic=assessment#form" className="inline-flex min-h-[44px] items-center border border-accent px-5 text-sm font-semibold text-accent hover:bg-accent hover:text-accent-contrast">Book a PQC readiness call</Link>
              </div>
            </div>
          </div>
        </section>

        {/* B8 Let’s get there together */}
        <section aria-labelledby="together-h" className="pb-16">
          <div className="mx-auto flex w-full max-w-wide flex-col gap-3 px-6 py-16">
            <h2 id="together-h" className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-light">
              Whether you are preparing for an audit, planning your quantum migration or building responsible AI, we would like to be part of the journey.
            </h2>
          </div>
          <div className="mx-auto grid w-full max-w-wide gap-6 px-6 pb-10 md:grid-cols-2">
            <div className="flex flex-col gap-4 border border-line p-8">
              <h3 className="text-xl font-normal text-accent">Recognised for innovation</h3>
              <p className="text-muted">Recognised by FICCI, MSME India and the Government of India as a promising startup.</p>
              <Link href="/about#awards" className="mt-auto inline-flex min-h-[44px] items-center self-start border border-cream px-4 text-sm font-semibold hover:border-accent hover:text-accent">Read about our awards</Link>
            </div>
            <div className="flex flex-col gap-4 border border-line p-8">
              <h3 className="text-xl font-normal text-accent">Careers</h3>
              <p className="text-muted">Join a team building the next generation of security. Open roles in cybersecurity, AI engineering and consulting.</p>
              <Link href="/careers" className="mt-auto inline-flex min-h-[44px] items-center self-start border border-cream px-4 text-sm font-semibold hover:border-accent hover:text-accent">View careers</Link>
            </div>
          </div>
        </section>

        {/* Trusted by */}
        <section aria-labelledby="trusted-h" className="theme-dark bg-ink py-16 text-cream">
          <div className="mx-auto mb-10 flex w-full max-w-wide flex-col gap-3 px-6">
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-bronze">Our clients</p>
            <h2 id="trusted-h" className="text-d2 font-medium">Trusted across sectors</h2>
          </div>
          <ClientSectors sectors={clientSectors} />
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-h" className="scroll-mt-32 pb-16">
          <div className="mx-auto grid w-full max-w-wide gap-10 border-t border-line px-6 pt-12 lg:grid-cols-[300px_1fr]">
            <h2 id="faq-h" className="text-3xl font-normal">FAQ</h2>
            <Faq />
          </div>
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
            }}
          />
        </section>
      </div>

      {/* Connect with us */}
      <section aria-labelledby="connect-h" className="relative overflow-hidden bg-surface">
        <svg aria-hidden="true" className="absolute inset-y-0 right-[8%] hidden h-full w-[40%] md:block" viewBox="0 0 480 240" preserveAspectRatio="none">
          {Array.from({ length: 18 }, (_, k) => (
            <path key={k} d={`M${k * 26} 120 L${k * 26 + 26} 0 M${k * 26} 120 L${k * 26 + 26} 240`} stroke="rgb(var(--c-accent))" strokeOpacity=".45" strokeWidth="1" fill="none" />
          ))}
        </svg>
        <div className="relative mx-auto flex w-full max-w-wide flex-col items-start gap-4 px-6 py-16">
          <h2 id="connect-h" className="text-[2rem] font-normal">Connect with us</h2>
          <p className="max-w-[46ch] text-muted">Tell us what you are working on. We usually reply within one business day.</p>
          <Link href="/contact" className="mt-2 inline-flex min-h-[44px] items-center rounded-full border border-cream px-5 text-sm font-semibold hover:border-accent hover:text-accent">Let’s talk</Link>
        </div>
      </section>
    </>
  );
}
