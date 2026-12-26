import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TapReactionGame } from '@/features/engage/games/tap-reaction/TapReactionGame';
import {
  TAP_REACTION_COFFEE_RUSH_PRESET,
  buildTapReactionPresetConfig,
} from '@/features/engage/games/tap-reaction/tap-reaction-presets';

const PRESET = TAP_REACTION_COFFEE_RUSH_PRESET;
const CAFE_NAME = PRESET.locationName;
const SAMPLE_REWARD_TITLE = 'Free Pastry';

const DEMO_CONFIG = buildTapReactionPresetConfig(PRESET);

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

  const earnedCoupon = lastScore !== null && lastScore >= PRESET.rewardMinimumScore;

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#1C1410] text-[#FEF3C7] flex flex-col items-center justify-center px-3 py-5 sm:px-5 sm:py-6 font-sans"
    >
      <div className="w-full max-w-[420px] flex flex-col gap-3">
        {lastScore !== null ? (
          <div
            role="status"
            aria-live="polite"
            data-result-kind={earnedCoupon ? 'win' : 'no_win'}
            className="rounded-[22px] border border-[#D97706]/45 bg-[#291E18] overflow-hidden text-center flex flex-col shadow-[0_20px_48px_-18px_rgba(0,0,0,0.72)]"
          >
            <div className="bg-gradient-to-r from-[#92400E] via-[#D97706] to-[#92400E] px-5 py-2.5 flex items-center justify-between text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                {CAFE_NAME}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                Simulated Pass
              </span>
            </div>

            <div className="px-6 py-8 flex flex-col items-center justify-center gap-4">
              {earnedCoupon ? (
                <>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FCD34D]">
                    <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                    Simulated Reward Unlocked
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[36px] font-black text-[#FFFBEB] leading-none tracking-tight">
                      {SAMPLE_REWARD_TITLE}
                    </div>
                    <div className="text-sm font-semibold text-[#FDE68A]/90">
                      Final Score: <strong className="text-[#FFFBEB]">{lastScore}</strong>
                    </div>
                  </div>
                  <div className="w-full max-w-[264px] rounded-xl bg-[#1C1410] border-2 border-dashed border-[#D97706]/55 px-4 py-3.5 my-1">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[#FCD34D]">
                      Sample Coupon Code
                    </div>
                    <div className="font-mono text-[20px] font-extrabold tracking-[0.14em] text-[#FFFBEB] mt-1">
                      PASTRY-GO
                    </div>
                    <div className="text-[10px] text-[#D6B896] mt-1">
                      Browser simulation · No real coupon issued
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-2 py-3">
                  <div className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                    Round Complete
                  </div>
                  <div className="text-[30px] font-black text-[#FFFBEB] leading-tight tracking-tight">
                    Score: {lastScore}
                  </div>
                  <div className="text-sm font-medium text-[#FDE68A]/85 max-w-[260px] mx-auto leading-relaxed">
                    Tap at least {PRESET.rewardMinimumScore} coffee bean to unlock the demo coupon.
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleReplay}
                className="mt-1 min-h-[44px] px-9 py-2.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold cursor-pointer transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#291E18]"
              >
                Play again
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full">
            <TapReactionGame
              key={roundKey}
              sessionId="preview-session"
              placementCode="preview-code"
              clientToken="preview-token"
              config={DEMO_CONFIG}
              experienceName={PRESET.experienceName}
              locationName={CAFE_NAME}
              colorMode={PRESET.colorMode}
              presentationSystem="v3_foundation"
              rewardMinimumScore={PRESET.rewardMinimumScore}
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
