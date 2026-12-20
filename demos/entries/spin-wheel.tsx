import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  DEFAULT_SPIN_WHEEL_CONFIG,
  buildDefaultSpinWheelSectors,
  type LuckRendererViewPhase,
  type LuckVisualOutcome,
  type SpinWheelConfig,
} from '@gamiflow/engage-core/games/luck';
import { SpinWheelRenderer } from '@/features/engage/games/luck/SpinWheelRenderer';

const CAFE_NAME = 'Roast & Bloom Café';
// Short label fits every wheel sector cleanly with zero ellipsis truncation
const WHEEL_PRIZE_LABEL = '15% Off';
const SAMPLE_REWARD_DESC = '15% off any handcrafted latte at Roast & Bloom Café.';

const DEMO_CONFIG: SpinWheelConfig = {
  ...DEFAULT_SPIN_WHEEL_CONFIG,
  spinButtonLabel: 'SPIN',
  sectors: buildDefaultSpinWheelSectors(WHEEL_PRIZE_LABEL, 4),
};

const CAFE_PALETTE = {
  primaryColor: '#B45309',
  accentColor: '#D97706',
  backgroundColor: '#FBF6F0',
  cardColor: '#FFFFFF',
  textColor: '#2C1A12',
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

function SpinWheelStaticDemo() {
  const [roundKey, setRoundKey] = useState(0);
  const [viewPhase, setViewPhase] = useState<LuckRendererViewPhase>('ready');
  const [outcome, setOutcome] = useState<LuckVisualOutcome | null>(null);
  const [showResult, setShowResult] = useState(false);
  const settleDelayRef = useRef<number | null>(null);
  const containerRef = useAutoFrameHeight('spin-wheel', `${roundKey}-${viewPhase}-${showResult}`);

  useEffect(() => {
    return () => {
      if (settleDelayRef.current !== null) {
        window.clearTimeout(settleDelayRef.current);
      }
    };
  }, []);

  const handleCommitPlay = () => {
    if (viewPhase !== 'ready') return;
    const landingSectorIndex = Math.floor(Math.random() * DEMO_CONFIG.sectors.length);
    const landed = DEMO_CONFIG.sectors[landingSectorIndex];
    const isWin = landed?.kind === 'win';
    setOutcome({
      kind: isWin ? 'win' : 'no_win',
      committedAt: new Date().toISOString(),
      landingSectorIndex,
    });
    setViewPhase(isWin ? 'committed_win' : 'committed_no_win');
  };

  const handlePresentationSettled = () => {
    if (settleDelayRef.current !== null) {
      window.clearTimeout(settleDelayRef.current);
    }
    settleDelayRef.current = window.setTimeout(() => {
      settleDelayRef.current = null;
      setShowResult(true);
    }, 550);
  };

  const handleReplay = () => {
    if (settleDelayRef.current !== null) {
      window.clearTimeout(settleDelayRef.current);
      settleDelayRef.current = null;
    }
    setShowResult(false);
    setOutcome(null);
    setViewPhase('ready');
    setRoundKey((k) => k + 1);
  };

  const isWin = outcome?.kind === 'win';

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#FBF6F0] text-[#2C1A12] flex flex-col items-center justify-center px-3 py-5 sm:px-5 sm:py-6 font-sans"
    >
      <div className="w-full max-w-[400px] flex flex-col gap-3">
        {showResult ? (
          <div
            role="status"
            data-result-kind={isWin ? 'win' : 'no_win'}
            className="rounded-2xl border-2 border-dashed border-[#C8A682] bg-white px-6 py-9 text-center flex flex-col items-center gap-4 shadow-xs"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#92400E]">
              {CAFE_NAME}
            </div>
            {isWin ? (
              <>
                <div className="space-y-1.5">
                  <div className="text-[38px] font-black text-[#2C1A12] leading-none tracking-tight">
                    {WHEEL_PRIZE_LABEL}
                  </div>
                  <div className="text-sm font-semibold text-[#6B4F3B]">
                    Any handcrafted latte
                  </div>
                </div>
                <div className="w-full max-w-[250px] rounded-xl bg-[#FBF6F0] border border-[#E8D8C8] px-4 py-3.5 my-1">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[#9A7B63]">
                    Demo coupon
                  </div>
                  <div className="font-mono text-[19px] font-extrabold tracking-[0.14em] text-[#2C1A12] mt-1">
                    BLOOM-15
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2 py-2">
                <div className="text-[28px] font-black text-[#2C1A12] leading-tight tracking-tight">
                  Try again next time
                </div>
                <div className="text-sm font-medium text-[#6B4F3B] max-w-[260px] mx-auto leading-relaxed">
                  The wheel landed on Try Again — no coupon this round.
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={handleReplay}
              className="mt-1 px-9 py-3 rounded-full bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-bold cursor-pointer transition-colors"
            >
              Play again
            </button>
          </div>
        ) : (
          <SpinWheelRenderer
            key={roundKey}
            presentationVariant="premium"
            config={DEMO_CONFIG}
            viewPhase={viewPhase}
            outcome={outcome}
            isRestored={false}
            offerSummary={{
              title: WHEEL_PRIZE_LABEL,
              description: SAMPLE_REWARD_DESC,
            }}
            claimLifecycleState={isWin ? 'issued' : 'none'}
            reducedMotion={false}
            colorMode="light"
            palette={CAFE_PALETTE}
            experienceName="Morning Spin"
            locationName={CAFE_NAME}
            onCommitPlay={handleCommitPlay}
            onPresentationSettled={handlePresentationSettled}
          />
        )}
      </div>
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<SpinWheelStaticDemo />);
}
