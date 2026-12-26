import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Roast & Bloom Spin — Spin Wheel | Gamiflow',
  description: 'Play the premium Gamiflow Spin Wheel campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlaySpinWheelPage() {
  return (
    <StaticDemoView
      demoId="spin-wheel"
      focusCardId="play-spin-wheel"
      iframeSrc="/demos/spin-wheel/index.html"
      title="Roast & Bloom Spin — Spin Wheel"
      theme={{
        pageBg: '#F8F2E9',
        pageText: '#291C14',
        border: '#E8D8C8',
        accent: '#92400E',
        spinnerTrack: '#E8D8C8',
        backHoverBg: '#EFE5D8',
      }}
    />
  );
}
