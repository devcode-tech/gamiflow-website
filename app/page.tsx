import HeaderGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Header Growlio';
import GamePreviewGrowlio from '@/components/templates/smm-agency-landing-page-growlio/GamePreview Growlio';
import OurServicesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Our Services Growlio';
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
        'Browser-based playable engagement platform featuring 38 game and interactive formats, Brand Kits, reusable Form Builder, per-location coupon inventories, QR codes, direct links, and origin-locked website embeds.',
      featureList: [
        '38 selectable game and interactive formats across 6 collections',
        'Game Studio object, backdrop, audio, and 8-screen customization',
        'Reusable Form Builder with multi-column CSS grids and conditional rules',
        'Permanent QR codes, shareable links, custom player domains, and origin-locked embeds',
        'Branch-isolated POS coupon CSV imports, Gamiflow vouchers, and SHA-256 counter redemption',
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
        <OurServicesGrowlio />
        <BentoFeaturesGrowlio />
        <CaseStudiesGrowlio />
        <WhyChooseUsGrowlio />
        <OurProcessGrowlio />
        <UseCasesGrowlio />
        <PricingGrowlio pricingState={pricingState} />
        <FAQGrowlio />
      </main>
      <FooterGrowlio />
    </div>
  );
}
