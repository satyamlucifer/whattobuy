import { MetadataRoute } from 'next';
import { listProductTypes } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://whattobuy.app';
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...listProductTypes().map((product) => ({
      url: `${base}/${product.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
