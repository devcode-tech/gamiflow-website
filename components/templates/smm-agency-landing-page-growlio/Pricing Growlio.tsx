'use client';

import { getPlanInquiryHref } from '@/lib/plan-inquiry';
import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  computePlanAnnualDiscountPercent,
  computeSnapshotDiscountLabel,
  formatAnalyticsCadence,
  formatCollectionLabel,
  formatMinorAmount,
  formatPlanLimit,
  formatStorageLimit,
  getPlanHighlightBullets,
  isPlanRecommended,
  isValidWebsiteCtaHref,
  snapshotHasAnnualBilling,
  snapshotHasMonthlyBilling,
  type ApprovedPlanSnapshotItem,
  type LoadedPricingState,
  type PricingSnapshot,
} from '@/lib/pricing-snapshot';

const SIGNUP_URL = 'https://app.gamiflow.com/auth/signup';

export interface PricingProps {
  /** Authoritative server-rendered pricing state loaded during ISR regeneration (W7). */
  pricingState?: LoadedPricingState;
  /** Optional legacy prop retained for isolated tests/stories only. */
  initialSnapshot?: PricingSnapshot | null;
  /** Use `page` on `/pricing` to render an `<h1>` heading and account/activation guidance. */
  variant?: 'section' | 'page';
  /** Expand the full capability comparison table on initial render. */
  defaultShowComparison?: boolean;
}

interface ComparisonRow {
  label: string;
  isCategory?: boolean;
  getValue?: (plan: ApprovedPlanSnapshotItem) => {
    kind: 'bool' | 'text' | 'unavailable';
    value?: boolean | string;
  };
}

