import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { services } from '@/lib/services';
import { areas } from '@/lib/areas';
import { posts } from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const core: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/services'), changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/areas'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/about'), changeFrequency: 'yearly', priority: 0.5 },
    { url: absoluteUrl('/contact'), changeFrequency: 'yearly', priority: 0.7 },
    { url: absoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.6 },
  ];

  return [
    ...core,
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      images: [absoluteUrl(s.image)],
    })),
    ...areas.map((a) => ({ url: absoluteUrl(`/areas/${a.slug}`), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      ...(p.updatedAt || p.publishedAt ? { lastModified: (p.updatedAt ?? p.publishedAt) as string } : {}),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
      images: [absoluteUrl(p.image)],
    })),
  ];
}
