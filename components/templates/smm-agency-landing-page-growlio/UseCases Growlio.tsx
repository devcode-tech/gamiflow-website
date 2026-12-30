'use client';

import React, { useState } from 'react';

interface PrimaryUseCase {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly headline: string;
  readonly problem: string;
  readonly configuration: string;
  readonly channel: string;
  readonly reward: string;
  readonly outcome: string;
  readonly sampleGame: string;
  readonly tags: ReadonlyArray<string>;
}

const PRIMARY_USE_CASES: ReadonlyArray<PrimaryUseCase> = [
  {
    id: 'retail',
    title: 'Retail & Physical Stores',
    badge: 'Primary Segment · Retail',
    headline: 'Turn checkout queues and store displays into interactive touchpoints.',
    problem:
      'Shoppers often overlook static counter flyers, and printed promotions are costly to reprint every time an offer changes.',
    configuration:
      'Catch Drop or Spin Wheel styled with your Workspace Brand Kit and an optional short before-play signup form.',
    channel:
      'Permanent countertop, window, or receipt QR codes mapped to each store Activation.',
    reward:
      'Branch-scoped POS coupon codes or Gamiflow-managed vouchers verified by staff with single-use counter locking.',
    outcome:
      'Give waiting shoppers a branded interaction while swapping live campaigns without replacing printed signage.',
    sampleGame: 'Storefront Spin & Win',
    tags: ['In-store QR', 'Branch inventory', 'Staff redemption', 'No reprinting'],
  },
  {
    id: 'hospitality',
    title: 'Restaurants & Cafés',
    badge: 'Primary Segment · Hospitality',
    headline: 'Keep guests engaged while orders are prepared and encourage return visits.',
    problem:
      'Table tents and printed menus rarely prompt repeat visits or capture guest preferences cleanly across branches.',
    configuration:
      'Tap Reaction or Scratch Card with custom food/drink sprites, light/dark themes, and optional feedback fields.',
    channel:
      'Tabletop QR stands, takeaway packaging inserts, or receipt links assigned per café location.',
    reward:
      'Free add-on vouchers or next-visit discount codes capped per branch with automatic expiry dates.',
    outcome:
      'Make wait time memorable and bring guests back to the counter with trackable single-use vouchers.',
    sampleGame: 'Roast & Bloom Table Rush',
    tags: ['Table QR', 'Free add-on vouchers', 'Per-location caps', 'Repeat visits'],
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce & Online Stores',
    badge: 'Primary Segment · Ecommerce',
    headline: 'Embed playable discovery and post-purchase rewards right on your storefront.',
    problem:
      'Generic popup banners feel repetitive and share the same static discount code across every visitor.',
    configuration:
      'Product Finder, Scratch Card, or Brand Quiz with conditional before/after forms and separate marketing opt-in consent.',
    channel:
      'Origin-locked <gamiflow-player> website embeds on landing pages or post-purchase Thank You pages.',
    reward:
      'Unique imported ecommerce coupon CSV batches matched to your checkout system with automatic duplicate skipping.',
    outcome:
      'Guide shoppers to matching products or reward completed orders with unique single-use checkout codes.',
    sampleGame: 'Post-Purchase Scratch Card',
    tags: ['Website embeds', 'Unique CSV codes', 'Product discovery', 'Consent forms'],
  },
  {
    id: 'agencies',
    title: 'Marketing Agencies',
    badge: 'Primary Segment · Agencies',
    headline: 'Launch repeatable branded campaigns for clients without custom game engineering.',
    problem:
      'Bespoke HTML5 campaign builds take weeks of developer time and are difficult to reuse across multiple client locations.',
    configuration:
      'Reusable Game Studio presets, saved visual themes, and version-pinned forms customized per client campaign.',
    channel:
      'Multi-location Activations spanning event QR codes, shareable links, custom player domains, and client site embeds.',
    reward:
      'Client-supplied POS code imports or Gamiflow-managed vouchers with per-location analytics and CSV exports.',
    outcome:
      'Deliver playable omni-channel client activations faster while retaining full control over branding and reporting.',
    sampleGame: 'Multi-Branch Brand Activation',
    tags: ['Reusable presets', 'Multi-location', 'Client branding', 'CSV reporting'],
  },
];

