import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Poll & Battle — Community Voting | Gamiflow',
  description: 'Try the Gamiflow Poll & Battle interactive format in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayPollBattlePage() {
  return (
    <StaticDemoView
      demoId="poll-battle"
      focusCardId="play-poll-battle"
      iframeSrc="/demos/poll-battle/index.html"
      title="Poll & Battle | Gamiflow"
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
