import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Flip Match — Memory Pair Game | Gamiflow',
  description: 'Play the Gamiflow Flip Match puzzle game in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayFlipMatchPage() {
  return (
    <StaticDemoView
      demoId="flip-match"
      focusCardId="play-flip-match"
      iframeSrc="/demos/flip-match/index.html"
      title="Flip Match | Gamiflow"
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
