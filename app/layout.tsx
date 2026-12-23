import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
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
    default: 'Gamiflow | Turn Everyday Interactions into Playable Experiences',
    template: '%s',
  },
  description:
    'Create interactive mini-games that engage your audience, distribute rewards per location, and connect QR codes, links, and embeds with Gamiflow.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Gamiflow',
    title: 'Gamiflow | Turn Everyday Interactions into Playable Experiences',
    description:
      'Create interactive mini-games that engage your audience, distribute rewards per location, and connect QR codes, links, and embeds with Gamiflow.',
  },
  twitter: {
    card: 'summary',
    title: 'Gamiflow | Turn Everyday Interactions into Playable Experiences',
    description:
      'Create interactive mini-games that engage your audience, distribute rewards per location, and connect QR codes, links, and embeds with Gamiflow.',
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
      <body className={plusJakartaSans.className}>{children}</body>
    </html>
  );
}
