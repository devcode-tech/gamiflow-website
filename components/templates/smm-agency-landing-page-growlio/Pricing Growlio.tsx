'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  computePlanAnnualDiscountPercent,
  computeSnapshotDiscountLabel,
  fetchPricingSnapshot,
  formatAnalyticsCadence,
  formatCollectionLabel,
  formatMinorAmount,
  formatPlanLimit,
  formatStorageLimit,
  getConfiguredPricingFeedUrl,
  snapshotHasAnnualBilling,
  snapshotHasMonthlyBilling,
  type ApprovedPlanSnapshotItem,
  type PricingSnapshot,
} from '@/lib/pricing-snapshot';

export interface PricingProps {
  /** Optional static JSON feed URL override; defaults to NEXT_PUBLIC_PRICING_SNAPSHOT_URL. */
  feedUrl?: string;
  /** Optional initial validated snapshot. */
  initialSnapshot?: PricingSnapshot | null;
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
  { label: 'Limits & Usage', isCategory: true },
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
    label: 'Storage limit',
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
      <div className="flex items-center justify-center">
        <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[#1D4ED8]">
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-label="Included">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    ) : (
      <span className="text-slate-400 font-medium" aria-label="Not included">
        No
      </span>
    );
  }
  return <span className="font-medium text-slate-700">{cell.value}</span>;
}

