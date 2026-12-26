import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Match Matrix — Gem Puzzle | Gamiflow',
  description: 'Play the Gamiflow Match Matrix puzzle game in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayMatchMatrixPage() {
  return (
    <StaticDemoView
      demoId="match-matrix"
      focusCardId="play-match-matrix"
      iframeSrc="/demos/match-matrix/index.html"
      title="Match Matrix | Gamiflow"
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
