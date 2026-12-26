/**
 * Public website pricing feed v1 contract & strict runtime validator.
 *
 * Reference: C:/gamiflow/app/docs/development/website-pricing-publication.md
 * Feed URL: https://<store-id>.public.blob.vercel-storage.com/pricing-snapshot.json
 *
 * Strictly read-only, display-only, credential-free GET.
 * Zero secrets, zero app API calls, zero database access.
 */

export const APPROVED_CATALOG_COLLECTIONS = [
  'core',
  'pastel_skill',
  'pastel_luck',
  'interactive',
  'scheduled',
  'community',
] as const;

export const WEBSITE_OFFER_GROUPS = ['recurring', 'appsumo_ltd'] as const;
export type WebsiteOfferGroup = (typeof WEBSITE_OFFER_GROUPS)[number];

export const WEBSITE_HIGHLIGHTABLE_CAPABILITY_KEYS = [
  'monthlyViews',
  'monthlyPlays',
  'activeCampaigns',
  'teamSeats',
  'activeWebhooks',
  'analyticsCadence',
  'removeBranding',
  'customRewardEmail',
  'customSender',
  'customMediaEnabled',
  'storageBytesLimit',
  'websiteEmbedEnabled',
  'websiteOriginsLimit',
  'catalogCollections',
] as const;

export type WebsiteHighlightableCapability =
  (typeof WEBSITE_HIGHLIGHTABLE_CAPABILITY_KEYS)[number];

export type CatalogCollection = (typeof APPROVED_CATALOG_COLLECTIONS)[number];
export type Unavailable = 'unavailable';
export type PlanLimitValue = number | 'unlimited' | Unavailable;
export type FinitePlanLimitValue = number | Unavailable;
export type PlanAnalyticsCadence = 'daily' | 'real_time' | Unavailable;

export interface ApprovedPlanSnapshotItem {
  planKey: string;
  planName: string;
  planDescription: string | null;
  planVersion: number;
  currency: string;
  /** Minor currency units (e.g. 4900 = $49 in USD). Null when cadence is unavailable. */
  monthlyAmountMinor: number | null;
  /** Full yearly billed total in minor currency units. Null when cadence is unavailable. */
  annualAmountMinor: number | null;
  monthlyViews: FinitePlanLimitValue;
  monthlyPlays: FinitePlanLimitValue;
  activeCampaigns: PlanLimitValue;
  teamSeats: FinitePlanLimitValue;
  activeWebhooks: FinitePlanLimitValue;
  analyticsCadence: PlanAnalyticsCadence;
  removeBranding: boolean | null;
  customRewardEmail: boolean | null;
  customSender: boolean | null;
  customMediaEnabled: boolean | null;
  storageBytesLimit: FinitePlanLimitValue;
  websiteEmbedEnabled: boolean | null;
  websiteOriginsLimit: FinitePlanLimitValue;
  catalogCollections: CatalogCollection[] | null;
  featured?: boolean;
  recommended?: boolean;
  displayOrder?: number;
  offerGroup?: WebsiteOfferGroup;
  badgeText?: string | null;
  marketingSummary?: string | null;
  highlightedCapabilities?: WebsiteHighlightableCapability[];
  ctaLabel?: string | null;
  ctaHref?: string | null;
}

export interface PricingSnapshot {
  schemaVersion: 1;
  snapshotVersion: string;
  publishedAt: string;
  plans: ApprovedPlanSnapshotItem[];
}

export const APPROVED_PRICING_SNAPSHOT: PricingSnapshot | null = null;
export const MAX_PRICING_SNAPSHOT_BYTES = 128 * 1024;

const TOP_LEVEL_KEYS = new Set([
  'schemaVersion',
  'snapshotVersion',
  'publishedAt',
  'plans',
]);

