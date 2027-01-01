import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
});

const SITE_URL = 'https://gamiflow.com';
const isProduction = process.env.VERCEL_ENV === 'production';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Gamiflow | Interactive Promotional Experiences & Rewards Platform',
    template: '%s',
  },
  description:
    'Create branded interactive promotions, collect consented participant information, manage vouchers and imported coupon codes, and publish across QR codes, links, and authorized websites with Gamiflow.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/brands/gamiflow/favicon.svg', type: 'image/svg+xml' },
      { url: '/brands/gamiflow/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brands/gamiflow/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/brands/gamiflow/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/brands/gamiflow/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/brands/gamiflow/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Gamiflow',
    title: 'Gamiflow | Interactive Promotional Experiences & Rewards Platform',
    description:
      'Create branded interactive promotions, collect consented participant information, manage vouchers and imported coupon codes, and publish across QR codes, links, and authorized websites with Gamiflow.',
    images: [
      {
        url: '/brands/gamiflow/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Gamiflow interactive promotional experiences and rewards platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gamiflow | Interactive Promotional Experiences & Rewards Platform',
    description:
      'Create branded interactive promotions, collect consented participant information, manage vouchers and imported coupon codes, and publish across QR codes, links, and authorized websites with Gamiflow.',
    images: ['/brands/gamiflow/og-image.png'],
  },
  robots: isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
        {isProduction && (
          <>
            <Analytics mode="production" />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
