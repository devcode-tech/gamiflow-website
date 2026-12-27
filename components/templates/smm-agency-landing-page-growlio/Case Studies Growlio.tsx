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
}

const PRODUCT_WORKFLOW_TABS: ReadonlyArray<ProductWorkflowTab> = [
  {
    id: 'studio',
    name: '1. Game Studio',
    title: 'Customize games, visuals & audio without coding',
    description:
      'Build and save reusable branded games from 18 Game Studio formats (alongside 20 additional formats configured directly inside Experience Builder, 38 total). Customize mechanics, object sprites, layered backdrops, particle bursts, audio cues, and all 8 participant screens.',
    metrics: ['18 Studio Formats', '38 Total Formats', 'Saved Game Presets'],
    tag: 'Game Studio · Sample Workspace',
    screenshotSrc: '/walkthrough/game-studio.webp',
    screenshotAlt:
      'Gamiflow Game Studio showing compact icon rail, Rules, Style, and Assets inspector tabs, Forno Viva Pizzeria theme pack, and live mobile preview for Forno Oven Rush',
    screenshotCaption:
      'Example campaign: Game Studio customizing Forno Oven Rush with a compact icon rail, tabbed inspector, and live mobile preview.',
  },
  {
    id: 'forms',
    name: '2. Form Builder',
    title: 'Reusable forms, conditional rules & pinned versions',
    description:
      'Build reusable lead and preference forms with multi-column sections, smart show/hide rules, field validation, and separate service or marketing consent. Include text, email, phone, URL, number, postal, dropdown, radio, checkbox, multi-select, date/time, terms, signature, and color fields.',
    metrics: ['Multi-Column Grids', 'Show / Hide Rules', 'Before & Compatible After Flows'],
    tag: 'Form Builder · Sample Workspace',
    screenshotSrc: '/walkthrough/form-builder.webp',
    screenshotAlt:
      'Gamiflow Form Builder showing Copper Kettle Feedback Form with translated field palette, live editing canvas, and theme color settings',
    screenshotCaption:
      'Example campaign: Reusable Form Builder configuring Copper Kettle Feedback Form with live preview and brand styling.',
  },
  {
    id: 'brand',
    name: '3. Assets, Brand & Themes',
    title: 'Shared asset library, brand kits & light/dark themes',
    description:
      'Organize workspace logos, gameplay sprites, and backdrops in Assets & Library alongside read-only built-in theme packs (0 MB upload quota). Pair them with one Workspace Brand Kit and Reusable Themes so campaigns stay consistent while published releases remain safely locked.',
    metrics: ['Assets & Library', '0 MB Built-in Packs', 'Light & Dark Themes'],
    tag: 'Assets & Brand · Sample Workspace',
    screenshotSrc: '/walkthrough/brand-kits.webp',
    screenshotAlt:
      'Gamiflow Assets & Library showing Collections rail, 0 MB built-in Theme Packs, compatible Catch Drop sprites, and Alpha, Dark, and Light transparency preview inspector',
    screenshotCaption:
      'Example campaign: Shared Assets & Library with Collections rail, 0 MB built-in theme packs, and transparency preview inspector.',
  },
  {
    id: 'experience',
    name: '4. Experience Builder',
    title: 'Compose game, forms, rewards & player surface',
    description:
      'Step through Game, Appearance, Flow & Rewards, Activations & Touchpoints, and Review & Publish across all 38 selectable formats. Pair optional before-play forms with any format, or add after-play forms on supported formats (Tap Reaction, Brand Quiz, Personality Test, Product Finder, Swipe It, Poll & Battle, Advent Calendar, and Social & Contest Hub).',
    metrics: ['Modern & Classic Player', '4 Surface Modes', 'Locked Releases'],
    tag: 'Experience Builder · Sample Workspace',
    screenshotSrc: '/walkthrough/experience-builder.webp',
    screenshotAlt:
      'Gamiflow Experience Builder Appearance step showing player style, backdrop scrim, display surface modes, and live phone preview',
    screenshotCaption:
      'Sample workspace: Experience Builder configuring Display Surface, Backdrop Scrim, and live participant frame.',
  },
  {
    id: 'activations',
    name: '5. QR, Links & Embeds',
    title: 'One live Experience per location — permanent touchpoints',
    description:
      'Assign each store or digital channel its live Experience. Permanent QR codes, shareable direct links, custom player domains, and approved website embeds update automatically without reprinting signage.',
    metrics: ['Permanent QR Codes', 'Custom Player Domains', 'Approved Embeds'],
    tag: 'Activations & Touchpoints · Sample Workspace',
    screenshotSrc: '/walkthrough/activations-touchpoints.webp',
    screenshotAlt:
      'Gamiflow Activation detail for Downtown Store showing QR touchpoint, download controls, and approved website embed origins',
    screenshotCaption:
      'Sample workspace: Downtown Store location managing permanent QR touchpoints and origin-locked website embeds.',
  },
  {
    id: 'rewards',
    name: '6. Rewards & Activations',
    title: 'Per-activation coupon stock & Gamiflow vouchers',
    description:
      'Run Gamiflow-generated single-use vouchers alongside imported POS coupon CSV batches per activation. Map duplicate names safely, cap issuance limits, pause supply per activation, and deliver downloadable coupon cards with recovery links.',
    metrics: ['Imported POS CSVs', 'Managed Vouchers', 'Per-Activation Caps'],
    tag: 'Rewards & Activations · Sample Workspace',
    screenshotSrc: '/walkthrough/per-location-rewards.webp',
    screenshotAlt:
      'Gamiflow Rewards catalog filtered to Copper Kettle showing Your existing codes and Gamiflow-generated vouchers with the Activations column and +1 more coverage popover',
    screenshotCaption:
      'Example campaign: Rewards catalog showing activation names, coverage counts, stock health, and imported vs generated codes.',
  },
  {
    id: 'redemption',
    name: '7. Staff Redemption',
    title: 'Single-use claim verification & activation protection',
    description:
      'Counter staff verify claim codes in seconds with single-use protection and automatic activation checks that prevent redemptions at the wrong store — paired with live redemption history.',
    metrics: ['Instant Claim Lookup', 'Single-Use Protection', 'Activation Validation'],
    tag: 'Counter Redemption · Sample Workspace',
    screenshotSrc: '/walkthrough/staff-redemption.webp',
    screenshotAlt:
      'Gamiflow Counter Redemption screen showing validated claim code GF-7K9M-2P4X for Downtown Store with single-use confirmation',
    screenshotCaption:
      'Sample workspace: Counter Redemption validating an activation-bound voucher before single-use confirmation.',
  },
];