const REQUIRED_PLAN_KEYS = [
  'planKey',
  'planName',
  'planDescription',
  'planVersion',
  'currency',
  'monthlyAmountMinor',
  'annualAmountMinor',
  'monthlyViews',
  'monthlyPlays',
  'activeCampaigns',
  'teamSeats',
  'activeWebhooks',
  'analyticsCadence',
  'removeBranding',
  'customRewardEmail',
  'customSender',
  'customMediaEnabled',
  'storageBytesLimit',
  'websiteEmbedEnabled',
  'websiteOriginsLimit',
  'catalogCollections',
] as const;

const OPTIONAL_PLAN_KEYS = [
  'featured',
  'recommended',
  'displayOrder',
  'offerGroup',
  'badgeText',
  'marketingSummary',
  'highlightedCapabilities',
  'ctaLabel',
  'ctaHref',
] as const;

const ALLOWED_PLAN_KEYS = new Set<string>([...REQUIRED_PLAN_KEYS, ...OPTIONAL_PLAN_KEYS]);
const COLLECTION_SET = new Set<string>(APPROVED_CATALOG_COLLECTIONS);
const OFFER_GROUP_SET = new Set<string>(WEBSITE_OFFER_GROUPS);
const HIGHLIGHTABLE_CAP_SET = new Set<string>(WEBSITE_HIGHLIGHTABLE_CAPABILITY_KEYS);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const UTC_ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const CURRENCY_RE = /^[A-Z]{3}$/;
const CONTROL_OR_HTML_RE = /[\u0000-\u001F\u007F<>]/;
const HASH_HREF_RE = /^#[a-z][a-z0-9-]{0,40}$/i;
const MAILTO_HREF_RE = /^mailto:[a-z0-9._+-]+@gamiflow\.com(?:\?subject=[a-z0-9%._+ -]{1,80})?$/i;

const APPROVED_CTA_HOSTS = new Set([
  'app.gamiflow.com',
  'gamiflow.com',
  'www.gamiflow.com',
  'dev.gamiflow.com',
]);

export function isValidWebsiteCtaHref(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > 300 || CONTROL_OR_HTML_RE.test(trimmed)) return false;
  if (/\s/.test(trimmed) && !trimmed.startsWith('mailto:')) return false;
  if (HASH_HREF_RE.test(trimmed)) return true;
  if (MAILTO_HREF_RE.test(trimmed)) return true;
  if (trimmed.startsWith('//')) return false;
  if (trimmed.includes('..') || trimmed.includes('\\')) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    return APPROVED_CTA_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonNegativeInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function isPositiveInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1;
}

function isNullableNonNegativeInt(value: unknown): value is number | null {
  return value === null || isNonNegativeInt(value);
}

function isNullableBool(value: unknown): value is boolean | null {
  return value === null || typeof value === 'boolean';
}

function isFiniteLimit(value: unknown): value is FinitePlanLimitValue {
  return value === 'unavailable' || isNonNegativeInt(value);
}

function isTeamSeatsLimit(value: unknown): value is FinitePlanLimitValue {
  return value === 'unavailable' || isPositiveInt(value);
}

function isActiveCampaignsLimit(value: unknown): value is PlanLimitValue {
  return value === 'unavailable' || value === 'unlimited' || isNonNegativeInt(value);
}

function isAnalyticsCadence(value: unknown): value is PlanAnalyticsCadence {
  return value === 'daily' || value === 'real_time' || value === 'unavailable';
}

function isCatalogCollections(value: unknown): value is CatalogCollection[] | null {
  if (value === null) return true;
  if (!Array.isArray(value)) return false;
  return value.every((item) => typeof item === 'string' && COLLECTION_SET.has(item));
}

function isNullableSafeText(value: unknown, maxLen: number): value is string | null {
  if (value === null) return true;
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length >= 1 && trimmed.length <= maxLen && !CONTROL_OR_HTML_RE.test(trimmed);
}

function isHighlightedCapabilities(value: unknown): value is WebsiteHighlightableCapability[] {
  if (!Array.isArray(value) || value.length > 8) return false;
  const seen = new Set<string>();
  for (const item of value) {
    if (typeof item !== 'string' || !HIGHLIGHTABLE_CAP_SET.has(item) || seen.has(item)) {
      return false;
    }
    seen.add(item);
  }
  return true;
}

