'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ProductWorkflowTab {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly metrics: ReadonlyArray<string>;
  readonly tag: string;
  readonly screenshotSrc: string;
  readonly screenshotAlt: string;
  readonly screenshotCaption: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly isMobileFrame?: boolean;
  readonly supportingEvidence?: {
    readonly label: string;
    readonly caption: string;
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

const PRODUCT_WORKFLOW_TABS: ReadonlyArray<ProductWorkflowTab> = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    title: 'Monitor engagement, rewards & activations in one place',
    description:
      'Review qualified visits, game completions, issued vouchers, and Gamiflow-managed redemptions side by side. Operational status and a compact Activations overview surface what needs attention, with full-width QR touchpoint reporting directly below.',
    metrics: ['Real-Time or Daily Rollup', 'Channel Overview', 'Touchpoint Reporting'],
    tag: 'Workspace Dashboard · Sample Workspace',
    screenshotSrc: '/walkthrough/dashboard-showcase.webp',
    screenshotAlt:
      'Gamiflow merchant dashboard for Roast & Bloom Café showing KPI summary cards, engagement trends bar chart, 86% visit engagement donut, Operational status, Activations preview, and Active QR Touchpoints table',
    screenshotCaption:
      'Sample workspace: Roast & Bloom Café dashboard (synthetic data; provisional W13D capture pending fresh environment recapture).',
    imageWidth: 1360,
    imageHeight: 1209,
  },
  {
    id: 'experience',
    name: 'Experience Builder',
    title: 'Six guided steps from game choice to publish',
    description:
      'Build campaigns across six clear steps: Game, Appearance, Flow & Forms, Activations, Rewards, and Review & Publish. Pick a saved game or choose from 38 built-in formats (available formats vary by plan) while previewing the experience alongside your settings.',
    metrics: ['6 Builder Steps', '38 Formats (Plan-Dependent)', 'Inline Live Preview'],
    tag: 'Experience Builder · Six-Step Workflow',
    screenshotSrc: '/walkthrough/experience-builder.webp',
    screenshotAlt:
      'Gamiflow Experience Builder showing the six-step header, Built-in Catalog with 38 searchable formats across Classic, Skill, Luck, Interactive, Scheduled, and Community categories, and live Beat the Morning Rush preview',
    screenshotCaption:
      'Sample workspace: Six-step Experience Builder configuring Beat the Morning Rush (provisional W13D capture).',
    imageWidth: 1360,
    imageHeight: 850,
  },
  {
    id: 'studio',
    name: 'Game Studio',
    title: 'Customize reusable games with built-in theme packs',
    description:
      'Tailor rules, palettes, and artwork across supported Game Studio formats (availability varies by plan). Start with curated built-in packs — like Roast & Bloom Café — that don’t count against upload storage, then reuse saved versions across campaigns.',
    metrics: ['Reusable Studio Formats', '0 MB Built-In Packs', 'Saved Versions'],
    tag: 'Game Studio · Sample Workspace',
    screenshotSrc: '/walkthrough/game-studio.webp',
    screenshotAlt:
      'Gamiflow Game Studio editing Morning Rush — Espresso Tap with the Roast & Bloom Café curated theme pack applied, espresso backdrop, latte-art cup target, and editorial typography',
    screenshotCaption:
      'Sample workspace: Game Studio applying the built-in Roast & Bloom Café look to Tap Reaction (provisional W13D capture).',
    imageWidth: 1360,
    imageHeight: 850,
  },
  {
    id: 'player',
    name: 'Participant Experience',
    title: 'Fast, branded mobile play with zero app downloads',
    description:
      'Customers scan a counter QR code or open an embedded game straight in their mobile browser. Clear instructions, responsive controls, and instant feedback carry participants smoothly from gameplay to their eligible reward outcome.',
    metrics: ['Mobile-First Browser Play', 'QR & Website Embeds', 'No App Required'],
    tag: 'Participant Player · Mobile View',
    screenshotSrc: '/walkthrough/participant-mobile.webp',
    screenshotAlt:
      'Mobile browser player screen showing Beat the Morning Rush with Tap Challenge badge, brief gameplay instructions, and Start Pouring call to action',
    screenshotCaption:
      'Sample workspace: Mobile player screen for Beat the Morning Rush (provisional W13D capture pending branded gameplay parity recapture).',
    imageWidth: 520,
    imageHeight: 1125,
    isMobileFrame: true,
  },
  {
    id: 'rewards',
    name: 'Rewards & Redemption',
    title: 'Reusable offers, local stock & managed counter checks',
    description:
      'Create a reward once and manage shared or location-specific availability across physical and digital activations. Use Gamiflow-managed vouchers (verified by staff at the counter) or imported external POS coupon codes from CSV (redeemed in your own checkout).',
    metrics: ['Managed & Imported Codes', 'Activation Availability', 'Staff Verification'],
    tag: 'Rewards & Fulfillment · Sample Workspace',
    screenshotSrc: '/walkthrough/rewards-catalog.webp',
    screenshotAlt:
      'Gamiflow Rewards catalog for Roast & Bloom Café showing Complimentary Espresso, 20% Off Whole Beans, and Morning Pastry Perk with code source badges, activation coverage, and stock status',
    screenshotCaption:
      'Sample workspace: Rewards catalog distinguishing Gamiflow-managed vouchers from imported POS codes (provisional W13D capture).',
    imageWidth: 1360,
    imageHeight: 850,
    supportingEvidence: {
      label: 'Counter verification',
      caption: 'Authorized staff verify Gamiflow-managed claim codes and track masked redemption history to prevent reuse. External POS codes are redeemed in your own checkout.',
      src: '/walkthrough/staff-redemption.webp',
      alt: 'Gamiflow Counter Redemption screen showing claim code lookup for Gamiflow-managed codes and masked recent workspace redemptions for Roast & Bloom Café',
      width: 1192,
      height: 700,
    },
  },
  {
    id: 'activations',
    name: 'Activations',
    title: 'Connect physical locations & permanent QR touchpoints',
    description:
      'Organize stores, kiosks, events, and online channels as Activations. Each QR code and short link remains permanent while active: switch which live experience it launches anytime without reprinting existing QR signs (your printed artwork stays the same; only the linked experience changes).',
    metrics: ['Permanent QR & Links', 'Print-Ready Posters', 'Authorized Embeds'],
    tag: 'Activations & Touchpoints · Sample Workspace',
    screenshotSrc: '/walkthrough/activations-touchpoints.webp',
    screenshotAlt:
      'Gamiflow Activation detail for Downtown Flagship Café showing live Beat the Morning Rush experience, Pastry Case Display and Espresso Bar Counter QR touchpoints, copy link, download QR, and poster actions',
    screenshotCaption:
      'Sample workspace: Downtown Flagship Café managing permanent QR touchpoints (local non-production codes; provisional W13D capture).',
    imageWidth: 1192,
    imageHeight: 740,
  },
];

