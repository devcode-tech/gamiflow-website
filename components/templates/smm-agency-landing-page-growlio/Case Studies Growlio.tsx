'use client';

import React, { useEffect, useRef, useState } from 'react';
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
      'Review game starts, completions, issued vouchers, and Gamiflow-managed redemptions side by side. Daily trends, live activation status, and full-width QR touchpoint reporting keep multi-location campaigns clear at a glance.',
    metrics: ['Daily or Real-Time Rollup', 'Channel Overview', 'Touchpoint Reporting'],
    tag: 'Workspace Dashboard · Sample Workspace',
    screenshotSrc: '/walkthrough/dashboard-showcase.webp',
    screenshotAlt:
      'Gamiflow merchant dashboard for Roast & Bloom Café showing 186 game starts, 159 completed games, 159 vouchers issued, 53 Gamiflow coupon redemptions, the Games Completed daily bar chart, and sidebar play count (demo workspace grant)',
    screenshotCaption:
      'Sample workspace: Roast & Bloom Café dashboard (illustrative sample data; the Unlimited sidebar label reflects a demo workspace grant — published plan limits vary by plan).',
    imageWidth: 1440,
    imageHeight: 900,
  },
  {
    id: 'experience',
    name: 'Experience Builder',
    title: 'Six guided steps from game choice to publish',
    description:
      'Build campaigns across six clear steps: Game, Appearance, Flow, Activations, Rewards, and Review. Pick a saved workspace game or browse built-in formats (available formats vary by plan) while previewing the experience alongside your settings.',
    metrics: ['6 Builder Steps', 'Saved & Built-In Games', 'Inline Live Preview'],
    tag: 'Experience Builder · Six-Step Workflow',
    screenshotSrc: '/walkthrough/experience-builder.webp',
    screenshotAlt:
      'Gamiflow Experience Builder configuring Summer Fruit Slice with the six-step header, full 38-game Built-in Catalog picker, and live Slice It preview for Downtown Roastery Flagship',
    screenshotCaption:
      'Sample workspace: Six-step Experience Builder configuring Summer Fruit Slice (Slice It) across the 38-format catalog (illustrative sample data).',
    imageWidth: 1440,
    imageHeight: 828,
  },
  {
    id: 'studio',
    name: 'Game Studio',
    title: 'Customize reusable games with built-in theme packs',
    description:
      'Tailor rules, visual fidelity, palettes, and artwork across supported Game Studio formats (availability varies by plan). Start from built-in 0 MB theme packs, then save reusable versions to launch across campaigns.',
    metrics: ['Reusable Studio Formats', '0 MB Built-In Packs', 'Saved Versions'],
    tag: 'Game Studio · Sample Workspace',
    screenshotSrc: '/walkthrough/game-studio.webp',
    screenshotAlt:
      'Gamiflow Game Studio displaying Solstice Morning Dash (Lane Dash) with sunset palm-tree road artwork, car and coin sprites, Smooth Motion visual fidelity profile, and gameplay controls',
    screenshotCaption:
      'Sample workspace: Saved Game Studio configuration for Solstice Morning Dash using Lane Dash (illustrative sample data).',
    imageWidth: 1440,
    imageHeight: 828,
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
      'Live mobile browser gameplay for Summer Fruit Slice (Slice It) at Downtown Roastery Flagship showing the wood cutting-board stage, fruit and bomb targets, slice counter, and Start Slice It button',
    screenshotCaption:
      'Sample workspace: Published mobile gameplay for Summer Fruit Slice (Slice It) launched via counter QR (illustrative sample data).',
    imageWidth: 540,
    imageHeight: 1169,
    isMobileFrame: true,
  },
  {
    id: 'rewards',
    name: 'Rewards & Redemption',
    title: 'Reusable offers, local stock & managed counter checks',
    description:
      'Create a reward once and manage shared or location-specific availability across physical and digital activations. Use Gamiflow-generated vouchers (verified by staff at the counter) or imported external POS coupon codes from CSV (redeemed in your own checkout).',
    metrics: ['Managed & Imported Codes', 'Activation Availability', 'Staff Verification'],
    tag: 'Rewards & Fulfillment · Sample Workspace',
    screenshotSrc: '/walkthrough/rewards-catalog.webp',
    screenshotAlt:
      'Gamiflow Rewards catalog for Roast & Bloom Café showing 3 active rewards, 80 available imported codes, 0 needing attention, 54 counter redeemed, and Ready stock badges across Gamiflow-generated and imported codes',
    screenshotCaption:
      'Sample workspace: Rewards catalog distinguishing Gamiflow-generated codes from imported POS codes (illustrative sample data).',
    imageWidth: 1440,
    imageHeight: 760,
    supportingEvidence: {
      label: 'Counter verification',
      caption: 'Authorized staff verify Gamiflow-generated claim codes and track masked redemption history to prevent reuse. External POS codes are redeemed in your own checkout.',
      src: '/walkthrough/staff-redemption.webp',
      alt: 'Gamiflow Counter Redemption verification card showing a masked synthetic claim code for Complimentary Espresso marked Valid & Ready to Redeem at Downtown Flagship Café',
      width: 1150,
      height: 510,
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
      'Gamiflow Activation detail for Downtown Flagship Café showing live Beat the Morning Rush experience plus Pastry Case Display and Espresso Bar Counter permanent QR touchpoint cards with share, preview, download, and poster actions',
    screenshotCaption:
      'Sample workspace: Downtown Flagship Café managing permanent QR touchpoints (QR images and short codes masked for publication).',
    imageWidth: 1440,
    imageHeight: 810,
  },
];

