import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Perfect Stack — Arcade Timing | Gamiflow',
  description: 'Play the Gamiflow Perfect Stack arcade game in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayPerfectStackPage() {
  return (
    <StaticDemoView
      demoId="perfect-stack"
      focusCardId="play-perfect-stack"
      iframeSrc="/demos/perfect-stack/index.html"
      title="Perfect Stack | Gamiflow"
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
