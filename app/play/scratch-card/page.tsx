import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Golden Foil Scratch — Scratch Card | Gamiflow',
  description: 'Play the Roast & Bloom Café Scratch Card campaign in a browser-only static simulation.',
  robots: { index: false, follow: false },
};

export default function PlayScratchCardPage() {
  return (
    <StaticDemoView
      demoId="scratch-card"
      focusCardId="play-scratch-card"
      iframeSrc="/demos/scratch-card/index.html"
      title="Golden Foil Scratch — Scratch Card"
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
