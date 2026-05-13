import { notFound } from 'next/navigation';
import { PRODUCT_TYPES, listProductTypes } from '@/lib/products';
import ProductFlow from '@/components/ProductFlow';

// Pre-render static params for all known product types
export function generateStaticParams() {
  return listProductTypes().map((p) => ({ product: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  const cfg = PRODUCT_TYPES[product];
  if (!cfg) return { title: 'Not found' };
  const title = `Best ${cfg.label} to Buy in India 2026 — WhatToBuy`;
  const description = `${cfg.tagline} ${cfg.heroSubtitle} Answer 7 questions, get matched to the best ${cfg.label.toLowerCase()} for your needs and budget. Free AI recommendation — no signup.`;
  return {
    title,
    description,
    keywords: [
      `best ${cfg.label.toLowerCase()} India 2026`, `which ${cfg.label.toLowerCase()} should I buy`,
      `${cfg.label.toLowerCase()} buying guide`, `top ${cfg.pluralLabel.toLowerCase()} 2026`,
      `WhatToBuy ${cfg.label.toLowerCase()}`, `best ${cfg.label.toLowerCase()} under 30000`,
      `${cfg.label.toLowerCase()} recommendation India`,
    ],
    openGraph: {
      title,
      description,
      url: `https://whattobuy.app/${product}`,
      type: 'website',
    },
    alternates: { canonical: `https://whattobuy.app/${product}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  const cfg = PRODUCT_TYPES[product];
  if (!cfg) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Best ${cfg.label} to Buy in India 2026`,
    description: `${cfg.tagline} ${cfg.heroSubtitle}`,
    url: `https://whattobuy.app/${product}`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://whattobuy.app' },
        { '@type': 'ListItem', position: 2, name: cfg.label, item: `https://whattobuy.app/${product}` },
      ],
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductFlow productId={cfg.id} />
    </>
  );
}
