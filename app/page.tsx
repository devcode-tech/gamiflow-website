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
        'Playable customer engagement platform for physical and digital businesses featuring 38 game and interactive formats, Brand Kits, reusable Form Builder, per-location coupon inventories, QR codes, direct links, and origin-locked website embeds.',
      featureList: [
        '38 selectable game and interactive formats across 6 collections (18 in Game Studio, 20 in Experience Builder)',
        '15 isolated interactive website demos with zero backend calls',
        'Reusable Form Builder with multi-column grids, consent separation, and conditional rules',
        'Permanent QR codes, shareable links, and origin-locked embeds',
        'Custom player domains require a paid add-on for eligible workspaces and are subject to availability',
        'POS coupon CSV imports, Gamiflow-managed vouchers, and SHA-256 counter redemption',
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
