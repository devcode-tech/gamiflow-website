import HeaderGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Header Growlio';
import GamePreviewGrowlio from '@/components/templates/smm-agency-landing-page-growlio/GamePreview Growlio';
import BentoFeaturesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/BentoFeatures Growlio';
import CaseStudiesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Case Studies Growlio';
import WhyChooseUsGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Why Choose Us Growlio';
import OurProcessGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Our Process Growlio';
import UseCasesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/UseCases Growlio';
import PricingGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Pricing Growlio';
import FAQGrowlio from '@/components/templates/smm-agency-landing-page-growlio/FAQ Growlio';
import FooterGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { loadAuthoritativePricingForPage } from '@/lib/pricing-loader';

// W7: Event-driven on-demand revalidation via POST /api/revalidate/pricing
// with mandatory 1-hour fallback ISR revalidation interval.
export const revalidate = 3600;

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://gamiflow.com/#organization',
      name: 'Gamiflow',
      url: 'https://gamiflow.com/',
      logo: 'https://gamiflow.com/brands/gamiflow/symbol.svg',
      email: 'support@gamiflow.com',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: 'support@gamiflow.com',
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://gamiflow.com/#website',
      url: 'https://gamiflow.com/',
      name: 'Gamiflow',
      publisher: { '@id': 'https://gamiflow.com/#organization' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://gamiflow.com/#application',
      name: 'Gamiflow',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://gamiflow.com/',
      publisher: { '@id': 'https://gamiflow.com/#organization' },
      description:
        'Interactive promotional experience platform for creating branded campaigns, collecting consented participant information, distributing across QR codes, links, and authorized website embeds, managing reusable rewards, and tracking engagement and fulfillment.',
      featureList: [
        '38-format portfolio across 6 collections (18 reusable in Game Studio, 20 configured in Experience Builder; availability depends on plan and release scope)',
        '15 isolated sample interactive demos on the marketing website',
        'Six-step Experience Builder covering Game, Appearance, Flow & Forms, Activations, Rewards, and Review & Publish',
        'Reusable forms with separate service and marketing consent (timing depends on format)',
        'Permanent QR codes, shareable links, and authorized HTTPS website embeds',
        'Custom player domains require a paid add-on for eligible workspaces and are subject to availability',
        'Reusable reward definitions with shared or activation-specific supply, staff-verified Gamiflow vouchers, and reviewed external coupon CSV imports',
      ],
    },
  ],
};

export default async function Home() {
  const pricingState = await loadAuthoritativePricingForPage();

  return (
    <div className="min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <HeaderGrowlio />
      <main id="main-content" tabIndex={-1}>
        <GamePreviewGrowlio />
        <CaseStudiesGrowlio />
        <BentoFeaturesGrowlio />
        <OurProcessGrowlio />
        <WhyChooseUsGrowlio />
        <UseCasesGrowlio />
        <PricingGrowlio pricingState={pricingState} />
        <FAQGrowlio />
      </main>
      <FooterGrowlio />
    </div>
  );
}
