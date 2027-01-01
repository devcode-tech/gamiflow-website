'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type WorkflowStageId = 'create' | 'publish' | 'engage' | 'measure';

interface WorkflowStage {
  readonly id: WorkflowStageId;
  readonly label: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly bullets: ReadonlyArray<string>;
  readonly visual: React.ReactNode;
}

const CreateVisual = () => (
  <div className="p-5 sm:p-6 flex flex-col gap-4 h-full">
    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <h4 className="m-0 text-[15.5px] font-bold text-[#0F172A]">
          Six-Step Experience Builder
        </h4>
        <span className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8] whitespace-nowrap">
          Saved &amp; Built-In
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {[
          'Game',
          'Appearance',
          'Flow & Forms',
          'Activations',
          'Rewards',
          'Review & Publish',
        ].map((step, idx) => (
          <div
            key={step}
            className={`rounded-xl px-3 py-2 text-[12px] font-semibold border flex items-center gap-2 ${
              idx === 0
                ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8]'
                : 'bg-white border-[#E2E8F0] text-[#334155]'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                idx === 0 ? 'bg-[#2563EB] text-white' : 'bg-[#F1F5F9] text-[#475569]'
              }`}
            >
              {idx + 1}
            </span>
            <span className="truncate">{step}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-auto">
      {[
        { title: '38 Formats', sub: '18 in Game Studio · 20 in Builder (plan-scoped)' },
        { title: 'Brand Kit', sub: 'Logo, palette & theme packs reused cleanly' },
        { title: 'Reward Policy', sub: 'Managed vouchers or reviewed CSV coupons' },
      ].map((card) => (
        <div
          key={card.title}
          className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 flex flex-col gap-1"
        >
          <span className="text-[13.5px] font-bold text-[#0F172A]">{card.title}</span>
          <span className="text-[12px] leading-snug text-[#475569]">{card.sub}</span>
        </div>
      ))}
    </div>
  </div>
);

const PublishVisual = () => (
  <div className="p-5 sm:p-6 flex flex-col gap-4 h-full">
    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-center">
      <div className="w-[96px] h-[96px] rounded-2xl bg-white border border-[#BFDBFE] shadow-sm flex flex-col items-center justify-center shrink-0">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.9" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1.3" />
          <rect x="14" y="2" width="8" height="8" rx="1.3" />
          <rect x="2" y="14" width="8" height="8" rx="1.3" />
          <rect x="14" y="14" width="3.5" height="3.5" fill="#2563EB" stroke="none" />
          <rect x="18.5" y="18.5" width="3.5" height="3.5" fill="#2563EB" stroke="none" />
          <rect x="18.5" y="14" width="3.5" height="3.5" fill="#93C5FD" stroke="none" />
        </svg>
        <span className="text-[9px] font-bold text-[#1D4ED8] mt-1 tracking-wide">PERMANENT QR</span>
      </div>

      <div className="min-w-0 flex-1 flex flex-col gap-2 text-center sm:text-left">
        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D4ED8]">
          Activation Touchpoints
        </span>
        <h4 className="m-0 text-[16px] font-bold text-[#0F172A]">
          Update live campaigns without reprinting signage
        </h4>
        <div className="inline-flex sm:self-start items-center gap-2 rounded-lg bg-white border border-[#E2E8F0] px-3 py-1.5 text-[12px] font-mono text-[#334155]">
          <span>app.gamiflow.com/p/</span>
          <span className="rounded bg-[#EFF6FF] px-1.5 py-0.5 text-[#1D4ED8] font-bold">store-qr</span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-auto">
      {[
        { title: 'Physical QR Posters', desc: 'Countertop, table & window stands tied to each Activation' },
        { title: 'Shareable Short Links', desc: 'Use in emails, bios, SMS or partner campaigns' },
        { title: 'Authorized Embeds', desc: 'Restrict embeds to approved HTTPS sites on eligible plans' },
      ].map((item) => (
        <div key={item.title} className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 flex flex-col gap-1">
          <span className="text-[13.5px] font-bold text-[#0F172A]">{item.title}</span>
          <span className="text-[12px] leading-snug text-[#475569]">{item.desc}</span>
        </div>
      ))}
    </div>
  </div>
);

const EngageVisual = () => (
  <div className="p-5 sm:p-6 flex flex-col gap-4 h-full">
    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="m-0 text-[15.5px] font-bold text-[#0F172A]">
          Optional Participant Form Flows
        </h4>
        <span className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
          Format-Dependent
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
            <span className="text-[13px] font-bold text-[#0F172A]">No Form</span>
          </div>
          <span className="text-[12px] leading-snug text-[#475569]">
            Fastest zero-friction browser play directly from QR, link, or embed.
          </span>
        </div>

        <div className="rounded-xl bg-white border border-[#BFDBFE] p-3.5 flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
            <span className="text-[13px] font-bold text-[#0F172A]">Before-Play Form</span>
          </div>
          <span className="text-[12px] leading-snug text-[#475569]">
            Published form with separate service &amp; marketing consent on eligible flows.
          </span>
        </div>

        <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#64748B]" aria-hidden="true" />
            <span className="text-[13px] font-bold text-[#0F172A]">After-Play Form</span>
          </div>
          <span className="text-[12px] leading-snug text-[#475569]">
            Supported formats only (e.g., Tap Reaction, Brand Quiz). Not on standalone Arcade, Skill, or Luck games.
          </span>
        </div>
      </div>
    </div>

    <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-auto">
      <div className="text-[12.5px] leading-snug text-[#1E3A8A]">
        <strong className="font-bold text-[#0F172A]">Reward eligibility:</strong> Rewards are issued only when configured play rules and available stock allow — never automatically guaranteed on every visit.
      </div>
      <span className="shrink-0 rounded-full bg-white border border-[#BFDBFE] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8] self-start sm:self-center whitespace-nowrap">
        No App Required
      </span>
    </div>
  </div>
);

const MeasureVisual = () => (
  <div className="p-5 sm:p-6 flex flex-col gap-4 h-full">
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      {[
        { label: 'Starts & Plays', value: 'By Activation', tone: 'text-[#0F172A]' },
        { label: 'Completions', value: 'Daily / Live*', tone: 'text-[#1D4ED8]' },
        { label: 'Vouchers', value: 'Staff-Verified', tone: 'text-[#0F172A]' },
        { label: 'POS Coupons', value: 'External POS', tone: 'text-[#475569]' },
      ].map((kpi) => (
        <div key={kpi.label} className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 flex flex-col gap-1">
          <span className="text-[10.5px] font-semibold text-[#64748B]">{kpi.label}</span>
          <span className={`text-[13px] font-bold leading-tight ${kpi.tone}`}>{kpi.value}</span>
        </div>
      ))}
    </div>

    <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col gap-2.5 flex-1 justify-between">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-bold text-[#0F172A]">Illustrative Funnel Activity</span>
        <span className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[10.5px] font-bold text-[#1D4ED8]">
          CSV Export*
        </span>
      </div>

      <div className="flex items-end gap-2 h-[88px] px-1 pt-2" aria-hidden="true">
        {[38, 52, 46, 68, 61, 82, 74, 92].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-[#2563EB] to-[#60A5FA]"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      <p className="m-0 text-[11.5px] text-[#475569]">
        *Illustrative layout. Analytics refresh cadence (daily or real-time) and CSV exports vary by published plan.
      </p>
    </div>
  </div>
);

const WORKFLOW_STAGES: ReadonlyArray<WorkflowStage> = [
  {
    id: 'create',
    label: 'Create',
    eyebrow: 'Merchant Workflow · Create',
    headline: 'Build reusable branded experiences once',
    summary:
      'Use the guided six-step Experience Builder to select a format or saved Game Studio preset, apply your Brand Kit, choose optional form timing, attach Activations, configure rewards, and publish safely.',
    bullets: [
      '38 catalog formats (18 reusable in Game Studio, 20 configured in Builder; plan availability applies).',
      'Separate required service consent and optional marketing opt-in where forms are enabled.',
      'Draft edits do not overwrite your currently live published version until you republish.',
    ],
    visual: <CreateVisual />,
  },
  {
    id: 'publish',
    label: 'Publish',
    eyebrow: 'Merchant Workflow · Publish',
    headline: 'Activate across QR codes, links & approved sites',
    summary:
      'Organize physical venues, kiosks, events, and digital placements as Activations. Share print-ready QR codes, short links, or authorized HTTPS embeds tied to each channel.',
    bullets: [
      'Permanent QR codes keep working when you swap the live experience.',
      'Website embeds are restricted to HTTPS origins approved in Workspace Settings → Sites.',
      'Custom player domains require a paid add-on for eligible workspaces.',
    ],
    visual: <PublishVisual />,
  },
  {
    id: 'engage',
    label: 'Engage',
    eyebrow: 'Merchant Workflow · Engage',
    headline: 'Mobile-first play with flexible, qualified forms',
    summary:
      'Participants open your experience straight in their browser with zero app downloads. Choose no form, before-play, or after-play collection strictly where supported by the selected format.',
    bullets: [
      'No form delivers the fastest zero-friction participation.',
      'Before-play forms work in eligible flows; after-play forms are limited to supported formats (not standalone Arcade, Skill, or Luck games).',
      'Reward issuance follows your configured rules and stock limits — never guaranteed unconditionally.',
    ],
    visual: <EngageVisual />,
  },
  {
    id: 'measure',
    label: 'Measure',
    eyebrow: 'Merchant Workflow · Measure',
    headline: 'Track engagement, vouchers & fulfillment clearly',
    summary:
      'Monitor views, game starts, completions, issued vouchers, and Gamiflow-managed counter redemptions by Activation or touchpoint — keeping external POS codes clearly separated.',
    bullets: [
      'Authorized staff verify Gamiflow-managed vouchers inside Counter Redemption.',
      'Imported external POS coupon codes are redeemed in your own checkout (no automatic sync).',
      'Refresh cadence (daily or real-time) and CSV exports depend on your plan.',
    ],
    visual: <MeasureVisual />,
  },
];

const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStageId, setActiveStageId] = useState<WorkflowStageId>('create');
  const [isSectionInView, setIsSectionInView] = useState(false);
  const [isMarqueePausedByUser, setIsMarqueePausedByUser] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Suspend continuous metrics marquee while offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsSectionInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '100px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const metrics = [
    { value: '6 Steps', label: 'Guided Experience Builder' },
    { value: '38', label: 'Portfolio Formats (Plan-Scoped)' },
    { value: '2 Modes', label: 'Managed & Imported Rewards' },
    { value: '0', label: 'App Installs Needed' },
    { value: 'Permanent', label: 'QR Code Links' },
    { value: 'Staff-Verified', label: 'Managed Redemption' },
  ];

  const activeIndex = WORKFLOW_STAGES.findIndex((s) => s.id === activeStageId);
  const activeStage = WORKFLOW_STAGES[activeIndex] ?? WORKFLOW_STAGES[0];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = WORKFLOW_STAGES.length;
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % count;
    else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = count - 1;
    if (nextIdx === null) return;
    event.preventDefault();
    const nextStage = WORKFLOW_STAGES[nextIdx];
    setActiveStageId(nextStage.id);
    document.getElementById(`workflow-tab-${nextStage.id}`)?.focus();
  };

  return (
    <section ref={sectionRef} id="how-it-works" className="w-full bg-[#2563EB] text-white overflow-x-clip">
      <style>{`
        @keyframes gfProcessMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .gf-process-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: gfProcessMarquee 26s linear infinite;
        }
        .gf-process-marquee:hover .gf-process-track,
        .gf-process-marquee:focus-within .gf-process-track,
        .gf-process-marquee[data-paused="true"] .gf-process-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .gf-process-track {
            animation: none !important;
            width: 100%;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>

      <div className="gf-container py-14 md:py-20">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[700px] mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#93C5FD]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-white">
              How Gamiflow works
            </span>
          </div>
          <h2 className="m-0 font-bold text-white tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,50px)]">
            How Gamiflow works
          </h2>
          <p className="mt-3.5 mb-0 text-[15.5px] sm:text-[17px] leading-[1.6] text-white">
            One clear merchant workflow — from building your campaign to measuring engagement and fulfillment.
          </p>
        </div>

        {/* Single Clear 4-Stage Merchant Workflow Selector */}
        <div
          role="tablist"
          aria-label="Gamiflow merchant workflow"
          data-testid="merchant-workflow-tabs"
          className="max-w-[760px] mx-auto mb-7 grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#1D4ED8]/85 border border-white/20"
        >
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                id={`workflow-tab-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`workflow-panel-${stage.id}`}
                tabIndex={isSelected ? 0 : -1}
                data-testid={`workflow-tab-${stage.id}`}
                onClick={() => setActiveStageId(stage.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[46px] rounded-xl px-4 py-2 text-[14.5px] font-bold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D4ED8] ${
                  isSelected
                    ? 'bg-white text-[#1D4ED8] border-white shadow-sm'
                    : 'bg-transparent text-white border-transparent hover:bg-[#1E40AF]'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        {/* Active Stage Content + Lightweight CSS Visual Evidence */}
        <motion.div
          key={activeStage.id}
          id={`workflow-panel-${activeStage.id}`}
          role="tabpanel"
          aria-labelledby={`workflow-tab-${activeStage.id}`}
          tabIndex={0}
          initial={prefersReducedMotion ? false : { opacity: 0.45, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[1120px] mx-auto rounded-[24px] bg-white text-[#0F172A] shadow-[0_24px_56px_-18px_rgba(15,23,42,0.35)] overflow-hidden border border-white/30 grid grid-cols-1 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]"
        >
          <div className="p-6 sm:p-8 flex flex-col justify-center gap-4 border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              {activeStage.eyebrow}
            </span>
            <h3 className="m-0 text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] leading-[1.16] text-[#0F172A]">
              {activeStage.headline}
            </h3>
            <p className="m-0 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#334155]">
              {activeStage.summary}
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-2 pt-1">
              {activeStage.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#334155]">
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold"
                  >
                    ✓
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white min-h-[300px] sm:min-h-[320px]">
            {activeStage.visual}
          </div>
        </motion.div>
      </div>

      {/* Bottom Metrics Strip (WCAG 2.2.2 Pause/Play + Offscreen & Hover Pause) */}
      <div
        className="gf-process-marquee relative w-full bg-[#1D4ED8] border-t border-white/15 py-4 overflow-hidden flex items-center"
        data-paused={isMarqueePausedByUser || !isSectionInView || prefersReducedMotion ? 'true' : 'false'}
      >
        <div className="flex-1 overflow-hidden">
          <div className="gf-process-track gap-10 px-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex items-baseline gap-2.5 whitespace-nowrap">
                <span className="text-[19px] sm:text-[21px] font-extrabold text-white">{metric.value}</span>
                <span className="text-[13px] font-medium text-[#DBEAFE]">/ {metric.label}</span>
              </div>
            ))}
            {!prefersReducedMotion &&
              metrics.map((metric) => (
                <div
                  key={`dup-${metric.label}`}
                  aria-hidden="true"
                  className="flex items-baseline gap-2.5 whitespace-nowrap"
                >
                  <span className="text-[19px] sm:text-[21px] font-extrabold text-white">{metric.value}</span>
                  <span className="text-[13px] font-medium text-[#DBEAFE]">/ {metric.label}</span>
                </div>
              ))}
          </div>
        </div>

        {!prefersReducedMotion && (
          <div className="shrink-0 pl-2 pr-4 bg-gradient-to-l from-[#1D4ED8] via-[#1D4ED8] to-transparent z-10">
            <button
              type="button"
              data-testid="marquee-toggle-btn"
              aria-pressed={isMarqueePausedByUser}
              aria-label={isMarqueePausedByUser ? 'Resume scrolling highlights' : 'Pause scrolling highlights'}
              title={isMarqueePausedByUser ? 'Resume' : 'Pause'}
              onClick={() => setIsMarqueePausedByUser((prev) => !prev)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D4ED8]"
            >
              {isMarqueePausedByUser ? (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M3 1.5L12.5 7L3 12.5V1.5Z" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <rect x="2.5" y="1.5" width="3" height="11" rx="0.8" />
                  <rect x="8.5" y="1.5" width="3" height="11" rx="0.8" />
                </svg>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Process;
