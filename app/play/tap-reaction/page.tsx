import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Beat the Morning Rush — Tap Reaction | Gamiflow',
  description: 'Play the Roast & Bloom Café Tap Reaction campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayTapReactionPage() {
  return (
    <StaticDemoView
      demoId="tap-reaction"
      focusCardId="play-tap-reaction"
      iframeSrc="/demos/tap-reaction/index.html"
      title="Beat the Morning Rush — Tap Reaction"
      theme={{
        pageBg: '#1C120D',
        pageText: '#FEF3C7',
        border: 'rgba(217, 119, 6, 0.28)',
        accent: '#D97706',
        spinnerTrack: 'rgba(254, 243, 199, 0.16)',
        backHoverBg: '#2C1B12',
      }}
    />
  );
}