export type ValidationResult =
  | { ok: true; snapshot: PricingSnapshot }
  | { ok: false; reason: string };

/**
 * Validates a parsed JSON payload strictly against the v1 website pricing contract.
 * Backward-compatible with legacy snapshots while enforcing strict allowlists,
 * safe CTA destinations, and max 1 recommended plan per offer group.
 */
export function validatePricingSnapshot(input: unknown): ValidationResult {
  if (!isPlainObject(input)) {
    return { ok: false, reason: 'Payload must be a JSON object.' };
  }

  for (const key of Object.keys(input)) {
    if (!TOP_LEVEL_KEYS.has(key)) {
      return { ok: false, reason: `Unexpected top-level key: ${key}` };
    }
  }
  for (const key of TOP_LEVEL_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(input, key)) {
      return { ok: false, reason: `Missing required top-level key: ${key}` };
    }
  }

  if (input.schemaVersion !== 1) {
    return { ok: false, reason: 'Unsupported schemaVersion (expected 1).' };
  }
  if (typeof input.snapshotVersion !== 'string' || !UUID_RE.test(input.snapshotVersion)) {
    return { ok: false, reason: 'snapshotVersion must be a valid UUID string.' };
  }
  if (
    typeof input.publishedAt !== 'string' ||
    !UTC_ISO_RE.test(input.publishedAt) ||
    Number.isNaN(Date.parse(input.publishedAt))
  ) {
    return { ok: false, reason: 'publishedAt must be a valid UTC ISO 8601 timestamp.' };
  }
  if (!Array.isArray(input.plans) || input.plans.length > 30) {
    return { ok: false, reason: 'plans must be an array with at most 30 entries.' };
  }

  const seenKeys = new Set<string>();
  const recommendedByGroup = new Set<WebsiteOfferGroup>();
  const plansWithIndex: Array<{ plan: ApprovedPlanSnapshotItem; index: number }> = [];

  for (let i = 0; i < input.plans.length; i++) {
    const raw = input.plans[i];
    if (!isPlainObject(raw)) {
      return { ok: false, reason: `plans[${i}] must be an object.` };
    }
    for (const key of Object.keys(raw)) {
      if (!ALLOWED_PLAN_KEYS.has(key)) {
        return { ok: false, reason: `plans[${i}] contains unexpected key: ${key}` };
      }
    }
    for (const key of REQUIRED_PLAN_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(raw, key)) {
        return { ok: false, reason: `plans[${i}] is missing required key: ${key}` };
      }
    }

    if (typeof raw.planKey !== 'string' || raw.planKey.trim().length === 0) {
      return { ok: false, reason: `plans[${i}].planKey must be a non-empty string.` };
    }
    if (seenKeys.has(raw.planKey)) {
      return { ok: false, reason: `Duplicate planKey: ${raw.planKey}` };
    }
    seenKeys.add(raw.planKey);

    if (typeof raw.planName !== 'string' || raw.planName.trim().length === 0) {
      return { ok: false, reason: `plans[${i}].planName must be a non-empty string.` };
    }
    if (raw.planDescription !== null && typeof raw.planDescription !== 'string') {
      return { ok: false, reason: `plans[${i}].planDescription must be string or null.` };
    }
    if (!isPositiveInt(raw.planVersion)) {
      return { ok: false, reason: `plans[${i}].planVersion must be a positive integer.` };
    }
    if (typeof raw.currency !== 'string' || !CURRENCY_RE.test(raw.currency)) {
      return { ok: false, reason: `plans[${i}].currency must be a 3-letter uppercase ISO code.` };
    }
    if (!isNullableNonNegativeInt(raw.monthlyAmountMinor)) {
      return { ok: false, reason: `plans[${i}].monthlyAmountMinor must be non-negative integer or null.` };
    }
    if (!isNullableNonNegativeInt(raw.annualAmountMinor)) {
      return { ok: false, reason: `plans[${i}].annualAmountMinor must be non-negative integer or null.` };
    }
    if (raw.monthlyAmountMinor === null && raw.annualAmountMinor === null) {
      return { ok: false, reason: `plans[${i}] must have at least one priced cadence.` };
    }
    if (!isFiniteLimit(raw.monthlyViews)) {
      return { ok: false, reason: `plans[${i}].monthlyViews must be non-negative integer or "unavailable".` };
    }
    if (!isFiniteLimit(raw.monthlyPlays)) {
      return { ok: false, reason: `plans[${i}].monthlyPlays must be non-negative integer or "unavailable".` };
    }
    if (!isActiveCampaignsLimit(raw.activeCampaigns)) {
      return { ok: false, reason: `plans[${i}].activeCampaigns must be non-negative integer, "unlimited", or "unavailable".` };
    }
    if (!isTeamSeatsLimit(raw.teamSeats)) {
      return { ok: false, reason: `plans[${i}].teamSeats must be positive integer or "unavailable".` };
    }
    if (!isFiniteLimit(raw.activeWebhooks)) {
      return { ok: false, reason: `plans[${i}].activeWebhooks must be non-negative integer or "unavailable".` };
    }
    if (!isAnalyticsCadence(raw.analyticsCadence)) {
      return { ok: false, reason: `plans[${i}].analyticsCadence is invalid.` };
    }
    if (!isNullableBool(raw.removeBranding)) {
      return { ok: false, reason: `plans[${i}].removeBranding must be boolean or null.` };
    }
    if (!isNullableBool(raw.customRewardEmail)) {
      return { ok: false, reason: `plans[${i}].customRewardEmail must be boolean or null.` };
    }
    if (!isNullableBool(raw.customSender)) {
      return { ok: false, reason: `plans[${i}].customSender must be boolean or null.` };
    }
    if (!isNullableBool(raw.customMediaEnabled)) {
      return { ok: false, reason: `plans[${i}].customMediaEnabled must be boolean or null.` };
    }
    if (!isFiniteLimit(raw.storageBytesLimit)) {
      return { ok: false, reason: `plans[${i}].storageBytesLimit must be non-negative integer or "unavailable".` };
    }
    if (!isNullableBool(raw.websiteEmbedEnabled)) {
      return { ok: false, reason: `plans[${i}].websiteEmbedEnabled must be boolean or null.` };
    }
    if (!isFiniteLimit(raw.websiteOriginsLimit)) {
      return { ok: false, reason: `plans[${i}].websiteOriginsLimit must be non-negative integer or "unavailable".` };
    }
    if (!isCatalogCollections(raw.catalogCollections)) {
      return { ok: false, reason: `plans[${i}].catalogCollections contains an invalid value.` };
    }
    if (Object.prototype.hasOwnProperty.call(raw, 'featured') && typeof raw.featured !== 'boolean') {
      return { ok: false, reason: `plans[${i}].featured must be a boolean if present.` };
    }
    if (Object.prototype.hasOwnProperty.call(raw, 'recommended') && typeof raw.recommended !== 'boolean') {
      return { ok: false, reason: `plans[${i}].recommended must be a boolean if present.` };
    }
    if (
      typeof raw.featured === 'boolean' &&
      typeof raw.recommended === 'boolean' &&
      raw.featured !== raw.recommended
    ) {
      return { ok: false, reason: `plans[${i}].featured and recommended must agree when both are present.` };
    }
    if (
      Object.prototype.hasOwnProperty.call(raw, 'displayOrder') &&
      (!isNonNegativeInt(raw.displayOrder) || raw.displayOrder > 999)
    ) {
      return { ok: false, reason: `plans[${i}].displayOrder must be an integer between 0 and 999.` };
    }
    if (
      Object.prototype.hasOwnProperty.call(raw, 'offerGroup') &&
      (typeof raw.offerGroup !== 'string' || !OFFER_GROUP_SET.has(raw.offerGroup))
    ) {
      return { ok: false, reason: `plans[${i}].offerGroup is invalid.` };
    }
    if (
      Object.prototype.hasOwnProperty.call(raw, 'badgeText') &&
      !isNullableSafeText(raw.badgeText, 32)
    ) {
      return { ok: false, reason: `plans[${i}].badgeText must be 1-32 safe characters or null.` };
    }
    if (
      Object.prototype.hasOwnProperty.call(raw, 'marketingSummary') &&
      !isNullableSafeText(raw.marketingSummary, 180)
    ) {
      return { ok: false, reason: `plans[${i}].marketingSummary must be 1-180 safe characters or null.` };
    }
    if (
      Object.prototype.hasOwnProperty.call(raw, 'highlightedCapabilities') &&
      !isHighlightedCapabilities(raw.highlightedCapabilities)
    ) {
      return { ok: false, reason: `plans[${i}].highlightedCapabilities contains invalid or duplicate capability keys.` };
    }
    if (
      Object.prototype.hasOwnProperty.call(raw, 'ctaLabel') &&
      !isNullableSafeText(raw.ctaLabel, 32)
    ) {
      return { ok: false, reason: `plans[${i}].ctaLabel must be 1-32 safe characters or null.` };
    }
    if (Object.prototype.hasOwnProperty.call(raw, 'ctaHref')) {
      if (raw.ctaHref !== null && (typeof raw.ctaHref !== 'string' || !isValidWebsiteCtaHref(raw.ctaHref))) {
        return { ok: false, reason: `plans[${i}].ctaHref is not an approved CTA destination.` };
      }
    }

    const offerGroup: WebsiteOfferGroup =
      typeof raw.offerGroup === 'string' && OFFER_GROUP_SET.has(raw.offerGroup)
        ? (raw.offerGroup as WebsiteOfferGroup)
        : 'recurring';
    const isRecommended = raw.recommended === true || raw.featured === true;
    if (isRecommended) {
      if (recommendedByGroup.has(offerGroup)) {
        return {
          ok: false,
          reason: `Multiple recommended plans are not allowed in offer group "${offerGroup}".`,
        };
      }
      recommendedByGroup.add(offerGroup);
    }

    const plan: ApprovedPlanSnapshotItem = {
      planKey: raw.planKey as string,
      planName: raw.planName as string,
      planDescription: raw.planDescription as string | null,
      planVersion: raw.planVersion as number,
      currency: raw.currency as string,
      monthlyAmountMinor: raw.monthlyAmountMinor as number | null,
      annualAmountMinor: raw.annualAmountMinor as number | null,
      monthlyViews: raw.monthlyViews as FinitePlanLimitValue,
      monthlyPlays: raw.monthlyPlays as FinitePlanLimitValue,
      activeCampaigns: raw.activeCampaigns as PlanLimitValue,
      teamSeats: raw.teamSeats as FinitePlanLimitValue,
      activeWebhooks: raw.activeWebhooks as FinitePlanLimitValue,
      analyticsCadence: raw.analyticsCadence as PlanAnalyticsCadence,
      removeBranding: raw.removeBranding as boolean | null,
      customRewardEmail: raw.customRewardEmail as boolean | null,
      customSender: raw.customSender as boolean | null,
      customMediaEnabled: raw.customMediaEnabled as boolean | null,
      storageBytesLimit: raw.storageBytesLimit as FinitePlanLimitValue,
      websiteEmbedEnabled: raw.websiteEmbedEnabled as boolean | null,
      websiteOriginsLimit: raw.websiteOriginsLimit as FinitePlanLimitValue,
      catalogCollections: raw.catalogCollections as CatalogCollection[] | null,
      ...(typeof raw.featured === 'boolean' ? { featured: raw.featured } : {}),
      ...(typeof raw.recommended === 'boolean' ? { recommended: raw.recommended } : {}),
      ...(typeof raw.displayOrder === 'number' ? { displayOrder: raw.displayOrder } : {}),
      ...(typeof raw.offerGroup === 'string' ? { offerGroup: raw.offerGroup as WebsiteOfferGroup } : {}),
      ...(Object.prototype.hasOwnProperty.call(raw, 'badgeText')
        ? { badgeText: typeof raw.badgeText === 'string' ? raw.badgeText.trim() : null }
        : {}),
      ...(Object.prototype.hasOwnProperty.call(raw, 'marketingSummary')
        ? { marketingSummary: typeof raw.marketingSummary === 'string' ? raw.marketingSummary.trim() : null }
        : {}),
      ...(Array.isArray(raw.highlightedCapabilities)
        ? { highlightedCapabilities: raw.highlightedCapabilities as WebsiteHighlightableCapability[] }
        : {}),
      ...(Object.prototype.hasOwnProperty.call(raw, 'ctaLabel')
        ? { ctaLabel: typeof raw.ctaLabel === 'string' ? raw.ctaLabel.trim() : null }
        : {}),
      ...(Object.prototype.hasOwnProperty.call(raw, 'ctaHref')
        ? { ctaHref: typeof raw.ctaHref === 'string' ? raw.ctaHref.trim() : null }
        : {}),
    };
    plansWithIndex.push({ plan, index: i });
  }

  plansWithIndex.sort(
    (a, b) => (a.plan.displayOrder ?? a.index) - (b.plan.displayOrder ?? b.index) || a.index - b.index
  );

  return {
    ok: true,
    snapshot: {
      schemaVersion: 1,
      snapshotVersion: input.snapshotVersion,
      publishedAt: input.publishedAt,
      plans: plansWithIndex.map((entry) => entry.plan),
    },
  };
}

