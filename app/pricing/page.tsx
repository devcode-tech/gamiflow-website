import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import PricingGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Pricing Growlio';
import FAQGrowlio, { type FaqItem } from '@/components/templates/smm-agency-landing-page-growlio/FAQ Growlio';
import FooterGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { loadAuthoritativePricingForPage } from '@/lib/pricing-loader';
import { formatMinorAmount } from '@/lib/pricing-snapshot';

// Event-driven on-demand revalidation via POST /api/revalidate/pricing
// with mandatory 1-hour fallback ISR revalidation interval (matches app/page.tsx).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Pricing | Gamiflow — Monthly & Annual Paid Plans',
  description:
    'Compare Gamiflow paid monthly and annual subscription plans, usage limits, team seats, and billing policies. No free plan or free trial — try 15 interactive demos first.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gamiflow.com/pricing',
    siteName: 'Gamiflow',
    title: 'Pricing | Gamiflow — Monthly & Annual Paid Plans',
    description:
      'Compare Gamiflow paid monthly and annual subscription plans, usage limits, team seats, and billing policies.',
    images: [
      {
        url: '/brands/gamiflow/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Gamiflow pricing plans and feature comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing | Gamiflow — Monthly & Annual Paid Plans',
    description:
      'Compare Gamiflow paid monthly and annual subscription plans, usage limits, team seats, and billing policies.',
    images: ['/brands/gamiflow/og-image.png'],
  },
};

const PRICING_FAQS: FaqItem[] = [
  {
    question: 'Does Gamiflow offer a free plan or free trial?',
    answer:
      'No. Gamiflow offers paid monthly and annual subscription plans only, with no free plan or free trial. You can explore 15 interactive browser demos on this website before subscribing.',
  },
  {
    question: 'What is the difference between creating an account and buying a subscription?',
    answer:
      'Creating an account at app.gamiflow.com/auth/signup lets you verify your email and set up your workspace profile. New workspaces start unlicensed and do not include paid capabilities or an automatic trial until a paid subscription is activated.',
  },
  {
    question: 'How do monthly and annual billing differ?',
    answer:
      'Monthly plans are billed once per month in advance. When you select Annual, each plan card shows the monthly equivalent for easy comparison, while the full yearly total is billed in advance once per year (saving the percentage shown on the plan).',
  },
  {
    question: 'How do I activate a subscription plan right now?',
    answer:
      'Self-serve online checkout is not yet enabled. Choose a plan and billing interval above to open an email inquiry to support@gamiflow.com with your selection prefilled, and our team will assist with workspace plan activation. Submitting an email inquiry does not charge you or trigger automatic renewal.',
  },
  {
    question: 'What is your cancellation and refund policy?',
    answer:
      'Paid subscriptions are billed in advance and are generally non-refundable, without ordinary prorated refunds for unused periods. Cancelling before your next renewal stops future charges while paid access generally continues through the end of the current paid period. Verified billing errors are reviewed and mandatory statutory rights remain preserved. Read the full Refund & Cancellation Policy at gamiflow.com/refund-policy and Terms at gamiflow.com/terms.',
  },
  {
    question: 'Which currency are plans displayed in?',
    answer:
      'Plan prices are displayed directly from our authoritative published catalog in the currency published for each plan. Taxes and any optional paid add-ons are confirmed prior to activation. For regional billing questions, email support@gamiflow.com.',
  },
  {
    question: 'Are custom player domains included in standard plans?',
    answer:
      'Custom player domains require a paid add-on for eligible workspaces and are subject to availability and DNS verification. Standard published plans include permanent QR codes, shareable links, and website embeds where indicated in the comparison table.',
  },
  {
    question: 'Can I compare all limits before deciding?',
    answer:
      'Yes. The full capability comparison table above lists monthly views, monthly game plays, active campaigns, team seats, webhooks, analytics cadence, branding controls, custom reward emails, asset storage, website embeds, and included game collections directly from our published plan catalog.',
  },
];

