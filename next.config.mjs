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
    if (isProduction) return [];
    // Keep Preview and non-production deployments non-indexable at the HTTP layer as well.
    return [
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
      { source: '/channel.html', destination: '/#use-cases', permanent: true },
      { source: '/conversion.html', destination: '/#how-it-works', permanent: true },
      { source: '/distribution.html', destination: '/#bento-features', permanent: true },
      { source: '/resources.html', destination: '/#faq', permanent: true },
      { source: '/platform/:slug.html', destination: '/#bento-features', permanent: true },
      { source: '/use-cases/:slug.html', destination: '/#use-cases', permanent: true },
    ];
  },
};

export default nextConfig;
