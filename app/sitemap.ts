import { MetadataRoute } from 'next';
import { listProductTypes } from '@/lib/products';

const HIGH_PRIORITY = new Set(['mobile', 'laptop', 'tv', 'earbuds', 'headphones', 'tablet', 'smartwatch']);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://whattobuy.app';
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...listProductTypes().map((product) => ({
      url: `${base}/${product.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: HIGH_PRIORITY.has(product.id) ? 0.9 : 0.7,
    })),
  ];
}
