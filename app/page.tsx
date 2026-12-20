import HeaderGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Header Growlio';
import GamePreviewGrowlio from '@/components/templates/smm-agency-landing-page-growlio/GamePreview Growlio';
import OurServicesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Our Services Growlio';
import BentoFeaturesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/BentoFeatures Growlio';
import CaseStudiesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Case Studies Growlio';
import WhyChooseUsGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Why Choose Us Growlio';
import OurProcessGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Our Process Growlio';
import UseCasesGrowlio from '@/components/templates/smm-agency-landing-page-growlio/UseCases Growlio';
import PricingGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Pricing Growlio';
import TestimonialsGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Testimonials Growlio';
import FAQGrowlio from '@/components/templates/smm-agency-landing-page-growlio/FAQ Growlio';
import FooterGrowlio from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <HeaderGrowlio />
      <GamePreviewGrowlio />
      <OurServicesGrowlio />
      <BentoFeaturesGrowlio />
      <CaseStudiesGrowlio />
      <WhyChooseUsGrowlio />
      <OurProcessGrowlio />
      <UseCasesGrowlio />
      <PricingGrowlio />
      <TestimonialsGrowlio />
      <FAQGrowlio />
      <FooterGrowlio />
    </main>
  );
}
