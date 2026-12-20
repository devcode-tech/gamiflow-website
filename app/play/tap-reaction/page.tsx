import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Coffee Rush — Tap Reaction | Gamiflow',
  description: 'Play the Roast & Bloom Café Tap Reaction campaign in a browser-only static simulation.',
  robots: { index: false, follow: false },
};

export default function PlayTapReactionPage() {
  return (
    <StaticDemoView
      demoId="tap-reaction"
      focusCardId="play-tap-reaction"
      iframeSrc="/demos/tap-reaction/index.html"
      title="Coffee Rush — Tap Reaction"
      initialHeight={620}
      theme={{
        pageBg: '#1E102B',
        pageText: '#FBF6F0',
        border: 'rgba(217, 119, 6, 0.25)',
        accent: '#F59E0B',
        spinnerTrack: 'rgba(251, 246, 240, 0.16)',
        backHoverBg: 'rgba(255, 255, 255, 0.08)',
      }}
    />
  );
}
