/** @type {import('next').NextConfig} */
const isProduction = process.env.VERCEL_ENV === 'production';

const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    const immutableAssetHeaders = [
      {
        source: '/demos/shared/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/demos/chunks/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/engage-packs/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/engage-defaults/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
    if (isProduction) return immutableAssetHeaders;
    // Keep Preview and non-production deployments non-indexable at the HTTP layer as well.
    return [
      ...immutableAssetHeaders,
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/pricing.html', destination: '/#pricing', permanent: true },
      { source: '/channel.html', destination: '/#how-it-works', permanent: false },
      { source: '/conversion.html', destination: '/#how-it-works', permanent: true },
      { source: '/distribution.html', destination: '/#bento-features', permanent: true },
      { source: '/resources.html', destination: '/#faq', permanent: true },
      { source: '/platform/:slug.html', destination: '/#bento-features', permanent: true },
      { source: '/use-cases/:slug.html', destination: '/#how-it-works', permanent: false },
    ];
  },
};

export default nextConfig;
