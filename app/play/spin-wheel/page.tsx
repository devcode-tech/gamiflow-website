import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Morning Spin — Spin Wheel | Gamiflow',
  description: 'Play the Roast & Bloom Café Spin Wheel campaign in a browser-only static simulation.',
  robots: { index: false, follow: false },
};

export default function PlaySpinWheelPage() {
  return (
    <StaticDemoView
      demoId="spin-wheel"
      focusCardId="play-spin-wheel"
      iframeSrc="/demos/spin-wheel/index.html"
      title="Morning Spin — Spin Wheel"
      initialHeight={600}
      theme={{
        pageBg: '#FBF6F0',
        pageText: '#2C1A12',
        border: '#E8D8C8',
        accent: '#B45309',
        spinnerTrack: '#E8D8C8',
        backHoverBg: '#F3EAE0',
      }}
    />
  );
}
