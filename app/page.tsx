"use client";

import dynamic from "next/dynamic";

const HeaderGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Header Growlio"),
  { ssr: false }
);
const GamePreviewGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/GamePreview Growlio"),
  { ssr: false }
);
const OurServicesGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Our Services Growlio"),
  { ssr: false }
);
const BentoFeaturesGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/BentoFeatures Growlio"),
  { ssr: false }
);
const CaseStudiesGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Case Studies Growlio"),
  { ssr: false }
);
const WhyChooseUsGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Why Choose Us Growlio"),
  { ssr: false }
);
const OurProcessGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Our Process Growlio"),
  { ssr: false }
);
const UseCasesGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/UseCases Growlio"),
  { ssr: false }
);
const PricingGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Pricing Growlio"),
  { ssr: false }
);
const TestimonialsGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Testimonials Growlio"),
  { ssr: false }
);
const FAQGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/FAQ Growlio"),
  { ssr: false }
);
const FooterGrowlio = dynamic(
  () => import("@/components/templates/smm-agency-landing-page-growlio/Footer Growlio"),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="min-h-screen">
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
