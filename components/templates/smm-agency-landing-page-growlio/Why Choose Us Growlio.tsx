'use client';

import React from 'react';

const DIFFERENTIATORS = [
  {
    step: '01 · REUSABLE BUILDING BLOCKS',
    title: 'Games, Themes & Forms Built Once',
    body: 'Customize 18 reusable presets in Game Studio or configure all 38 formats in Experience Builder alongside Brand Kits, light/dark themes, and conditional forms.',
  },
  {
    step: '02 · PHYSICAL + DIGITAL BRIDGE',
    title: 'Permanent QR Codes & Approved Embeds',
    body: 'Map one live Experience per Activation so countertop QR codes, shareable links, and origin-locked website embeds update automatically with zero reprinting.',
  },
  {
    step: '03 · OPERATIONAL REWARDS',
    title: 'Branch Stock & Counter Redemption',
    body: 'Pair external POS coupon CSV batches (imported per Activation with duplicate skipping) with Gamiflow-managed single-use vouchers verified at the counter.',
  },
];

const APPROACH_ITEMS = [
  {
    text: '38 Selectable Formats Across 6 Collections',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
      </svg>
    ),
  },
  {
    text: 'Upload POS Coupon CSVs or Issue Managed Vouchers',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
      </svg>
    ),
  },
  {
    text: 'Permanent QR Codes, Links & Origin-Locked Embeds',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    text: 'Consent-Aware Forms & Conditional Logic',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    text: 'Funnel Analytics & CSV Export (Daily or Real-Time by Plan)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 3 5-6" />
      </svg>
    ),
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Physical & digital bridge',
    gamiflow: 'Permanent QR codes, share links & embeds in one Activation model',
    staticPopups: 'Web-only popups; no in-store QR or counter redemption',
    customBuild: 'Requires separate web, QR routing & POS tooling',
  },
  {
    dimension: 'Reward & branch control',
    gamiflow: 'Per-branch stock, POS CSV imports & SHA-256 single-use redemption',
    staticPopups: 'Single static promo code shared across visitors',
    customBuild: 'Custom backend validation & fraud locking needed',
  },
  {
    dimension: 'Time to launch',
    gamiflow: 'Configurable in minutes from 38 formats & reusable presets',
    staticPopups: 'Fast, but limited to basic form or wheel overlays',
    customBuild: 'Weeks of design, QA & security engineering',
  },
  {
    dimension: 'Best fit',
    gamiflow: 'Venues, retail, ecommerce & agencies running repeatable campaigns',
    staticPopups: 'Simple single-coupon newsletter capture on one site',
    customBuild: 'Bespoke native game mechanics or deep ERP loyalty systems',
  },
] as const;

const Whychooseus = () => {
  return (
    <section id="why-gamiflow" className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <div className="gf-container">
        {/* Top Differentiation Banner */}
        <div className="rounded-[24px] bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-6 sm:p-8 lg:p-10 mb-12 md:mb-14 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {DIFFERENTIATORS.map((card) => (
              <div
                key={card.step}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 text-white flex flex-col gap-3"
              >
                <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#93C5FD]">
                  {card.step}
                </span>
                <h3 className="m-0 text-[20px] lg:text-[22px] leading-[1.25] font-bold">
                  {card.title}
                </h3>
                <p className="m-0 text-[14.5px] lg:text-[15.5px] leading-[1.55] text-[#DBEAFE]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Two-Column Why Gamiflow Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start mb-12">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                Why Gamiflow
              </span>
            </div>
            <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,46px)]">
              Built for repeatable campaigns — not one-off widgets.
            </h2>
            <p className="mt-4 mb-0 text-[16px] leading-[1.6] text-[#334155] max-w-[540px]">
              Most popup tools stop at a single website discount wheel, while custom mini-games require engineering for every promotion. Gamiflow gives physical and digital teams reusable games, themes, forms, branch-scoped rewards, and counter verification in one system.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-bold px-7 min-h-[48px] no-underline transition-colors shadow-sm"
              >
                <span>View Plans &amp; Access</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5L13 8l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="/support"
                className="inline-flex items-center justify-center rounded-full bg-white/85 hover:bg-white border border-[#BFDBFE] text-[#1D4ED8] text-[14.5px] font-semibold px-6 min-h-[48px] no-underline transition-colors"
              >
                Read platform docs
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                Platform Advantages
              </span>
            </div>
            <ul className="w-full list-none m-0 p-0 flex flex-col gap-3">
              {APPROACH_ITEMS.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/90 border border-[#BFDBFE]/80 px-4 py-3.5"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-[15px] font-semibold text-[#0F172A]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Factual Approach Comparison */}
        <div className="rounded-[22px] bg-white border border-[#BFDBFE]/90 shadow-[0_8px_28px_rgba(15,23,42,0.04)] overflow-x-auto">
          <table className="w-full border-collapse text-left text-[13.5px] min-w-[680px]">
            <caption className="sr-only">How Gamiflow compares to static popups and custom builds</caption>
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <th scope="col" className="px-5 py-3.5 font-bold text-[#0F172A] w-[20%]">Capability</th>
                <th scope="col" className="px-5 py-3.5 font-bold text-[#1D4ED8] bg-[#EFF6FF]/60 w-[28%]">Gamiflow</th>
                <th scope="col" className="px-5 py-3.5 font-bold text-[#475569] w-[26%]">Static Coupon Popups</th>
                <th scope="col" className="px-5 py-3.5 font-bold text-[#475569] w-[26%]">Custom Agency Builds</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="border-b border-[#F1F5F9] last:border-b-0">
                  <th scope="row" className="px-5 py-3.5 font-semibold text-[#0F172A]">{row.dimension}</th>
                  <td className="px-5 py-3.5 font-medium text-[#0F172A] bg-[#EFF6FF]/35">{row.gamiflow}</td>
                  <td className="px-5 py-3.5 text-[#475569]">{row.staticPopups}</td>
                  <td className="px-5 py-3.5 text-[#475569]">{row.customBuild}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Whychooseus;