const INTEGRITY_CONTROLS = [
  {
    title: 'Optional bot protection',
    body: 'Enable Turnstile verification on participant form submissions and security-sensitive flows.',
  },
  {
    title: 'Configured participation rules',
    body: 'Enforce server-checked attempt limits, timing bounds, staff visit codes, and server-graded quizzes.',
  },
  {
    title: 'Single-use reward protection',
    body: 'Claim and visit codes support single-use verification and automatic activation checks.',
  },
  {
    title: 'Consent & retention controls',
    body: 'Separate required service consent from opt-in marketing consent plus configurable 30–365 day anonymization.',
  },
] as const;

const AUDIENCE_LABELS = [
  'RETAIL STORES',
  'RESTAURANTS & CAFES',
  'ECOMMERCE',
  'CONTENT CREATORS',
  'LIVE STREAMERS',
  'NEWSLETTERS',
  'AGENCIES',
  'EVENTS & EXPOS',
  'SAAS & DIGITAL',
];

const CaseStudy = () => {
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeData = PRODUCT_WORKFLOW_TABS[activeStudyIndex];

  return (
    <section id="product-walkthrough" className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <style>{`
        @keyframes gfMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .gf-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: gfMarquee 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .gf-marquee-track {
            animation: none;
          }
        }
      `}</style>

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
            Explore real workflows from Gamiflow using example campaigns for Roast &amp; Bloom Café — from customizing a branded game to verifying rewards at the counter.
          </p>
        </div>

        {/* Interactive 7-Step Product Tabs */}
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
                className={`shrink-0 rounded-full px-4 min-h-[42px] text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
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
          <figure className="m-0 w-full">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] shadow-sm">
              <img
                src={activeData.screenshotSrc}
                width={1360}
                height={840}
                loading="lazy"
                decoding="async"
                alt={activeData.screenshotAlt}
                className="block w-full h-auto"
              />
            </div>
            <figcaption className="mt-2.5 text-[12px] text-[#475569] leading-[1.45]">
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

        {/* Audience Marquee Strip */}
        <div className="mt-8 rounded-2xl bg-white/80 border border-[#BFDBFE]/80 overflow-hidden py-4">
          <div className="gf-marquee-track gap-10 px-6">
            {[...AUDIENCE_LABELS, ...AUDIENCE_LABELS].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="text-[14px] sm:text-[15px] font-bold tracking-[0.04em] text-[#1D4ED8] whitespace-nowrap"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
