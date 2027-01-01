import type { Metadata } from 'next';
import Link from 'next/link';
import { GamiflowLogo } from '@/components/GamiflowLogo';
import { CHANGELOG_ENTRIES, type ChangelogTag } from '@/lib/changelog';

export const metadata: Metadata = {
  title: 'Changelog | Gamiflow',
  description:
    'Recent production releases and customer-facing improvements across the Gamiflow promotional experience platform.',
  alternates: { canonical: '/changelog' },
  openGraph: {
    type: 'website',
    url: 'https://gamiflow.com/changelog',
    siteName: 'Gamiflow',
    title: 'Changelog | Gamiflow',
    description:
      'Recent production releases and customer-facing improvements across the Gamiflow promotional experience platform.',
    images: [
      {
        url: '/brands/gamiflow/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Gamiflow interactive promotional experiences and rewards platform',
      },
    ],
  },
};

const TAG_STYLES: Record<ChangelogTag, string> = {
  New: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  Improved: 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]',
  Fixed: 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]',
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-[#ddebfb] text-[#0F172A] flex flex-col">
      <header className="w-full border-b border-[#BFDBFE] bg-white/85 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Gamiflow home"
            className="inline-flex items-center no-underline py-1"
          >
            <GamiflowLogo variant="horizontal-light" className="h-6 w-auto" />
          </Link>

          <nav aria-label="Changelog navigation" className="flex flex-wrap items-center gap-2">
            <Link
              href="/#game-preview"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] no-underline transition-colors"
            >
              Live Demos
            </Link>
            <Link
              href="/#pricing"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] no-underline transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#1D4ED8] border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] no-underline transition-colors"
            >
              Back to site
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-5 py-10 md:py-16">
        <div className="mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              Product Updates
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] m-0">
            Changelog
          </h1>
          <p className="mt-3 text-[16px] text-[#334155] leading-[1.6] m-0 max-w-2xl">
            Verified customer-facing updates released on Gamiflow. Feature availability, format access, and analytics cadence may vary by plan.
          </p>
        </div>

        <ol className="list-none m-0 p-0 relative space-y-6 md:space-y-8 before:hidden sm:before:block before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-[2px] before:bg-[#BFDBFE]">
          {CHANGELOG_ENTRIES.map((entry) => (
            <li key={entry.id} className="relative sm:pl-11">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute left-[9px] top-6 h-3.5 w-3.5 rounded-full bg-[#2563EB] ring-4 ring-[#ddebfb]"
              />
              <article className="bg-white rounded-[22px] border border-[#BFDBFE] shadow-[0_10px_30px_rgba(37,99,235,0.05)] p-6 sm:p-8">
                <time
                  dateTime={entry.dateIso}
                  className="inline-block text-xs font-bold uppercase tracking-[0.06em] text-[#1D4ED8] mb-2"
                >
                  {entry.dateLabel}
                </time>
                <h2 className="m-0 text-xl sm:text-2xl font-bold text-[#0F172A] tracking-[-0.02em] leading-snug">
                  {entry.title}
                </h2>
                <p className="m-0 mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#475569]">
                  {entry.summary}
                </p>

                <ul className="list-none m-0 mt-5 pt-5 border-t border-[#E2E8F0] p-0 space-y-3">
                  {entry.changes.map((change, idx) => (
                    <li
                      key={`${entry.id}-${idx}`}
                      className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#334155]"
                    >
                      <span
                        className={`inline-flex self-start shrink-0 items-center justify-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold sm:min-w-[74px] ${TAG_STYLES[change.tag]}`}
                      >
                        {change.tag}
                      </span>
                      <span>{change.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl bg-white/85 border border-[#BFDBFE] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="m-0 text-sm text-[#334155]">
            Have a question about a recent update or plan capability?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/support"
              className="inline-flex items-center justify-center rounded-full border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] text-[#1D4ED8] text-sm font-semibold px-5 min-h-[40px] no-underline transition-colors"
            >
              Read docs
            </Link>
            <a
              href="mailto:support@gamiflow.com"
              className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold px-5 min-h-[40px] no-underline transition-colors"
            >
              Contact support
            </a>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[#BFDBFE] bg-white/75 py-6 px-5">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-[#475569]">
          <span>© {new Date().getFullYear()} Gamiflow. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/support" className="text-[#334155] hover:text-[#1D4ED8] no-underline font-medium">
              Support
            </Link>
            <Link href="/privacy" className="text-[#334155] hover:text-[#1D4ED8] no-underline font-medium">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#334155] hover:text-[#1D4ED8] no-underline font-medium">
              Terms &amp; Conditions
            </Link>
            <Link href="/security" className="text-[#334155] hover:text-[#1D4ED8] no-underline font-medium">
              Security
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

