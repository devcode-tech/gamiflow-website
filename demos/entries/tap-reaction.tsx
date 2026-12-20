import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getDefaultTapReactionConfig, type TapReactionConfig } from '@gamiflow/engage-core/games/tap-reaction';
import { TapReactionGame } from '@/features/engage/games/tap-reaction/TapReactionGame';

const CAFE_NAME = 'Roast & Bloom Café';
const SAMPLE_REWARD_TITLE = 'Free Pastry';

const baseConfig = getDefaultTapReactionConfig();
const DEMO_CONFIG: TapReactionConfig = {
  ...baseConfig,
  duration: 10,
  difficulty: 'medium',
  maxAttempts: 1,
  treatment: 'legacy',
  gameplay: {
    targetSizePx: 60,
    spawnIntervalMs: 520,
    targetLifetimeMs: 2200,
    maxConcurrentTargets: 3,
  },
  content: {
    ...baseConfig.content,
    title: 'Coffee Rush',
    subtitle: 'Tap the targets before time runs out.',
    instructions: 'Tap the glowing targets quickly before they vanish.',
    startButtonText: 'Start',
    successTitle: 'Round complete',
    successMessage: 'Continue to see your simulated outcome.',
    retryButtonText: 'Play again',
  },
  // Deep-plum canvas with warm amber/gold café accents
  theme: {
    primaryColor: '#D97706',
    accentColor: '#F59E0B',
    backgroundColor: '#1E102B',
    cardColor: '#2B183D',
    textColor: '#FBF6F0',
  },
};

function useAutoFrameHeight(demoId: string, dep: unknown) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const report = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (window.parent && window.parent !== window && h > 0) {
        window.parent.postMessage(
          { type: 'gamiflow-demo-height', demoId, height: h },
          window.location.origin
        );
      }
    };
    report();
    const ro = new ResizeObserver(report);
    ro.observe(el);
    window.addEventListener('resize', report);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', report);
    };
  }, [demoId, dep]);
  return ref;
}

function TapReactionStaticDemo() {
  const [roundKey, setRoundKey] = useState(0);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const containerRef = useAutoFrameHeight('tap-reaction', `${roundKey}-${lastScore}`);

  const handleComplete = ({ score }: { score: number }) => {
    setLastScore(score);
  };

  const handleReplay = () => {
    setLastScore(null);
    setRoundKey((k) => k + 1);
  };

  const earnedCoupon = lastScore !== null && lastScore > 0;

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#1E102B] text-[#FBF6F0] flex flex-col items-center justify-center px-3 py-5 sm:px-5 sm:py-6 font-sans"
    >
      <div className="w-full max-w-[400px] flex flex-col gap-3">
        {lastScore !== null ? (
          <div
            role="status"
            data-result-kind={earnedCoupon ? 'win' : 'no_win'}
            className="rounded-2xl border-2 border-dashed border-[#D97706]/55 bg-[#2B183D] px-6 py-9 text-center flex flex-col items-center justify-center gap-4 shadow-lg"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
              {CAFE_NAME}
            </div>
            {earnedCoupon ? (
              <>
                <div className="space-y-1.5">
                  <div className="text-[34px] font-black text-[#FBF6F0] leading-none tracking-tight">
                    {SAMPLE_REWARD_TITLE}
                  </div>
                  <div className="text-sm font-semibold text-[#E9D5FF]">
                    Score: <strong>{lastScore}</strong>
                  </div>
                </div>
                <div className="w-full max-w-[250px] rounded-xl bg-[#1E102B] border border-[#D97706]/40 px-4 py-3.5 my-1">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[#FCD34D]">
                    Demo coupon
                  </div>
                  <div className="font-mono text-[19px] font-extrabold tracking-[0.14em] text-[#FBF6F0] mt-1">
                    PASTRY-GO
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2 py-2">
                <div className="text-[28px] font-black text-[#FBF6F0] leading-tight tracking-tight">
                  Score: {lastScore}
                </div>
                <div className="text-sm font-medium text-[#E9D5FF] max-w-[260px] mx-auto leading-relaxed">
                  Tap at least one target to unlock the demo coupon.
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={handleReplay}
              className="mt-1 px-9 py-3 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold cursor-pointer transition-colors"
            >
              Play again
            </button>
          </div>
        ) : (
          <div className="w-full">
            <TapReactionGame
              key={roundKey}
              sessionId="preview-session"
              placementCode="preview-code"
              clientToken="preview-token"
              config={DEMO_CONFIG}
              experienceName="Coffee Rush"
              locationName={CAFE_NAME}
              colorMode="dark"
              rewardMinimumScore={1}
              preview={true}
              hideGamiflowBranding={true}
              onComplete={handleComplete}
            />
          </div>
        )}
      </div>
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<TapReactionStaticDemo />);
}