const INTEGRITY_CONTROLS = [
  {
    title: 'Optional bot protection',
    body: 'Add Turnstile verification on participant form submissions and security-sensitive flows where configured.',
  },
  {
    title: 'Configured participation rules',
    body: 'Apply attempt limits, timing bounds, staff visit codes, and server-graded quizzes on supported formats.',
  },
  {
    title: 'Responsible reward fulfillment',
    body: 'Managed vouchers track status (ready, redeemed, expired), enforce claim windows, and verify the issuing activation.',
  },
  {
    title: 'Consent & retention controls',
    body: 'Keep required service consent separate from optional marketing opt-in, with configurable 30–365 day anonymization.',
  },
] as const;

const CaseStudy = () => {
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeData = PRODUCT_WORKFLOW_TABS[activeStudyIndex];

  return (
    <section id="product-walkthrough" className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <div className="gf-container">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[760px] mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              Inside the Gamiflow Platform
            </span>
          </div>
          <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,48px)]">
            See Gamiflow in action
          </h2>
          <p className="mt-4 mb-0 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#334155]">
            Explore how teams create branded games, organize rewards, and verify redemptions across physical and digital channels. Product views below use sample Roast &amp; Bloom Café workspace data.
          </p>
        </div>

        {/* Interactive Six-Tab Product Showcase */}
        <div
          role="tablist"
          aria-label="Product workflow views"
          className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 overflow-x-auto pb-2 sm:pb-0 mb-7 -mx-1 px-1"
        >
          {PRODUCT_WORKFLOW_TABS.map((item, index) => {
            const isActive = index === activeStudyIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`product-tab-${item.id}`}
                onClick={() => setActiveStudyIndex(index)}
                className={`shrink-0 rounded-full px-3.5 min-h-[40px] text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                    : 'bg-white text-[#1E293B] border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Responsive 2-Column Active Product Proof Card */}
        <motion.div
          key={activeData.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-[24px] border border-[#BFDBFE]/80 shadow-[0_14px_40px_rgba(37,99,235,0.08)] p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-10 items-center"
        >
          <figure className="m-0 w-full flex flex-col items-center">
            {activeData.isMobileFrame ? (
              <div className="w-full max-w-[235px] sm:max-w-[250px] rounded-[26px] overflow-hidden border-[6px] border-[#0F172A] bg-[#0F172A] shadow-[0_18px_40px_rgba(15,23,42,0.22)]">
                <img
                  src={activeData.screenshotSrc}
                  width={activeData.imageWidth}
                  height={activeData.imageHeight}
                  loading="lazy"
                  decoding="async"
                  alt={activeData.screenshotAlt}
                  className="block w-full h-auto"
                />
              </div>
            ) : (
              <div className="w-full rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
                <img
                  src={activeData.screenshotSrc}
                  width={activeData.imageWidth}
                  height={activeData.imageHeight}
                  loading="lazy"
                  decoding="async"
                  alt={activeData.screenshotAlt}
                  className="block w-full h-auto max-h-[520px] object-contain object-top mx-auto"
                />
              </div>
            )}
            <figcaption className="mt-2.5 text-[12px] text-[#475569] leading-[1.45] text-center lg:text-start w-full">
              {activeData.screenshotCaption}
            </figcaption>
          </figure>

          <div className="flex flex-col items-start">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              {activeData.tag}
            </span>
            <h3 className="mt-2 mb-3 text-[24px] sm:text-[30px] font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.18]">
              {activeData.title}
            </h3>
            <p className="m-0 text-[15px] sm:text-[15.5px] leading-[1.65] text-[#334155]">
              {activeData.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {activeData.metrics.map((metric) => (
                <span
                  key={metric}
                  className="inline-flex items-center rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1E3A8A] whitespace-nowrap"
                >
                  {metric}
                </span>
              ))}
            </div>
            {activeData.supportingEvidence && (
              <div className="mt-6 w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-3.5 items-center">
                <div className="rounded-lg overflow-hidden border border-[#E2E8F0] bg-white">
                  <img
                    src={activeData.supportingEvidence.src}
                    width={activeData.supportingEvidence.width}
                    height={activeData.supportingEvidence.height}
                    loading="lazy"
                    decoding="async"
                    alt={activeData.supportingEvidence.alt}
                    className="block w-full h-auto"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D4ED8]">
                    {activeData.supportingEvidence.label}
                  </div>
                  <p className="m-0 mt-1 text-[12.5px] leading-[1.45] text-[#475569]">
                    {activeData.supportingEvidence.caption}
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Honest Campaign Integrity & Governance Summary */}
        <div className="mt-8 rounded-[22px] bg-white/90 border border-[#BFDBFE] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                Campaign Integrity &amp; Participant Controls
              </span>
              <h3 className="m-0 mt-1 text-[18px] sm:text-[20px] font-bold text-[#0F172A]">
                Built-in technical guardrails configurable per experience
              </h3>
            </div>
            <a
              href="/security"
              className="text-[13px] font-semibold text-[#1D4ED8] hover:underline no-underline"
            >
              Read security overview →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INTEGRITY_CONTROLS.map((ctrl) => (
              <div
                key={ctrl.title}
                className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col gap-1.5"
              >
                <h4 className="m-0 text-[14px] font-bold text-[#0F172A]">{ctrl.title}</h4>
                <p className="m-0 text-[13px] leading-[1.5] text-[#475569]">{ctrl.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
