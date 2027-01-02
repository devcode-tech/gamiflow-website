import Link from 'next/link';
import React from 'react';
import { GamiflowLogo } from '@/components/GamiflowLogo';
import { SOLUTIONS, type SolutionItem } from '@/lib/solutions';

interface SolutionPageShellProps {
  solution: SolutionItem;
}

export function SolutionPageShell({ solution }: SolutionPageShellProps) {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://gamiflow.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: solution.navLabel,
        item: `https://gamiflow.com/solutions/${solution.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#ddebfb] text-[#0F172A] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header className="w-full border-b border-[#BFDBFE] bg-white/85 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Gamiflow home"
            className="inline-flex items-center no-underline py-1"
          >
            <GamiflowLogo variant="horizontal-light" className="h-6 w-auto" />
          </Link>

          <nav aria-label="Solution navigation" className="flex flex-wrap items-center gap-2">
            <Link
              href="/#game-preview"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] no-underline transition-colors"
            >
              Live Demos
            </Link>
            <Link
              href="/pricing"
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

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 py-10 md:py-14 space-y-8">
        {/* Hero Card */}
        <article className="bg-white rounded-[24px] border border-[#BFDBFE] shadow-[0_12px_36px_rgba(37,99,235,0.06)] p-6 sm:p-10 md:p-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              {solution.eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.12] m-0 max-w-3xl">
            {solution.title}
          </h1>
          <p className="mt-4 text-[16px] text-[#334155] leading-[1.65] m-0 max-w-2xl">
            {solution.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {solution.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1 text-xs font-semibold text-[#1D4ED8]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-[#475569] m-0">
                Common challenge
              </h2>
              <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] text-[#334155]">
                {solution.problem}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-[#475569] m-0">
                {solution.campaignName}
              </h2>
              <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] text-[#334155]">
                {solution.campaignSetup}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-[#475569] m-0">
                Distribution
              </h2>
              <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] text-[#334155]">
                {solution.distribution}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-[#475569] m-0">
                Rewards &amp; fulfillment
              </h2>
              <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] text-[#334155]">
                {solution.rewards}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#EFF6FF]/70 border border-[#BFDBFE] p-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-[#1D4ED8] m-0">
              Optional forms &amp; intended outcome
            </h2>
            <p className="mt-2 mb-0 text-[14px] leading-[1.6] text-[#334155]">
              {solution.formsNote}
            </p>
            <p className="mt-2 mb-0 text-[14px] leading-[1.6] text-[#0F172A] font-medium">
              {solution.outcome}
            </p>
          </div>
        </article>

        {/* Suitable Formats */}
        <section className="bg-white rounded-[24px] border border-[#BFDBFE] p-6 sm:p-8 shadow-[0_10px_28px_rgba(37,99,235,0.05)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] m-0">
              Suitable game formats
            </h2>
            <Link
              href="/#game-preview"
              className="text-sm font-semibold text-[#1D4ED8] hover:underline no-underline"
            >
              Browse all 38 formats →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {solution.recommendedFormats.map((fmt) => (
              <div
                key={fmt.name}
                className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 flex flex-col gap-2"
              >
                <h3 className="text-[16px] font-bold text-[#0F172A] m-0">{fmt.name}</h3>
                <p className="text-[13.5px] leading-[1.55] text-[#475569] m-0 flex-1">
                  {fmt.note}
                </p>
                {fmt.demoHref && (
                  <Link
                    href={fmt.demoHref}
                    className="mt-2 inline-flex items-center text-[13px] font-bold text-[#1D4ED8] hover:underline no-underline"
                  >
                    Try interactive demo →
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <p className="m-0 text-sm text-[#475569]">
              Format availability and analytics refresh cadence depend on your published plan.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#game-preview"
                className="inline-flex items-center justify-center rounded-full border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] text-[#1D4ED8] text-sm font-semibold px-5 min-h-[42px] no-underline transition-colors"
              >
                Try 15 Live Demos
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold px-6 min-h-[42px] no-underline transition-colors"
              >
                View Plans
              </Link>
            </div>
          </div>
        </section>

        {/* Cross-links to other solutions */}
        <nav aria-label="Other solutions" className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#475569] mr-1">
            More solutions:
          </span>
          {SOLUTIONS.filter((s) => s.slug !== solution.slug).map((s) => (
            <Link
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="rounded-full bg-white/90 hover:bg-white border border-[#BFDBFE] px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] no-underline transition-colors"
            >
              {s.navLabel}
            </Link>
          ))}
        </nav>
      </main>

      <footer className="w-full border-t border-[#BFDBFE] bg-white/75 py-6 px-5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-[#475569]">
          <span>© {new Date().getFullYear()} Gamiflow. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/pricing" className="text-[#334155] hover:text-[#1D4ED8] no-underline font-medium">
              Pricing
            </Link>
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
