import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Lumière Foil Scratch — Scratch Card | Gamiflow',
  description: 'Play the premium Gamiflow Scratch Card campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayScratchCardPage() {
  return (
    <StaticDemoView
      demoId="scratch-card"
      focusCardId="play-scratch-card"
      iframeSrc="/demos/scratch-card/index.html"
      title="Lumière Foil Scratch — Scratch Card"
      theme={{
        pageBg: '#FDF6F5',
        pageText: '#3B1E32',
        border: 'rgba(184, 90, 103, 0.24)',
        accent: '#B85A67',
        spinnerTrack: 'rgba(59, 30, 50, 0.14)',
        backHoverBg: '#F6E7E5',
      }}
    />
  );
}