const Pricing = ({ feedUrl, initialSnapshot = null }: PricingProps) => {
  const resolvedFeedUrl = (feedUrl ?? getConfiguredPricingFeedUrl()).trim();
  const [activeSnapshot, setActiveSnapshot] = useState<PricingSnapshot | null>(initialSnapshot);

  useEffect(() => {
    if (!resolvedFeedUrl) return;
    let cancelled = false;
    let controller: AbortController | null = null;

    const loadSnapshot = async () => {
      controller?.abort();
      controller = new AbortController();
      const result = await fetchPricingSnapshot(resolvedFeedUrl, controller.signal);
      if (cancelled) return;
      // Atomic update on valid payload only. On error/invalid JSON/schema failure,
      // retain the last valid snapshot already loaded (or null if none ever loaded).
      if (result.ok) {
        setActiveSnapshot(result.snapshot);
      }
    };

    void loadSnapshot();

    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void loadSnapshot();
      }
    };
    window.addEventListener('focus', onVisibilityOrFocus);
    document.addEventListener('visibilitychange', onVisibilityOrFocus);

    return () => {
      cancelled = true;
      controller?.abort();
      window.removeEventListener('focus', onVisibilityOrFocus);
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
    };
  }, [resolvedFeedUrl]);

  const plans = activeSnapshot?.plans ?? [];
  const hasPlans = plans.length > 0;
  const hasMonthly = useMemo(() => snapshotHasMonthlyBilling(plans), [plans]);
  const hasAnnual = useMemo(() => snapshotHasAnnualBilling(plans), [plans]);
  const discountLabel = useMemo(() => computeSnapshotDiscountLabel(plans), [plans]);

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(() =>
    hasMonthly ? 'monthly' : 'annual'
  );
  const [showComparison, setShowComparison] = useState(false);

  const effectiveCycle: 'monthly' | 'annual' =
    billingCycle === 'annual' && !hasAnnual
      ? 'monthly'
      : billingCycle === 'monthly' && !hasMonthly
        ? 'annual'
        : billingCycle;

  return (
    <section id="pricing" className="pricing-section">
      <style>{`
        .pricing-section {
          width: 100%;
          background: #ddebfb;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 80px 20px;
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          box-sizing: border-box;
          position: relative;
        }

        .pricing-container {
          width: 100%;
          max-width: 1200px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .pricing-tag {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 6px;
          margin-bottom: 14px;
        }

        .pricing-tag-dot {
          width: 8px;
          height: 8px;
          background: #2563EB;
          border-radius: 2px;
        }

        .pricing-tag-text {
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #1D4ED8;
        }

        .pricing-title {
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 52px;
          line-height: 58px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #0F172A;
          margin: 0 0 16px 0;
        }

        @media (max-width: 768px) {
          .pricing-title {
            font-size: 34px;
            line-height: 40px;
          }
        }

        .pricing-empty-card {
          width: 100%;
          max-width: 560px;
          margin-top: 20px;
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid rgba(37, 99, 235, 0.16);
          padding: 40px 32px;
          text-align: center;
          box-shadow: 0 8px 28px rgba(37, 99, 235, 0.06);
        }

        .pricing-empty-heading {
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #0F172A;
          margin: 0 0 10px 0;
        }

        .pricing-empty-body {
          font-size: 15px;
          line-height: 1.55;
          color: #475569;
          margin: 0;
        }

        .pricing-toggle-wrap {
          background: #FFFFFF;
          border: 1px solid rgba(37, 99, 235, 0.18);
          border-radius: 100px;
          padding: 4px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          box-shadow: 0 2px 10px rgba(37, 99, 235, 0.06);
          margin-bottom: 14px;
        }

        .toggle-btn {
          border: none;
          background: transparent;
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #64748B;
          padding: 8px 18px;
          border-radius: 100px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
        }

        .toggle-btn.active {
          background: #F1F5F9;
          color: #0F172A;
          font-weight: 600;
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }

        .save-badge {
          background: #10B981;
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 100px;
          letter-spacing: 0.02em;
        }

        .pricing-subtitle-note {
          font-size: 14px;
          color: #475569;
          text-align: center;
          margin: 0 0 42px 0;
        }

        .pricing-subtitle-note strong {
          color: #0F172A;
        }

        .pricing-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 24px;
          width: 100%;
          margin-bottom: 36px;
          align-items: stretch;
        }

        @media (max-width: 992px) {
          .pricing-cards-grid {
            grid-template-columns: 1fr;
            max-width: 440px;
          }
        }

        .pricing-card {
          background: #FFFFFF;
          border-radius: 24px;
          border: 1px solid rgba(226, 232, 240, 0.9);
          padding: 36px 32px;
          display: flex;
          flex-direction: column;
          position: relative;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        .pricing-card.featured {
          border: 2px solid #2563EB;
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.14);
        }

        .popular-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          background: #2563EB;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 16px;
          border-radius: 100px;
          letter-spacing: 0.02em;
          box-shadow: 0 2px 8px rgba(37, 99, 235, 0.35);
          white-space: nowrap;
        }

        .plan-name {
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #0F172A;
          margin: 0 0 12px 0;
        }

        .plan-price-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-bottom: 4px;
        }

        .plan-price {
          font-size: 44px;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #0F172A;
          line-height: 1;
        }

        .plan-price-unavailable {
          font-size: 24px;
          font-weight: 700;
          color: #64748B;
          line-height: 1.2;
        }

        .plan-period {
          font-size: 15px;
          color: #64748B;
          font-weight: 500;
        }

        .plan-billing-sub {
          font-size: 12.5px;
          color: #64748B;
          margin-bottom: 20px;
          min-height: 18px;
        }

        .plan-plays-box {
          background: #F1F5F9;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          padding: 10px 14px;
          font-size: 13px;
          color: #1E293B;
          margin-bottom: 14px;
        }

        .plan-plays-box strong {
          color: #0F172A;
        }

        .plan-desc {
          font-size: 13.5px;
          color: #64748B;
          line-height: 1.45;
          margin-bottom: 22px;
          min-height: 38px;
        }

        .plan-divider {
          height: 1px;
          background: #F1F5F9;
          width: 100%;
          margin-bottom: 18px;
        }

        .plan-features-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #94A3B8;
          margin-bottom: 14px;
        }

        .plan-features-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 11px;
          flex-grow: 1;
        }

        .plan-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13.5px;
          color: #334155;
          line-height: 1.4;
        }

        .plan-check-icon {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #EFF6FF;
          color: #1D4ED8;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
          font-size: 11px;
          font-weight: 700;
        }

        .plan-snapshot-meta {
          font-size: 12px;
          color: #64748B;
          text-align: center;
          margin: 18px 0 0 0;
        }

        .toggle-comparison-btn {
          background: #FFFFFF;
          border: 1px solid rgba(37, 99, 235, 0.25);
          color: #1D4ED8;
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 10px 24px;
          border-radius: 100px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 2px 8px rgba(37, 99, 235, 0.08);
          transition: all 0.2s ease;
          margin-top: 8px;
        }

        .toggle-comparison-btn:hover {
          background: #EFF6FF;
          border-color: #1D4ED8;
        }

        .comparison-table-wrapper {
          width: 100%;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(226, 232, 240, 0.9);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
          overflow: hidden;
          margin-top: 32px;
        }

        .comparison-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }

        .comparison-table th {
          background: #F8FAFC;
          padding: 16px 20px;
          text-align: center;
          font-weight: 700;
          color: #0F172A;
          border-bottom: 1px solid #E2E8F0;
        }

        .comparison-table th:first-child {
          text-align: left;
          width: 34%;
        }

        .comparison-table td {
          padding: 13px 20px;
          text-align: center;
          border-bottom: 1px solid #F1F5F9;
          color: #334155;
        }

        .comparison-table td:first-child {
          text-align: left;
          font-weight: 500;
          color: #1E293B;
        }

        .comparison-table tr:last-child td {
          border-bottom: none;
        }

        .comparison-table tr.category-row td {
          background: #F1F5F9;
          font-weight: 700;
          color: #0F172A;
          text-transform: uppercase;
          font-size: 11.5px;
          letter-spacing: 0.05em;
          padding: 11px 20px;
        }
      `}</style>

      <div className="pricing-container">
        <div className="pricing-tag">
          <div className="pricing-tag-dot" />
          <span className="pricing-tag-text">Pricing</span>
        </div>

        <h2 className="pricing-title">Simple plans for every stage of growth</h2>

        {!hasPlans ? (
          <div className="pricing-empty-card" data-testid="pricing-coming-soon">
            <h3 className="pricing-empty-heading">Plan details unavailable</h3>
            <p className="pricing-empty-body">
              Please check back shortly or contact support@gamiflow.com for current plan details.
            </p>
          </div>
        ) : (
          <>
            {hasMonthly && hasAnnual && (
              <div className="pricing-toggle-wrap" role="tablist" aria-label="Billing interval">
                <button
                  type="button"
                  role="tab"
                  aria-selected={effectiveCycle === 'monthly'}
                  className={`toggle-btn ${effectiveCycle === 'monthly' ? 'active' : ''}`}
                  onClick={() => setBillingCycle('monthly')}
                >
                  Monthly billing
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={effectiveCycle === 'annual'}
                  className={`toggle-btn ${effectiveCycle === 'annual' ? 'active' : ''}`}
                  onClick={() => setBillingCycle('annual')}
                >
                  Annual billing
                  {discountLabel ? <span className="save-badge">{discountLabel}</span> : null}
                </button>
              </div>
            )}

            <p className="pricing-subtitle-note">
              Display-only pricing for <strong>Gamiflow</strong> ·{' '}
              {effectiveCycle === 'monthly' ? 'Monthly billing' : 'Annual billing (total billed per year shown below)'}
            </p>

            <div className="pricing-cards-grid">
              {plans.map((plan) => {
                const monthlyFormatted = formatMinorAmount(plan.monthlyAmountMinor, plan.currency);
                const annualFormatted = formatMinorAmount(plan.annualAmountMinor, plan.currency);
                const annualMonthlyEquiv =
                  typeof plan.annualAmountMinor === 'number' && Number.isFinite(plan.annualAmountMinor)
                    ? formatMinorAmount(Math.round(plan.annualAmountMinor / 12), plan.currency)
                    : null;
                const planDiscount = computePlanAnnualDiscountPercent(plan);

                const activePrice =
                  effectiveCycle === 'annual' ? annualMonthlyEquiv : monthlyFormatted;
                const billingSub =
                  effectiveCycle === 'annual'
                    ? annualFormatted
                      ? `Billed ${annualFormatted}/yr${planDiscount ? ` (${planDiscount}% off vs monthly)` : ''}`
                      : 'Annual price unavailable'
                    : monthlyFormatted
                      ? `Billed monthly (${plan.currency.toUpperCase()})`
                      : 'Monthly price unavailable';

                return (
                  <div
                    key={`${plan.planKey}-v${plan.planVersion}`}
                    className={`pricing-card ${plan.featured ? 'featured' : ''}`}
                  >
                    {plan.featured ? <div className="popular-badge">Popular</div> : null}
                    <h3 className="plan-name">{plan.planName}</h3>

                    <div className="plan-price-row">
                      {activePrice ? (
                        <>
                          <span className="plan-price">{activePrice}</span>
                          <span className="plan-period">/ month</span>
                        </>
                      ) : (
                        <span className="plan-price-unavailable">Price unavailable</span>
                      )}
                    </div>
                    <div className="plan-billing-sub">{billingSub}</div>

                    <div className="plan-plays-box">
                      Monthly plays: <strong>{formatPlanLimit(plan.monthlyPlays)}</strong>
                    </div>

                    <p className="plan-desc">
                      {plan.planDescription || 'Approved recurring plan terms.'}
                    </p>

                    <div className="plan-divider" />

                    <div className="plan-features-label">APPROVED LIMITS</div>
                    <ul className="plan-features-list">
                      <li className="plan-feature-item">
                        <span className="plan-check-icon" aria-hidden="true">•</span>
                        <span>Monthly views: <strong>{formatPlanLimit(plan.monthlyViews)}</strong></span>
                      </li>
                      <li className="plan-feature-item">
                        <span className="plan-check-icon" aria-hidden="true">•</span>
                        <span>Active campaigns: <strong>{formatPlanLimit(plan.activeCampaigns)}</strong></span>
                      </li>
                      <li className="plan-feature-item">
                        <span className="plan-check-icon" aria-hidden="true">•</span>
                        <span>Team seats: <strong>{formatPlanLimit(plan.teamSeats)}</strong></span>
                      </li>
                      <li className="plan-feature-item">
                        <span className="plan-check-icon" aria-hidden="true">•</span>
                        <span>Active webhooks: <strong>{formatPlanLimit(plan.activeWebhooks)}</strong></span>
                      </li>
                      <li className="plan-feature-item">
                        <span className="plan-check-icon" aria-hidden="true">•</span>
                        <span>Analytics: <strong>{formatAnalyticsCadence(plan.analyticsCadence)}</strong></span>
                      </li>
                      <li className="plan-feature-item">
                        <span className="plan-check-icon" aria-hidden="true">•</span>
                        <span>
                          Website embeds:{' '}
                          <strong>
                            {plan.websiteEmbedEnabled === null
                              ? 'Unavailable'
                              : plan.websiteEmbedEnabled
                                ? `Yes (${formatPlanLimit(plan.websiteOriginsLimit)} origins)`
                                : 'No'}
                          </strong>
                        </span>
                      </li>
                      {plan.removeBranding === true && (
                        <li className="plan-feature-item">
                          <span className="plan-check-icon" aria-hidden="true">✓</span>
                          <span>Remove Gamiflow branding</span>
                        </li>
                      )}
                      {plan.customRewardEmail === true && (
                        <li className="plan-feature-item">
                          <span className="plan-check-icon" aria-hidden="true">✓</span>
                          <span>Custom reward emails</span>
                        </li>
                      )}
                      {plan.customSender === true && (
                        <li className="plan-feature-item">
                          <span className="plan-check-icon" aria-hidden="true">✓</span>
                          <span>Custom email sender</span>
                        </li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="toggle-comparison-btn"
              onClick={() => setShowComparison(!showComparison)}
            >
              {showComparison ? 'Hide Plan Comparison ∧' : 'Compare All Plan Features ∨'}
            </button>

            <AnimatePresence>
              {showComparison && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="comparison-table-wrapper"
                >
                  <div style={{ overflowX: 'auto', width: '100%' }}>
                    <table className="comparison-table">
                      <thead>
                        <tr>
                          <th>Feature</th>
                          {plans.map((p) => (
                            <th key={`${p.planKey}-th`}>{p.planName}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {COMPARISON_ROWS.map((row) => {
                          if (row.isCategory) {
                            return (
                              <tr key={row.label} className="category-row">
                                <td colSpan={plans.length + 1}>{row.label}</td>
                              </tr>
                            );
                          }
                          return (
                            <tr key={row.label}>
                              <td>{row.label}</td>
                              {plans.map((p) => (
                                <td key={`${p.planKey}-${row.label}`}>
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

            {activeSnapshot ? (
              <p className="pricing-snapshot-meta" data-testid="pricing-snapshot-meta">
                Snapshot version <code>{activeSnapshot.snapshotVersion}</code> · Published{' '}
                {activeSnapshot.publishedAt.slice(0, 10)} · Display only (no checkout active)
              </p>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
};

export default Pricing;
