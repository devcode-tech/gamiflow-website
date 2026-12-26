import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Starlight Basket — Catch Drop | Gamiflow',
  description: 'Play the Roast & Bloom Café Catch Drop arcade campaign in a browser-only static simulation.',
  robots: { index: false, follow: false },
};

export default function PlayCatchDropPage() {
  return (
    <StaticDemoView
      demoId="catch-drop"
      focusCardId="play-catch-drop"
      iframeSrc="/demos/catch-drop/index.html"
      title="Starlight Basket — Catch Drop"
      initialHeight={630}
      theme={{
        pageBg: '#F6F7FB',
        pageText: '#1E293B',
        border: '#CBD5E1',
        accent: '#2563EB',
        spinnerTrack: '#CBD5E1',
        backHoverBg: '#E2E8F0',
      }}
    />
  );
}
