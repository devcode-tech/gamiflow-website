import type { Metadata } from 'next';
import { Inter_Tight, Orbitron } from 'next/font/google';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter-tight',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  title: 'Gamiflow | Turn Everyday Interactions into Playable Experiences',
  description:
    'Create interactive mini-games that engage your audience, reward participation, and make every interaction more memorable.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${orbitron.variable} ${interTight.variable}`}>
      <body className={interTight.className}>{children}</body>
    </html>
  );
}
