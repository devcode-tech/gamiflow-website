import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Product Finder — Guided Matchmaker | Gamiflow',
  description: 'Try the Gamiflow Product Finder guided matchmaker in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayProductFinderPage() {
  return (
    <StaticDemoView
      demoId="product-finder"
      focusCardId="play-product-finder"
      iframeSrc="/demos/product-finder/index.html"
      title="Product Finder | Gamiflow"
      theme={{
        pageBg: '#FDF6F5',
        pageText: '#3B1E32',
        border: 'rgba(184, 90, 103, 0.24)',
        accent: '#B85A67',
        spinnerTrack: 'rgba(59, 30, 50, 0.14)',
        backHoverBg: '#F6E8E6',
      }}
    />
  );
}
