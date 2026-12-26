import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Roast & Blend Quiz — Brand Quiz | Gamiflow',
  description: 'Play the Roast & Bloom Café Brand Quiz campaign in a browser-only static simulation.',
  robots: { index: false, follow: false },
};

export default function PlayBrandQuizPage() {
  return (
    <StaticDemoView
      demoId="brand-quiz"
      focusCardId="play-brand-quiz"
      iframeSrc="/demos/brand-quiz/index.html"
      title="Roast & Blend Quiz — Brand Quiz"
      initialHeight={640}
      theme={{
        pageBg: '#0F172A',
        pageText: '#F8FAFC',
        border: 'rgba(148, 163, 184, 0.24)',
        accent: '#6366F1',
        spinnerTrack: 'rgba(248, 250, 252, 0.16)',
        backHoverBg: 'rgba(255, 255, 255, 0.08)',
      }}
    />
  );
}
