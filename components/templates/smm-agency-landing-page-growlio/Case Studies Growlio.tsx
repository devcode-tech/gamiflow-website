'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const CUSTOMER_JOURNEY_DATA = [
  {
    name: '1. Games',
    logo: '40 Formats · 6 Collections',
    description:
      'Start from Core Classics & Arcade, Pastel Skill, Pastel Luck, Interactive Discovery, Advent Calendar, or Social & Contest Hub — no game coding required.',
    metrics: ['40 Formats', '6 Collections', 'Reusable Presets'],
    tag: 'Step 01 • Games',
  },
  {
    name: '2. Experience Builder',
    logo: 'Customize & Reuse',
    description:
      'Configure gameplay, Brand Kit themes, optional before/after forms with consent fields, and immutable published versions in the Experience Builder.',
    metrics: ['Saved Game Configs', 'Reusable Themes', 'Versioned Forms'],
    tag: 'Step 02 • Experience Builder',
    screenshotSrc: '/walkthrough/experience-builder.png',
    screenshotAlt: 'Gamiflow Experience Builder showing Tap Reaction selected with visual treatments and live preview',
    screenshotCaption: 'Experience Builder with game format selection, visual treatment options, and live draft preview.',
  },
  {
    name: '3. Activations',
    logo: 'Locations & Touchpoints',
    description:
      'One Experience can run at multiple locations, and each location has one live Experience. QR codes, direct links, and website embeds inherit that assignment automatically.',
    metrics: ['1 Live Per Location', 'Inherited Touchpoints', 'Permanent QR'],
    tag: 'Step 03 • Activations',
    screenshotSrc: '/walkthrough/activations-touchpoints.png',
    screenshotAlt: 'Two locations (Downtown Store and North Mall Store) assigned to one Experience with active QR placements',
    screenshotCaption: 'One Experience assigned across two locations (Downtown Store and North Mall Store) with permanent QR placements.',
  },
  {
    name: '4. Rewards',
    logo: 'Per-Location Stock',
    description:
      'Import coupon CSV batches per location, set issuance limits, pause supply by branch, and publish updates without breaking printed QR materials.',
    metrics: ['Branch CSV Batches', 'Issuance Limits', 'Pause By Branch'],
    tag: 'Step 04 • Per-Location Rewards',
    screenshotSrc: '/walkthrough/per-location-rewards.png',
    screenshotAlt: 'Rewards overview showing separate imported POS and managed voucher stock per location',
    screenshotCaption: 'Rewards overview separating imported POS stock and managed vouchers per branch.',
  },
  {
    name: '5. Redemption',
    logo: 'Staff Verification & Reports',
    description:
      'Verify claim codes in-store with SHA-256 lookup and single-use locking (wrong branch rejected), then filter funnel and reward reports by Activation or Touchpoint.',
    metrics: ['Single-Use Locking', 'Wrong Branch Check', 'CSV Export'],
    tag: 'Step 05 • Staff Redemption',
  },
];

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

const WORKFLOW_ROWS = [
  'Games & Library',
  'Experience Builder',
  'Activations (1 Live / Location)',
  'Inherited Touchpoints (QR · Link · Embed)',
  'Per-Location Rewards & Staff Redemption',
];

const CaseStudy = () => {
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeData = CUSTOMER_JOURNEY_DATA[activeStudyIndex];

  return (
    <section className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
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
        <div className="flex flex-col items-center text-center max-w-[740px] mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              From Passive to Playable
            </span>
          </div>
          <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,48px)]">
            One experience, multiple touchpoints.
          </h2>
          <p className="mt-4 mb-0 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#334155]">
            Turn QR codes at retail counters, embedded checkout games, and creator links into rewarding experiences.
          </p>
        </div>

        {/* Interactive Step Tabs */}
        <div
          role="tablist"
          aria-label="Product workflow steps"
          className="flex flex-wrap justify-center gap-2 mb-7"
        >
          {CUSTOMER_JOURNEY_DATA.map((item, index) => {
            const isActive = index === activeStudyIndex;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStudyIndex(index)}
                className={`rounded-full px-4 min-h-[42px] text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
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

        {/* Responsive 2-Column Active Card */}
        <motion.div
          key={activeStudyIndex}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-[24px] border border-[#BFDBFE]/80 shadow-[0_14px_40px_rgba(37,99,235,0.08)] p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-10 items-center"
        >
          {/* Visual / Real Walkthrough Screenshot */}
          {activeData.screenshotSrc ? (
            <figure className="m-0 w-full">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                <img
                  src={activeData.screenshotSrc}
                  alt={activeData.screenshotAlt}
                  className="block w-full h-auto"
                />
              </div>
              <figcaption className="mt-2.5 text-[12.5px] text-[#475569] leading-[1.45]">
                {activeData.screenshotCaption}
              </figcaption>
            </figure>
          ) : (
            <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-6 sm:p-8 text-white flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#93C5FD]">
                  {activeData.tag}
                </span>
                <span className="text-[11px] font-semibold bg-white/15 px-3 py-1 rounded-full">
                  App Workflow
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                {WORKFLOW_ROWS.map((row, idx) => {
                  const isCurrent = idx === activeStudyIndex;
                  return (
                    <div
                      key={row}
                      className={`px-4 py-3 rounded-xl text-[13.5px] sm:text-[14px] flex items-center justify-between gap-3 ${
                        isCurrent
                          ? 'bg-white text-[#0F172A] font-bold'
                          : 'bg-white/10 text-[#E2E8F0] font-medium'
                      }`}
                    >
                      <span>{row}</span>
                      {isCurrent && (
                        <span className="text-[10.5px] font-extrabold tracking-wide text-[#1D4ED8] shrink-0">
                          ACTIVE
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Copy Column */}
          <div className="flex flex-col items-start">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              {activeData.tag}
            </span>
            <h3 className="mt-2 mb-3 text-[26px] sm:text-[32px] font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.15]">
              {activeData.logo}
            </h3>
            <p className="m-0 text-[15.5px] leading-[1.65] text-[#334155]">
              {activeData.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {activeData.metrics.map((metric) => (
                <span
                  key={metric}
                  className="inline-flex items-center rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3.5 py-1.5 text-[13px] font-semibold text-[#1E3A8A] whitespace-nowrap"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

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
