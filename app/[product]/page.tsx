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
  return {
    title: `${cfg.label} — WhatToBuy`,
    description: `${cfg.tagline} ${cfg.heroSubtitle}`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  const cfg = PRODUCT_TYPES[product];
  if (!cfg) notFound();
  return <ProductFlow productId={cfg.id} />;
}
