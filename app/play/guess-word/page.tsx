import type { Metadata } from 'next';
import { StaticDemoView } from '@/components/StaticDemoView';

export const metadata: Metadata = {
  title: 'Guess Word — 5-Letter Challenge | Gamiflow',
  description: 'Play the Gamiflow Guess Word puzzle game in an isolated browser simulation.',
  robots: { index: false, follow: false },
};

export default function PlayGuessWordPage() {
  return (
    <StaticDemoView
      demoId="guess-word"
      focusCardId="play-guess-word"
      iframeSrc="/demos/guess-word/index.html"
      title="Guess Word | Gamiflow"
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