const SECONDARY_WORKFLOWS = [
  {
    title: 'Events & Trade Shows',
    channel: 'Booth QR signage & direct links',
    summary:
      'Engage booth visitors with quick reflex or trivia games (Tap Reaction, Brand Quiz, Social & Contest Hub) and issue instant booth perks.',
  },
  {
    title: 'SaaS & Digital Products',
    channel: 'Origin-locked site & onboarding embeds',
    summary:
      'Run interactive Product Finder quizzes or Poll & Battle experiences on landing pages to qualify interest with consent-aware forms.',
  },
  {
    title: 'Newsletters & Publishers',
    channel: 'Shareable direct edition links',
    summary:
      'Give sponsor placements an interactive challenge (Brand Quiz, Guess Word, Flip Match) with unique partner discount codes.',
  },
  {
    title: 'Content Creators',
    channel: 'Bio & video description links',
    summary:
      'Turn passive viewers into active participants using shareable mobile browser games and sponsor coupon drops.',
  },
  {
    title: 'Live Streamers',
    channel: 'Pinned live chat links',
    summary:
      'Share zero-install browser mini-games during streams so viewers can play, vote in Poll & Battle, and claim sponsor perks.',
  },
] as const;

const UseCases = () => {
  const [activeTab, setActiveTab] = useState(0);
  const active = PRIMARY_USE_CASES[activeTab];

  return (
    <section id="use-cases" className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <div className="gf-container">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[740px] mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#1D4ED8]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              Use Cases &amp; Example Workflows
            </span>
          </div>
          <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,50px)]">
            Built for physical venues, online stores, and agencies.
          </h2>
          <p className="mt-4 mb-0 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#334155]">
            Explore illustrative campaign workflows showing how teams pair game formats, distribution channels, and rewards.
          </p>
        </div>

        {/* Primary Segment Tabs */}
        <div
          role="tablist"
          aria-label="Primary customer segments"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-7"
        >
          {PRIMARY_USE_CASES.map((uc, idx) => {
            const selected = activeTab === idx;
            return (
              <button
                key={uc.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(idx)}
                className={`rounded-full px-5 min-h-[44px] text-[14px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  selected
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-[0_6px_16px_rgba(37,99,235,0.24)]'
                    : 'bg-white text-[#1E293B] border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
                }`}
              >
                {uc.title}
              </button>
            );
          })}
        </div>

        {/* Active Primary Workflow Card */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 lg:p-10 border border-[#BFDBFE] shadow-[0_16px_44px_rgba(37,99,235,0.08)] grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                {active.badge}
              </span>
              <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569]">
                Example Workflow (Illustrative)
              </span>
            </div>

            <h3 className="m-0 font-bold text-[24px] sm:text-[32px] leading-[1.18] tracking-[-0.02em] text-[#0F172A]">
              {active.headline}
            </h3>

            <dl className="m-0 mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">Problem</dt>
                <dd className="m-0 mt-1 text-[13.5px] leading-[1.5] text-[#334155]">{active.problem}</dd>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">Experience Setup</dt>
                <dd className="m-0 mt-1 text-[13.5px] leading-[1.5] text-[#334155]">{active.configuration}</dd>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">Distribution Channel</dt>
                <dd className="m-0 mt-1 text-[13.5px] leading-[1.5] text-[#334155]">{active.channel}</dd>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">Reward &amp; Redemption</dt>
                <dd className="m-0 mt-1 text-[13.5px] leading-[1.5] text-[#334155]">{active.reward}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2 pt-1">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[12px] font-semibold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE]/70 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] bg-gradient-to-br from-[#1D4ED8] to-[#2563EB] p-6 sm:p-7 text-white flex flex-col gap-4 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#DBEAFE]">
                Example Configuration
              </span>
              <span className="rounded-full bg-white/15 px-3 py-0.5 text-[10.5px] font-semibold">
                Illustrative
              </span>
            </div>

            <div className="rounded-2xl bg-white/12 border border-white/15 p-4">
              <div className="text-[12px] text-[#DBEAFE]">Sample Experience</div>
              <div className="mt-1 text-[20px] font-extrabold text-white leading-snug">
                {active.sampleGame}
              </div>
            </div>

            <div>
              <div className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#DBEAFE] mb-1">
                Intended Outcome
              </div>
              <p className="m-0 text-[14px] leading-[1.55] text-white/95">
                {active.outcome}
              </p>
            </div>

            <a
              href="#game-preview"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-white hover:bg-[#EFF6FF] text-[#1D4ED8] text-[13.5px] font-bold min-h-[42px] px-5 no-underline transition-colors"
            >
              Try interactive demos ↑
            </a>
          </div>
        </div>

        {/* Secondary Segments (Compact Non-Overwhelming Strip) */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="m-0 text-[18px] sm:text-[20px] font-bold text-[#0F172A]">
              Additional supported workflows
            </h3>
            <span className="text-[13px] text-[#475569]">
              Events, SaaS, publishers, creators &amp; live communities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SECONDARY_WORKFLOWS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/90 border border-[#BFDBFE]/80 p-4 flex flex-col gap-2"
              >
                <div className="text-[14.5px] font-bold text-[#0F172A]">{item.title}</div>
                <div className="text-[11.5px] font-semibold text-[#1D4ED8]">{item.channel}</div>
                <p className="m-0 text-[13px] leading-[1.5] text-[#475569]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