function formatOfferPrice(amountMinor: number, currency: string): string | null {
  try {
    const base = new Intl.NumberFormat('en-US', { style: 'currency', currency });
    const fractionDigits = base.resolvedOptions().maximumFractionDigits ?? 2;
    return (amountMinor / Math.pow(10, fractionDigits)).toFixed(fractionDigits);
  } catch {
    return null;
  }
}

function buildStructuredData(pricingState: Awaited<ReturnType<typeof loadAuthoritativePricingForPage>>) {
  const recurringPlans =
    pricingState.state === 'live' && pricingState.snapshot
      ? pricingState.snapshot.plans.filter((p) => (p.offerGroup ?? 'recurring') === 'recurring')
      : [];

  const offers = recurringPlans.flatMap((plan) => {
    const entries: Array<Record<string, unknown>> = [];
    if (typeof plan.monthlyAmountMinor === 'number' && Number.isFinite(plan.monthlyAmountMinor)) {
      const price = formatOfferPrice(plan.monthlyAmountMinor, plan.currency);
      if (price && formatMinorAmount(plan.monthlyAmountMinor, plan.currency)) {
        entries.push({
          '@type': 'Offer',
          name: `${plan.planName} (Monthly)`,
          price,
          priceCurrency: plan.currency,
          url: 'https://gamiflow.com/pricing',
        });
      }
    }
    if (typeof plan.annualAmountMinor === 'number' && Number.isFinite(plan.annualAmountMinor)) {
      const price = formatOfferPrice(plan.annualAmountMinor, plan.currency);
      if (price && formatMinorAmount(plan.annualAmountMinor, plan.currency)) {
        entries.push({
          '@type': 'Offer',
          name: `${plan.planName} (Annual)`,
          price,
          priceCurrency: plan.currency,
          url: 'https://gamiflow.com/pricing',
        });
      }
    }
    return entries;
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://gamiflow.com/pricing#webpage',
        url: 'https://gamiflow.com/pricing',
        name: 'Gamiflow Pricing — Paid Monthly & Annual Plans',
        isPartOf: { '@id': 'https://gamiflow.com/#website' },
        about: { '@id': 'https://gamiflow.com/#application' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://gamiflow.com/' },
          { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://gamiflow.com/pricing' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: PRICING_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      ...(offers.length > 0
        ? [
            {
              '@type': 'SoftwareApplication',
              '@id': 'https://gamiflow.com/#application',
              name: 'Gamiflow',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://gamiflow.com/',
              offers,
            },
          ]
        : []),
    ],
  };
}

export default async function PricingPage() {
  const pricingState = await loadAuthoritativePricingForPage();
  const structuredData = buildStructuredData(pricingState);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#ddebfb]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader activePath="/pricing" />
      <main id="main-content" tabIndex={-1}>
        <PricingGrowlio pricingState={pricingState} variant="page" defaultShowComparison />

        <div className="w-full bg-[#ddebfb]">
          <div className="gf-container max-w-[920px] pb-2">
            <div className="rounded-2xl bg-white/80 border border-[#BFDBFE] px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-[#334155]">
              <span>
                Need policy details before subscribing? Review our billing, terms, and security overviews.
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a href="/refund-policy" className="font-semibold text-[#1D4ED8] hover:underline no-underline">
                  Refund &amp; Cancellation Policy
                </a>
                <a href="/terms" className="font-semibold text-[#1D4ED8] hover:underline no-underline">
                  Terms &amp; Conditions
                </a>
                <a href="/security" className="font-semibold text-[#1D4ED8] hover:underline no-underline">
                  Security
                </a>
              </div>
            </div>
          </div>
        </div>

        <FAQGrowlio
          id="pricing-faq"
          eyebrow="Billing & Subscription FAQ"
          title="Questions about plans and billing"
          items={PRICING_FAQS}
          className="w-full bg-[#ddebfb] pt-10 pb-16 md:pt-14 md:pb-24 overflow-x-clip"
        />
      </main>
      <FooterGrowlio isHome={false} faqHref="#pricing-faq" />
    </div>
  );
}
