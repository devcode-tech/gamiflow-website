import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Find Your Glow IQ — Brand Quiz | Gamiflow',
  description: 'Play the Lumière Skin Lab Brand Quiz campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayBrandQuizPage() {
  return (
    <StaticDemoView
      demoId="brand-quiz"
      focusCardId="play-brand-quiz"
      iframeSrc="/demos/brand-quiz/index.html"
      title="Find Your Glow IQ — Brand Quiz"
      theme={{
        pageBg: '#FDF6F5',
        pageText: '#3B1E32',
        border: 'rgba(184, 90, 103, 0.24)',
        accent: '#B85A67',
        spinnerTrack: 'rgba(59, 30, 50, 0.14)',
        backHoverBg: '#F6E7E5',
      }}
    />
  );
}
