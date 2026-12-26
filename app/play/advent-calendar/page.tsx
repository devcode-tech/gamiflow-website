import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Advent Calendar — Daily Door Unlocks | Gamiflow',
  description: 'Try the Gamiflow Advent Calendar seasonal campaign in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayAdventCalendarPage() {
  return (
    <StaticDemoView
      demoId="advent-calendar"
      focusCardId="play-advent-calendar"
      iframeSrc="/demos/advent-calendar/index.html"
      title="Advent Calendar | Gamiflow"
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