/**
 * Returns the single configured static JSON pricing feed URL.
 * Empty string means no feed is configured yet (renders "Pricing coming soon").
 */
export function getConfiguredPricingFeedUrl(): string {
  return (process.env.NEXT_PUBLIC_PRICING_SNAPSHOT_URL ?? '').trim();
}

/**
 * Performs a plain credential-free GET against the static JSON feed URL
 * honoring HTTP/CDN cache headers (max-age=60 on Vercel Blob) and validates
 * the payload strictly before returning it.
 */
export async function fetchPricingSnapshot(
  feedUrl: string,
  signal?: AbortSignal
): Promise<ValidationResult> {
  const url = feedUrl.trim();
  if (!url) {
    return { ok: false, reason: 'Pricing feed URL is not configured.' };
  }
  try {
    const res = await fetch(url, {
      method: 'GET',
      credentials: 'omit',
      cache: 'default',
      signal,
    });
    if (!res.ok) {
      return { ok: false, reason: `Pricing feed returned HTTP ${res.status}.` };
    }
    const text = await res.text();
    if (text.length > MAX_PRICING_SNAPSHOT_BYTES) {
      return { ok: false, reason: 'Pricing feed exceeds maximum allowed size.' };
    }
    const json: unknown = JSON.parse(text);
    return validatePricingSnapshot(json);
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : 'Unable to load pricing feed.',
    };
  }
}