const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Usage & Team', isCategory: true },
  {
    label: 'Monthly views',
    getValue: (p) => {
      const text = formatPlanLimit(p.monthlyViews);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Monthly game plays',
    getValue: (p) => {
      const text = formatPlanLimit(p.monthlyPlays);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Active campaigns',
    getValue: (p) => {
      const text = formatPlanLimit(p.activeCampaigns);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Team seats',
    getValue: (p) => {
      const text = formatPlanLimit(p.teamSeats);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Active webhooks',
    getValue: (p) => {
      const text = formatPlanLimit(p.activeWebhooks);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Analytics cadence',
    getValue: (p) => {
      const text = formatAnalyticsCadence(p.analyticsCadence);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  { label: 'Branding & Delivery', isCategory: true },
  {
    label: 'Remove Gamiflow branding',
    getValue: (p) =>
      p.removeBranding === null ? { kind: 'unavailable' } : { kind: 'bool', value: p.removeBranding },
  },
  {
    label: 'Custom reward emails',
    getValue: (p) =>
      p.customRewardEmail === null ? { kind: 'unavailable' } : { kind: 'bool', value: p.customRewardEmail },
  },
  {
    label: 'Custom email sender',
    getValue: (p) =>
      p.customSender === null ? { kind: 'unavailable' } : { kind: 'bool', value: p.customSender },
  },
  { label: 'Assets & Embeds', isCategory: true },
  {
    label: 'Custom media uploads',
    getValue: (p) =>
      p.customMediaEnabled === null ? { kind: 'unavailable' } : { kind: 'bool', value: p.customMediaEnabled },
  },
  {
    label: 'Asset storage limit',
    getValue: (p) => {
      const text = formatStorageLimit(p.storageBytesLimit);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Website embeds',
    getValue: (p) =>
      p.websiteEmbedEnabled === null ? { kind: 'unavailable' } : { kind: 'bool', value: p.websiteEmbedEnabled },
  },
  {
    label: 'Approved embed origins',
    getValue: (p) => {
      const text = formatPlanLimit(p.websiteOriginsLimit);
      return text === 'Unavailable' ? { kind: 'unavailable' } : { kind: 'text', value: text };
    },
  },
  {
    label: 'Game collections',
    getValue: (p) =>
      !p.catalogCollections || p.catalogCollections.length === 0
        ? { kind: 'unavailable' }
        : { kind: 'text', value: p.catalogCollections.map(formatCollectionLabel).join(', ') },
  },
];

function renderComparisonCell(cell: { kind: 'bool' | 'text' | 'unavailable'; value?: boolean | string }) {
  if (cell.kind === 'unavailable') {
    return <span className="text-slate-400 text-[13px]">Unavailable</span>;
  }
  if (cell.kind === 'bool') {
    return cell.value ? (
      <span className="inline-flex items-center justify-center gap-1.5 text-[#1D4ED8] font-medium">
        <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </span>
        <span className="sr-only">Included</span>
      </span>
    ) : (
      <span className="text-slate-400 text-[13px]" aria-label="Not included">
        —
      </span>
    );
  }
  return <span className="font-semibold text-[#0F172A] tabular-nums">{cell.value}</span>;
}

function resolveGridClass(count: number): string {
  if (count === 1) return 'grid grid-cols-1 max-w-[420px] mx-auto gap-6 w-full';
  if (count === 2) return 'grid grid-cols-1 md:grid-cols-2 max-w-[860px] mx-auto gap-6 w-full';
  return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full';
}

function resolveCtaDestination(ctaHref?: string | null): string {
  if (typeof ctaHref === 'string' && isValidWebsiteCtaHref(ctaHref)) {
    return ctaHref.trim();
  }
  // Future Dodo Payments integration seam: once merchant verification completes and
  // gamiflow-app issues verified live hosted checkout URLs, replace the email-inquiry
  // fallback only after verifying the checkout route contract and paid-only terms.
  return SIGNUP_URL;
}

const PlanCard = ({
  plan,
  effectiveCycle,
}: {
  plan: ApprovedPlanSnapshotItem;
  effectiveCycle: 'monthly' | 'annual';
}) => {
  const recommended = isPlanRecommended(plan);
  const badgeLabel = recommended ? (plan.badgeText?.trim() || 'Recommended') : plan.badgeText?.trim() || null;
  const monthlyFormatted = formatMinorAmount(plan.monthlyAmountMinor, plan.currency);
  const annualFormatted = formatMinorAmount(plan.annualAmountMinor, plan.currency);
  const annualMonthlyEquiv =
    typeof plan.annualAmountMinor === 'number' && Number.isFinite(plan.annualAmountMinor)
      ? formatMinorAmount(Math.round(plan.annualAmountMinor / 12), plan.currency)
      : null;
  const planDiscount = computePlanAnnualDiscountPercent(plan);

  const activePrice = effectiveCycle === 'annual' ? annualMonthlyEquiv : monthlyFormatted;

  const activePeriod = activePrice ? '/ month' : '';

  const billingSub =
    effectiveCycle === 'annual'
      ? annualFormatted
        ? `Billed ${annualFormatted}/year in advance${planDiscount ? ` · Save ${planDiscount}%` : ''}`
        : 'Annual billing unavailable for this plan'
      : monthlyFormatted
        ? plan.monthlyAmountMinor === 0
          ? `Free forever (${plan.currency.toUpperCase()})`
          : `Billed monthly (${plan.currency.toUpperCase()})`
        : 'Monthly billing unavailable for this plan';

  const summary = plan.marketingSummary?.trim() || plan.planDescription?.trim() || 'Playable customer engagement plan.';
  const bullets = getPlanHighlightBullets(plan);
  const ctaLabel = plan.ctaLabel?.trim() || (recommended ? 'Get Started' : 'Choose Plan');
  const ctaHref = resolveCtaDestination(plan.ctaHref);
  const inquiryHref = getPlanInquiryHref(plan.planName, effectiveCycle);
  const isEmailCta = ctaHref.toLowerCase().startsWith('mailto:');
  const isSignupCta = ctaHref === SIGNUP_URL;

  return (
    <article
      data-testid={`pricing-card-${plan.planKey}`}
      data-plan-version={String(plan.planVersion)}
      data-monthly-minor={plan.monthlyAmountMinor === null ? 'null' : String(plan.monthlyAmountMinor)}
      data-annual-minor={plan.annualAmountMinor === null ? 'null' : String(plan.annualAmountMinor)}
      data-offer-group={plan.offerGroup ?? 'recurring'}
      data-recommended={recommended ? 'true' : 'false'}
      className={`relative flex flex-col rounded-[24px] bg-white p-7 sm:p-8 transition-shadow ${
        recommended
          ? 'border-2 border-[#2563EB] shadow-[0_18px_44px_rgba(37,99,235,0.14)]'
          : 'border border-[#BFDBFE]/90 shadow-[0_6px_24px_rgba(15,23,42,0.04)]'
      }`}
    >
      {badgeLabel ? (
        <div
          data-pricing-field="plan-badge"
          className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[12px] font-bold tracking-[0.02em] whitespace-nowrap shadow-sm ${
            recommended ? 'bg-[#2563EB] text-white' : 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]'
          }`}
        >
          {badgeLabel}
        </div>
      ) : null}

      <div className="mb-5">
        <h3 data-pricing-field="plan-name" className="m-0 text-[20px] font-bold tracking-[-0.015em] text-[#0F172A]">
          {plan.planName}
        </h3>
        <p data-pricing-field="plan-summary" className="mt-2 mb-0 text-[14px] leading-[1.55] text-[#475569] min-h-[44px]">
          {summary}
        </p>
      </div>

      <div className="mb-5">
        <div className="flex items-baseline gap-1.5">
          {activePrice ? (
            <>
              <span
                data-pricing-field="plan-price"
                className="text-[42px] sm:text-[44px] font-extrabold tracking-[-0.03em] leading-none text-[#0F172A] tabular-nums"
              >
                {activePrice}
              </span>
              {activePeriod ? (
                <span data-pricing-field="plan-period" className="text-[15px] font-medium text-[#64748B]">
                  {activePeriod}
                  {effectiveCycle === 'annual' ? (
                    <span className="sr-only"> (monthly equivalent, billed annually)</span>
                  ) : null}
                </span>
              ) : null}
            </>
          ) : (
            <span data-pricing-field="plan-price" className="text-[22px] font-bold text-[#64748B] leading-tight">
              Unavailable on this interval
            </span>
          )}
        </div>
        <p data-pricing-field="plan-billing" className="mt-1.5 mb-0 text-[13px] font-medium text-[#475569] min-h-[20px]">
          {billingSub}
        </p>
      </div>

      <div
        data-pricing-field="plan-plays"
        className="mb-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 text-[13.5px] text-[#1E293B]"
      >
        Monthly plays:{' '}
        <strong className="font-bold text-[#0F172A] tabular-nums">{formatPlanLimit(plan.monthlyPlays)}</strong>
      </div>

      <div className="h-px w-full bg-[#F1F5F9] mb-5" />

      <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-3">
        Key included limits
      </div>

      <ul data-pricing-field="plan-highlights" className="list-none m-0 p-0 flex flex-col gap-2.5 flex-1 mb-7">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#334155]">
            <span
              aria-hidden="true"
              className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#EFF6FF] text-[#1D4ED8] inline-flex items-center justify-center shrink-0"
            >
              <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <a
        data-pricing-field="plan-cta"
        href={isEmailCta ? inquiryHref : ctaHref}
        className={`inline-flex items-center justify-center w-full min-h-[46px] rounded-full px-5 text-[14.5px] font-semibold no-underline transition-colors ${
          recommended
            ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm'
            : 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE]'
        }`}
      >
        {ctaLabel}
      </a>
      {isEmailCta ? (
        <a
          href={SIGNUP_URL}
          className="mt-2.5 text-center text-[13px] font-medium text-[#475569] hover:text-[#1D4ED8] underline"
        >
          Create account first
        </a>
      ) : (
        <a href={inquiryHref} className="mt-2.5 text-center text-[13px] font-medium text-[#1D4ED8] underline">
          Email about {plan.planName}
        </a>
      )}
      {isSignupCta ? (
        <span className="mt-1 text-center text-[11.5px] text-[#64748B]">
          Subscription activated separately
        </span>
      ) : null}
    </article>
  );
};

const Pricing = ({
  pricingState,
  initialSnapshot = null,
  variant = 'section',
  defaultShowComparison,
}: PricingProps) => {
  const isPage = variant === 'page';
  const prefersReducedMotion = useReducedMotion();

  // W7: Strictly server-rendered snapshot. Zero mount-time browser pricing fetches.
  const activeSnapshot = pricingState ? pricingState.snapshot : initialSnapshot;
  const resolvedState = pricingState
    ? pricingState.state
    : activeSnapshot
      ? activeSnapshot.plans.length > 0
        ? 'live'
        : 'empty'
      : 'uninitialized';
  const resolvedSequence = pricingState?.sequence ?? null;
  const resolvedSha256 = pricingState?.snapshotSha256 ?? null;

  const plans = activeSnapshot?.plans ?? [];
  const recurringPlans = useMemo(
    () => plans.filter((p) => (p.offerGroup ?? 'recurring') === 'recurring'),
    [plans]
  );
  const hasPlans = recurringPlans.length > 0;

  const recurringHasMonthly = useMemo(
    () => snapshotHasMonthlyBilling(recurringPlans),
    [recurringPlans]
  );
  const recurringHasAnnual = useMemo(
    () => snapshotHasAnnualBilling(recurringPlans),
    [recurringPlans]
  );
  const discountLabel = useMemo(
    () => computeSnapshotDiscountLabel(recurringPlans),
    [recurringPlans]
  );

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [showComparison, setShowComparison] = useState(defaultShowComparison ?? isPage);

  const effectiveCycle: 'monthly' | 'annual' =
    billingCycle === 'annual' && !recurringHasAnnual
      ? 'monthly'
      : billingCycle === 'monthly' && !recurringHasMonthly
        ? 'annual'
        : billingCycle;

  return (
    <section
      id="pricing"
      data-pricing-state={resolvedState}
      data-pricing-version={activeSnapshot?.snapshotVersion ?? ''}
      data-pricing-sequence={resolvedSequence !== null ? String(resolvedSequence) : ''}
      data-pricing-sha256={resolvedSha256 ?? ''}
      className={
        isPage
          ? 'w-full bg-[#ddebfb] pt-12 pb-10 md:pt-16 md:pb-12 overflow-x-clip'
          : 'w-full bg-[#ddebfb] pt-16 pb-10 md:pt-24 md:pb-12 overflow-x-clip'
      }
    >
      <div className="gf-container max-w-[1200px] flex flex-col items-center">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
          <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
            Pricing
          </span>
        </div>

        {isPage ? (
          <h1 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.08] text-center text-[clamp(32px,4.4vw,54px)] max-w-[760px]">
            Simple plans for every stage of growth
          </h1>
        ) : (
          <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-center text-[clamp(30px,4vw,50px)] max-w-[740px]">
            Simple plans for every stage of growth
          </h2>
        )}

        <p className="mt-4 mb-0 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#475569] text-center max-w-[640px]">
          Launch playable brand experiences, distribute instant rewards, and scale with clear monthly or annual paid plans. No free plan or free trial — try our 15 interactive demos before subscribing.
        </p>

        {!hasPlans ? (
          <div
            data-testid="pricing-coming-soon"
            className="w-full max-w-[560px] mt-10 rounded-[24px] bg-white border border-[#BFDBFE] px-7 py-10 text-center shadow-[0_8px_28px_rgba(37,99,235,0.06)]"
          >
            <h3 className="m-0 text-[22px] font-bold text-[#0F172A]">Commercial plans &amp; onboarding</h3>
            <p className="mt-2.5 mb-5 text-[15px] leading-[1.6] text-[#475569]">
              Published subscription plans are currently unavailable on this page. Contact support to ask about plan availability and workspace access. You can also create a Gamiflow account now (workspaces start unlicensed until a paid plan is activated).
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={SIGNUP_URL}
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold no-underline transition-colors shadow-sm"
              >
                Create Account
              </a>
              <a
                href="mailto:support@gamiflow.com?subject=Gamiflow%20Plan%20Onboarding"
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-semibold no-underline transition-colors"
              >
                Contact support@gamiflow.com
              </a>
            </div>
          </div>
        ) : (
          <>
            {recurringPlans.length > 0 && (
              <>
                {recurringHasMonthly && recurringHasAnnual ? (
                  <div className="mt-8 flex flex-col items-center gap-2.5">
                    <div
                      role="tablist"
                      aria-label="Billing interval"
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-[#BFDBFE] p-1 shadow-[0_2px_10px_rgba(37,99,235,0.06)]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={effectiveCycle === 'monthly'}
                        onClick={() => setBillingCycle('monthly')}
                        className={`min-h-[38px] px-5 rounded-full border-0 text-[14px] cursor-pointer transition-colors ${
                          effectiveCycle === 'monthly'
                            ? 'bg-[#2563EB] text-white font-semibold shadow-sm'
                            : 'bg-transparent text-[#475569] hover:text-[#0F172A] font-medium'
                        }`}
                      >
                        Monthly
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={effectiveCycle === 'annual'}
                        onClick={() => setBillingCycle('annual')}
                        className={`min-h-[38px] px-5 rounded-full border-0 text-[14px] cursor-pointer inline-flex items-center gap-2 transition-colors ${
                          effectiveCycle === 'annual'
                            ? 'bg-[#2563EB] text-white font-semibold shadow-sm'
                            : 'bg-transparent text-[#475569] hover:text-[#0F172A] font-medium'
                        }`}
                      >
                        <span>Annual</span>
                        {discountLabel ? (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                              effectiveCycle === 'annual'
                                ? 'bg-white/20 text-white'
                                : 'bg-[#ECFDF5] text-[#047857]'
                            }`}
                          >
                            {discountLabel}
                          </span>
                        ) : null}
                      </button>
                    </div>
                    <p className="m-0 text-[13px] text-[#475569] text-center px-2">
                      {effectiveCycle === 'annual'
                        ? 'Monthly equivalent shown for comparison · full annual total is billed in advance below each price'
                        : 'Billed monthly in advance · switch to annual for yearly billing'}
                    </p>
                  </div>
                ) : (
                  <p className="mt-7 mb-0 text-[13.5px] text-[#475569]">
                    {recurringHasAnnual ? 'Annual billing plans' : 'Monthly billing plans'}
                  </p>
                )}

                <div className={`mt-10 ${resolveGridClass(recurringPlans.length)}`}>
                  {recurringPlans.map((plan) => (
                    <PlanCard
                      key={`${plan.planKey}-v${plan.planVersion}`}
                      plan={plan}
                      effectiveCycle={effectiveCycle}
                    />
                  ))}
                </div>
              </>
            )}

            {isPage && (
              <div
                data-testid="pricing-onboarding-note"
                className="w-full mt-9 rounded-[24px] bg-white border border-[#BFDBFE] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_8px_28px_rgba(37,99,235,0.05)]"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div className="max-w-[660px]">
                    <h2 className="m-0 text-[19px] sm:text-[21px] font-bold text-[#0F172A] tracking-[-0.015em]">
                      Account creation and paid subscription activation are separate
                    </h2>
                    <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] text-[#475569]">
                      Self-serve online checkout is not yet enabled on Gamiflow. You can create an account now to get started, and your new workspace will start unlicensed (no free plan or free trial). To activate a paid subscription, use a plan button above to email <a href="mailto:support@gamiflow.com" className="font-semibold text-[#1D4ED8] underline">support@gamiflow.com</a> with your selected plan and billing interval for assisted onboarding.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={SIGNUP_URL}
                      className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold no-underline transition-colors shadow-sm whitespace-nowrap"
                    >
                      Create Account
                    </a>
                    <a
                      href="/#game-preview"
                      className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-semibold no-underline transition-colors whitespace-nowrap"
                    >
                      Try 15 Live Demos
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-9 flex flex-col items-center w-full">
              <button
                type="button"
                aria-expanded={showComparison}
                aria-controls="pricing-comparison-panel"
                onClick={() => setShowComparison((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-semibold cursor-pointer shadow-sm transition-colors"
              >
                <span>{showComparison ? 'Hide full feature comparison' : 'Compare all plan features'}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${showComparison ? 'rotate-180' : ''}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <AnimatePresence initial={false}>
                {showComparison && (
                  <motion.div
                    id="pricing-comparison-panel"
                    initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full overflow-hidden mt-6"
                  >
                    <p className="sm:hidden m-0 mb-2 text-center text-[12px] font-medium text-[#475569]">
                      Swipe horizontally inside the table to compare all plans →
                    </p>
                    <div className="relative w-full min-w-0 max-w-full rounded-[20px] bg-white border border-[#BFDBFE]/90 shadow-[0_8px_30px_rgba(15,23,42,0.05)] overflow-x-auto [contain:layout_paint]">
                      <table className="w-full border-collapse text-[14px] min-w-[600px]">
                        <caption className="sr-only">Full Gamiflow plan capability comparison</caption>
                        <thead>
                          <tr>
                            <th
                              scope="col"
                              className="sticky left-0 z-10 bg-[#F8FAFC] px-5 py-4 text-left font-bold text-[#0F172A] border-b border-[#E2E8F0] min-w-[200px]"
                            >
                              Capability
                            </th>
                            {recurringPlans.map((p) => (
                              <th
                                key={`${p.planKey}-th`}
                                scope="col"
                                className="bg-[#F8FAFC] px-5 py-4 text-center font-bold text-[#0F172A] border-b border-[#E2E8F0]"
                              >
                                {p.planName}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {COMPARISON_ROWS.map((row) => {
                            if (row.isCategory) {
                              return (
                                <tr key={row.label}>
                                  <th
                                    scope="colgroup"
                                    colSpan={recurringPlans.length + 1}
                                    className="bg-[#F1F5F9] px-5 py-2.5 text-left text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#334155]"
                                  >
                                    {row.label}
                                  </th>
                                </tr>
                              );
                            }
                            return (
                              <tr key={row.label} className="border-b border-[#F1F5F9] last:border-b-0">
                                <th
                                  scope="row"
                                  className="sticky left-0 z-10 bg-white px-5 py-3.5 text-left font-medium text-[#1E293B]"
                                >
                                  {row.label}
                                </th>
                                {recurringPlans.map((p) => (
                                  <td
                                    key={`${p.planKey}-${row.label}`}
                                    className="px-5 py-3.5 text-center text-[#334155]"
                                  >
                                    {renderComparisonCell(row.getValue!(p))}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {activeSnapshot ? (
              <p
                className="mt-6 mb-0 text-[12.5px] text-[#475569] text-center max-w-[700px]"
                data-testid="pricing-snapshot-meta"
              >
                Creating an account does not activate a paid plan or start a trial. Subscriptions are billed in advance and generally non-refundable; cancel before the next renewal. Read our{' '}
                <a href="/refund-policy" className="font-semibold text-[#1D4ED8] underline">
                  Refund &amp; Cancellation Policy
                </a>{' '}
                and{' '}
                <a href="/terms" className="font-semibold text-[#1D4ED8] underline">
                  Terms &amp; Conditions
                </a>
                . Plan inquiry links open an email draft with your plan and billing interval (self-serve checkout is not yet enabled).{' '}
                {!isPage ? (
                  <>
                    <a href="/pricing" className="font-semibold text-[#1D4ED8] underline">
                      View full pricing &amp; billing FAQ →
                    </a>
                  </>
                ) : (
                  <>
                    For general plan questions, email{' '}
                    <a href="mailto:support@gamiflow.com" className="font-semibold text-[#1D4ED8] underline">
                      support@gamiflow.com
                    </a>.
                  </>
                )}
              </p>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
};

export default Pricing;
