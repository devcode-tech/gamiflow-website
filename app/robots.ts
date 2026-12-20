import type { MetadataRoute } from 'next';

/**
 * Search vs AI training crawler policy.
 *
 * Non-production environments (Preview / local dev) block all crawlers.
 * On production (VERCEL_ENV === 'production'):
 * - Search crawlers are allowed on public marketing/legal routes (excluding /play/ demo pages).
 * - Common AI training crawlers are explicitly disallowed separately below so the
 *   founder can review and opt in/out independently of search indexing.
 */
const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'CCBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Bytespider',
];

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === 'production';

  if (!isProduction) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  return {
    rules: [
      // Search engine crawlers: allow public site, keep interactive demo routes non-indexed.
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/play/'],
      },
      // AI training crawlers: configured independently (blocked by default pending founder sign-off).
      ...AI_TRAINING_CRAWLERS.map((userAgent) => ({
        userAgent,
        disallow: '/',
      })),
    ],
    sitemap: 'https://gamiflow.com/sitemap.xml',
  };
}
