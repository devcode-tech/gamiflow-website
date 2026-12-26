import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Forno Viva Keepsake Coffret — Mystery Box | Gamiflow',
  description: 'Play the Gamiflow Mystery Box campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayMysteryBoxPage() {
  return (
    <StaticDemoView
      demoId="mystery-box"
      focusCardId="play-mystery-box"
      iframeSrc="/demos/mystery-box/index.html"
      title="Mystery Box | Gamiflow"
      theme={{
        pageBg: '#231210',
        pageText: '#FEF2F2',
        border: 'rgba(220, 38, 38, 0.28)',
        accent: '#DC2626',
        spinnerTrack: 'rgba(254, 242, 242, 0.16)',
        backHoverBg: '#321814',
      }}
    />
  );
}
