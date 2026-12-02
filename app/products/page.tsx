import type { Metadata } from 'next';
import { Container, CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { ProductExplorer } from '@/components/products/ProductExplorer';
import { ProductBook } from '@/components/products/ProductBook';

export const metadata: Metadata = {
  title: { absolute: 'Products | YesPanchi' },
  description: 'YP-RAKSHA, YP-PRAKAAR and QSecura PQ-SSL: three products for continuous protection, enterprise AI governance and quantum-safe security from YesPanchi.',
  alternates: { canonical: '/products' }
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        image="/media/viz-cube.jpg"
        crumbs={[{ name: 'Products', href: '/products' }]}
        eyebrow="Our products"
        title="Products built for"
        accent="digital trust."
        lead="Three products, one mission: secure, governed and future-ready technology."
      />

      <section aria-labelledby="our-products" className="py-20 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading id="our-products" eyebrow="Our Products" title="Find the right" accent="product." lead="Next-generation cybersecurity, AI security, and quantum-ready products designed to protect, empower, and future-proof modern enterprises." />
          <div className="hidden lg:block"><ProductBook /></div>
          <div className="lg:hidden"><ProductExplorer /></div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