const INTEGRITY_CONTROLS = [
  {
    title: 'Built-in bot protection',
    body: 'Help protect your campaigns from automated abuse with participant security verification and server-side validation.',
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
    body: 'Keep required service consent separate from optional marketing opt-in, with plan-governed retention and in-place redaction of expired form submissions.',
  },
] as const;

const CaseStudy = () => {
  // Default to Experience Builder as the strongest landscape product introduction.
  const [activeStudyIndex, setActiveStudyIndex] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const activeData = PRODUCT_WORKFLOW_TABS[activeStudyIndex];
  const hasInteractedRef = useRef(false);
  const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const btn = tabButtonRefs.current[activeStudyIndex];
    if (!btn) return;
    btn.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeStudyIndex, prefersReducedMotion]);

  const selectTab = (index: number) => {
    hasInteractedRef.current = true;
    setActiveStudyIndex(index);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = PRODUCT_WORKFLOW_TABS.length;
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    selectTab(nextIndex);
    tabButtonRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="product-walkthrough" className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <div className="gf-container">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[740px] mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              Inside the Gamiflow Platform
            </span>
          </div>
          <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.08] text-[clamp(30px,4vw,48px)]">
            See Gamiflow in action
          </h2>
          <p className="mt-3.5 mb-0 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#334155]">
            Explore how teams build branded games, organize rewards, and run physical and digital promotions from one workspace. Illustrative sample workspace data shown below.
          </p>
        </div>

        {/* Interactive Six-Tab Product Switcher (keyboard accessible + mobile scroll cue) */}
        <div className="relative mb-6">
          <div
            role="tablist"
            aria-label="Product workflow views"
            className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 overflow-x-auto pb-2 sm:pb-0 -mx-1 px-1 [scrollbar-width:thin]"
          >
            {PRODUCT_WORKFLOW_TABS.map((item, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabButtonRefs.current[index] = el;
                  }}
                  id={`product-tab-btn-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={isActive ? `product-panel-${item.id}` : undefined}
                  tabIndex={isActive ? 0 : -1}
                  data-testid={`product-tab-${item.id}`}
                  onClick={() => selectTab(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`shrink-0 rounded-full px-4 min-h-[40px] text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ddebfb] ${
                    isActive
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                      : 'bg-white/95 text-[#1E293B] border-[#BFDBFE] hover:bg-white hover:border-[#93C5FD] hover:text-[#0F172A]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none sm:hidden absolute top-0 end-0 h-[40px] w-10 bg-gradient-to-l from-[#ddebfb] to-transparent"
          />
          <p className="sm:hidden m-0 mt-1 text-center text-[11.5px] font-medium text-[#475569]">
            Swipe tabs to explore all views →
          </p>
        </div>

        {/* Product-First Focal Showcase Stage */}
        <motion.div
          key={activeData.id}
          id={`product-panel-${activeData.id}`}
          role="tabpanel"
          aria-labelledby={`product-tab-btn-${activeData.id}`}
          tabIndex={0}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="max-w-[1120px] mx-auto bg-white rounded-[24px] border border-[#CBD5E1]/80 shadow-[0_18px_48px_rgba(15,23,42,0.07)] p-5 sm:p-8 lg:p-10"
        >
          {activeData.isMobileFrame ? (
            /* Balanced device-first composition for mobile participant view */
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,300px)_1fr] gap-8 md:gap-12 items-center max-w-[820px] mx-auto py-1">
              <figure className="m-0 flex flex-col items-center">
                <div className="w-full max-w-[260px] sm:max-w-[275px] rounded-[30px] overflow-hidden border-[7px] border-[#0F172A] bg-[#0F172A] shadow-[0_22px_50px_rgba(15,23,42,0.22)]">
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
                <figcaption className="mt-3 text-[12px] text-[#475569] leading-[1.45] text-center">
                  {activeData.screenshotCaption}
                </figcaption>
              </figure>

              <div className="flex flex-col items-start text-start">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                  {activeData.tag}
                </span>
                <h3 className="mt-2 mb-3 text-[26px] sm:text-[32px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
                  {activeData.title}
                </h3>
                <p className="m-0 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155] max-w-[44ch]">
                  {activeData.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeData.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center rounded-full bg-[#F1F5F9] border border-[#E2E8F0] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1E293B] whitespace-nowrap"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Large product-first landscape composition (1000–1040px focal visual) */
            <div className="flex flex-col gap-6 sm:gap-7">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                <div className="min-w-0 max-w-[660px]">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                    {activeData.tag}
                  </span>
                  <h3 className="mt-1.5 mb-2 text-[24px] sm:text-[30px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
                    {activeData.title}
                  </h3>
                  <p className="m-0 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#334155]">
                    {activeData.description}
                  </p>
                </div>
                <div className="flex flex-wrap lg:justify-end gap-2 shrink-0">
                  {activeData.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center rounded-full bg-[#F1F5F9] border border-[#E2E8F0] px-3 py-1.5 text-[12px] font-semibold text-[#1E293B] whitespace-nowrap"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <figure className="m-0 w-full flex flex-col items-center">
                <div className="w-full rounded-[16px] overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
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
                <figcaption className="mt-3 w-full text-[12px] text-[#475569] leading-[1.45] text-center sm:text-start">
                  {activeData.screenshotCaption}
                </figcaption>
              </figure>

              {activeData.supportingEvidence && (
                <div className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-[minmax(0,360px)_1fr] gap-4 sm:gap-6 items-center">
                  <div className="rounded-[10px] overflow-hidden border border-[#E2E8F0] bg-white shadow-xs">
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
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                      {activeData.supportingEvidence.label}
                    </span>
                    <p className="m-0 mt-1.5 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#334155] max-w-[52ch]">
                      {activeData.supportingEvidence.caption}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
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