/**
 * Server-side ISR pricing snapshot loader (revalidates every 60s on Vercel Edge/Node).
 * Bounded by size limit, 3.5s timeout, and strict contract validation.
 * Returns null gracefully when unconfigured or unreachable — zero database calls.
 */
export async function loadInitialPricingSnapshot(): Promise<PricingSnapshot | null> {
  const url = getConfiguredPricingFeedUrl();
  if (!url) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(url, {
      method: 'GET',
      credentials: 'omit',
      next: { revalidate: 60 },
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));
    if (!res.ok) return null;
    const text = await res.text();
    if (text.length > MAX_PRICING_SNAPSHOT_BYTES) return null;
    const parsed = validatePricingSnapshot(JSON.parse(text) as unknown);
    return parsed.ok ? parsed.snapshot : null;
  } catch {
    return null;
  }
}

export function isPlanRecommended(plan: Pick<ApprovedPlanSnapshotItem, 'recommended' | 'featured'>): boolean {
  return plan.recommended === true || plan.featured === true;
}

export function formatMinorAmount(
  amountMinor: number | null | undefined,
  currency: string | null | undefined,
  locale = 'en-US'
): string | null {
  if (typeof amountMinor !== 'number' || !Number.isFinite(amountMinor) || amountMinor < 0) {
    return null;
  }
  const normalizedCurrency = typeof currency === 'string' ? currency.trim().toUpperCase() : '';
  if (!CURRENCY_RE.test(normalizedCurrency)) {
    return null;
  }
  try {
    const base = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: normalizedCurrency,
    });
    const fractionDigits = base.resolvedOptions().maximumFractionDigits ?? 2;
    const major = amountMinor / Math.pow(10, fractionDigits);
    const isWhole = Number.isInteger(major);
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: normalizedCurrency,
      minimumFractionDigits: isWhole ? 0 : fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(major);
  } catch {
    return null;
  }
}

