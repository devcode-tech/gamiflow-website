import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Swipe It — Preference Card Deck | Gamiflow',
  description: 'Try the Gamiflow Swipe It interactive card deck in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlaySwipeItPage() {
  return (
    <StaticDemoView
      demoId="swipe-it"
      focusCardId="play-swipe-it"
      iframeSrc="/demos/swipe-it/index.html"
      title="Swipe It | Gamiflow"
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
