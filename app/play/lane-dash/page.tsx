import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'StrideLab Drop Run — Lane Dash | Gamiflow',
  description: 'Play the StrideLab Footwear Lane Dash arcade campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayLaneDashPage() {
  return (
    <StaticDemoView
      demoId="lane-dash"
      focusCardId="play-lane-dash"
      iframeSrc="/demos/lane-dash/index.html"
      title="StrideLab Drop Run — Lane Dash"
      theme={{
        pageBg: '#111318',
        pageText: '#F8FAFC',
        border: 'rgba(255, 87, 34, 0.3)',
        accent: '#FF5722',
        spinnerTrack: 'rgba(248, 250, 252, 0.16)',
        backHoverBg: '#1E293B',
      }}
    />
  );
}