export function formatPlanLimit(value: PlanLimitValue | null | undefined): string {
  if (value === 'unlimited') return 'Unlimited';
  if (value === 'unavailable' || value === null || value === undefined) return 'Unavailable';
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return value.toLocaleString('en-US');
  }
  return 'Unavailable';
}

export function formatStorageLimit(value: FinitePlanLimitValue | null | undefined): string {
  if (value === 'unavailable' || value === null || value === undefined) return 'Unavailable';
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return 'Unavailable';
  if (value === 0) return '0 MB';
  const gb = value / (1024 * 1024 * 1024);
  if (gb >= 1) return `${Number.isInteger(gb) ? gb : gb.toFixed(1)} GB`;
  const mb = value / (1024 * 1024);
  return `${mb >= 1 ? Math.round(mb) : mb.toFixed(1)} MB`;
}

export function formatAnalyticsCadence(cadence: PlanAnalyticsCadence | null | undefined): string {
  if (cadence === 'real_time') return 'Real-time';
  if (cadence === 'daily') return 'Daily';
  return 'Unavailable';
}

export function formatHighlightedCapability(
  plan: ApprovedPlanSnapshotItem,
  key: WebsiteHighlightableCapability
): string | null {
  switch (key) {
    case 'monthlyViews':
      return typeof plan.monthlyViews === 'number' && plan.monthlyViews > 0
        ? `${formatPlanLimit(plan.monthlyViews)} monthly views`
        : null;
    case 'monthlyPlays':
      return typeof plan.monthlyPlays === 'number' && plan.monthlyPlays > 0
        ? `${formatPlanLimit(plan.monthlyPlays)} monthly plays`
        : null;
    case 'activeCampaigns':
      if (plan.activeCampaigns === 'unlimited') return 'Unlimited active campaigns';
      return typeof plan.activeCampaigns === 'number' && plan.activeCampaigns > 0
        ? `${formatPlanLimit(plan.activeCampaigns)} active ${plan.activeCampaigns === 1 ? 'campaign' : 'campaigns'}`
        : null;
    case 'teamSeats':
      return typeof plan.teamSeats === 'number' && plan.teamSeats > 0
        ? `${formatPlanLimit(plan.teamSeats)} team ${plan.teamSeats === 1 ? 'seat' : 'seats'}`
        : null;
    case 'activeWebhooks':
      return typeof plan.activeWebhooks === 'number' && plan.activeWebhooks > 0
        ? `${formatPlanLimit(plan.activeWebhooks)} active ${plan.activeWebhooks === 1 ? 'webhook' : 'webhooks'}`
        : null;
    case 'analyticsCadence':
      if (plan.analyticsCadence === 'real_time') return 'Real-time analytics';
      if (plan.analyticsCadence === 'daily') return 'Daily analytics';
      return null;
    case 'removeBranding':
      return plan.removeBranding === true ? 'Remove Gamiflow branding' : null;
    case 'customRewardEmail':
      return plan.customRewardEmail === true ? 'Custom reward emails' : null;
    case 'customSender':
      return plan.customSender === true ? 'Custom email sender domain' : null;
    case 'customMediaEnabled':
      return plan.customMediaEnabled === true ? 'Custom media & brand assets' : null;
    case 'storageBytesLimit':
      return typeof plan.storageBytesLimit === 'number' && plan.storageBytesLimit > 0
        ? `${formatStorageLimit(plan.storageBytesLimit)} asset storage`
        : null;
    case 'websiteEmbedEnabled':
      return plan.websiteEmbedEnabled === true ? 'Website embeds included' : null;
    case 'websiteOriginsLimit':
      return plan.websiteEmbedEnabled === true &&
        typeof plan.websiteOriginsLimit === 'number' &&
        plan.websiteOriginsLimit > 0
        ? `Up to ${formatPlanLimit(plan.websiteOriginsLimit)} embed ${plan.websiteOriginsLimit === 1 ? 'origin' : 'origins'}`
        : null;
    case 'catalogCollections':
      return plan.catalogCollections && plan.catalogCollections.length > 0
        ? `${plan.catalogCollections.length} game ${plan.catalogCollections.length === 1 ? 'collection' : 'collections'}`
        : null;
  }
}

