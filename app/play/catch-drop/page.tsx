import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Forno Oven Rush — Catch Drop | Gamiflow',
  description: 'Play the Forno Viva Pizzeria Catch Drop arcade campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayCatchDropPage() {
  return (
    <StaticDemoView
      demoId="catch-drop"
      focusCardId="play-catch-drop"
      iframeSrc="/demos/catch-drop/index.html"
      title="Forno Oven Rush — Catch Drop"
      theme={{
        pageBg: '#231210',
        pageText: '#FEF2F2',
        border: 'rgba(220, 38, 38, 0.28)',
        accent: '#DC2626',
        spinnerTrack: 'rgba(254, 242, 242, 0.16)',
        backHoverBg: '#3B1D1A',
      }}
    />
  );
}
