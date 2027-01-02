import type { MetadataRoute } from 'next';
import { SOLUTIONS } from '@/lib/solutions';

const SITE_URL = 'https://gamiflow.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/pricing`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...SOLUTIONS.map((solution) => ({
      url: `${SITE_URL}/solutions/${solution.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/changelog`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/support`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/security`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