export function getPlanHighlightBullets(plan: ApprovedPlanSnapshotItem): string[] {
  const keys: WebsiteHighlightableCapability[] =
    plan.highlightedCapabilities && plan.highlightedCapabilities.length > 0
      ? plan.highlightedCapabilities
      : [
          'monthlyViews',
          'activeCampaigns',
          'teamSeats',
          'analyticsCadence',
          'websiteEmbedEnabled',
          'removeBranding',
          'customRewardEmail',
          'customMediaEnabled',
        ];
  const bullets: string[] = [];
  for (const key of keys) {
    const formatted = formatHighlightedCapability(plan, key);
    if (formatted) bullets.push(formatted);
    if (bullets.length >= 6) break;
  }
  return bullets;
}

/**
 * Computes annual savings percentage strictly from approved monthly vs yearly amounts.
 * Returns null unless yearly billed amount is strictly less than 12 × monthly price.
 */
export function computePlanAnnualDiscountPercent(
  plan: Pick<ApprovedPlanSnapshotItem, 'monthlyAmountMinor' | 'annualAmountMinor'>
): number | null {
  const { monthlyAmountMinor, annualAmountMinor } = plan;
  if (
    typeof monthlyAmountMinor !== 'number' ||
    typeof annualAmountMinor !== 'number' ||
    !Number.isFinite(monthlyAmountMinor) ||
    !Number.isFinite(annualAmountMinor) ||
    monthlyAmountMinor <= 0 ||
    annualAmountMinor < 0
  ) {
    return null;
  }
  const twelveMonths = monthlyAmountMinor * 12;
  if (annualAmountMinor >= twelveMonths) return null;
  const pct = Math.floor(((twelveMonths - annualAmountMinor) / twelveMonths) * 100);
  return pct > 0 ? pct : null;
}

export function computeSnapshotDiscountLabel(plans: ApprovedPlanSnapshotItem[]): string | null {
  const discounts = plans
    .map(computePlanAnnualDiscountPercent)
    .filter((v): v is number => v !== null);
  if (discounts.length === 0) return null;
  const max = Math.max(...discounts);
  const min = Math.min(...discounts);
  return min === max ? `Save ${max}%` : `Save up to ${max}%`;
}

export function snapshotHasAnnualBilling(plans: ApprovedPlanSnapshotItem[]): boolean {
  return plans.some(
    (p) => typeof p.annualAmountMinor === 'number' && Number.isFinite(p.annualAmountMinor) && p.annualAmountMinor >= 0
  );
}

export function snapshotHasMonthlyBilling(plans: ApprovedPlanSnapshotItem[]): boolean {
  return plans.some(
    (p) => typeof p.monthlyAmountMinor === 'number' && Number.isFinite(p.monthlyAmountMinor) && p.monthlyAmountMinor >= 0
  );
}

export function formatCollectionLabel(id: string): string {
  return id
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
