import type { MetadataRoute } from 'next';

/**
 * Search vs AI training crawler policy.
 *
 * Non-production environments (Preview / local dev) block all crawlers.
 * On production (VERCEL_ENV === 'production'):
 * - Search engine crawlers and search assistants (Google, Bing, OpenAI,
 *   Claude, and Perplexity search bots) are allowed on public marketing,
 *   solutions, support, and legal routes (excluding /play/ demo pages).
 * - Model-training crawlers remain explicitly disallowed separately below.
 */
const SEARCH_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
];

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
      ...SEARCH_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/play/'],
      })),
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/play/'],
      },
      ...AI_TRAINING_CRAWLERS.map((userAgent) => ({
        userAgent,
        disallow: '/',
      })),
    ],
    sitemap: 'https://gamiflow.com/sitemap.xml',
  };
}
