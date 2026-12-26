import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { LuckRendererViewPhase, LuckVisualOutcome } from '@gamiflow/engage-core/games/luck';
import { useResolvedEngageAudio } from '@gamiflow/engage-player';
import { LuckAudioProvider } from '@/features/engage/games/luck/luck-audio-context';
import { SpinWheelRenderer } from '@/features/engage/games/luck/SpinWheelRenderer';
import {
  SPIN_WHEEL_MORNING_ATELIER_PRESET,
  buildSpinWheelPresetConfig,
} from '@/features/engage/games/luck/spin-wheel-presets';

const PRESET = SPIN_WHEEL_MORNING_ATELIER_PRESET;
const CAFE_NAME = PRESET.locationName;
const WHEEL_PRIZE_LABEL = PRESET.defaultWinLabel;
const SAMPLE_REWARD_DESC = '15% off any handcrafted latte at Roast & Bloom Café.';

const DEMO_CONFIG = buildSpinWheelPresetConfig(PRESET);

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

  const previewAudio = useResolvedEngageAudio(
    useMemo(
      () => ({
        enabled: true,
        masterMuted: true,
        masterVolume: 0.75,
        respectReducedMotion: true,
        bgm: { enabled: false, builtinTrackId: null, assetRefId: null, volume: 0.3, loop: true },
        eventSounds: {
          tap: { enabled: true, builtinSoundId: 'soft_click', assetRefId: null, volume: 0.65 },
          hit: { enabled: true, builtinSoundId: 'pop', assetRefId: null, volume: 0.75 },
          win: { enabled: true, builtinSoundId: 'fanfare', assetRefId: null, volume: 0.8 },
          coupon: { enabled: true, builtinSoundId: 'gentle_bell', assetRefId: null, volume: 0.75 },
        },
      }),
      []
    ),
    { reducedMotion: false, scopeKey: 'demo:spin-wheel', persistSessionMute: false }
  );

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
    <LuckAudioProvider audio={previewAudio}>
      <div
        ref={containerRef}
        className="w-full bg-[#FBF6F0] text-[#2C1A12] flex flex-col items-center justify-center px-3 py-5 sm:px-5 sm:py-6 font-sans"
      >
        <div className="w-full max-w-[420px] flex flex-col gap-3">
          {showResult ? (
            <div
              role="status"
              aria-live="polite"
              data-result-kind={isWin ? 'win' : 'no_win'}
              className="rounded-[22px] border border-[#E5D3BE] bg-white overflow-hidden shadow-[0_18px_40px_-18px_rgba(44,26,18,0.22)] text-center flex flex-col"
            >
              <div className="bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#B45309] px-5 py-2.5 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  {CAFE_NAME}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                  Simulated Pass
                </span>
              </div>

              <div className="px-6 py-8 flex flex-col items-center gap-4">
                {isWin ? (
                  <>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] border border-[#F59E0B]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#92400E]">
                      <span className="size-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
                      Simulated Prize Unlocked
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[40px] font-black text-[#2C1A12] leading-none tracking-tight">
                        {WHEEL_PRIZE_LABEL}
                      </div>
                      <div className="text-sm font-semibold text-[#6B4F3B]">
                        Any handcrafted latte
                      </div>
                    </div>
                    <div className="w-full max-w-[264px] rounded-xl border-2 border-dashed border-[#D6B896] bg-[#FBF6F0] px-4 py-3.5 my-1">
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-[#9A7B63]">
                        Sample Coupon Code
                      </div>
                      <div className="font-mono text-[20px] font-extrabold tracking-[0.14em] text-[#2C1A12] mt-1">
                        BLOOM-15
                      </div>
                      <div className="text-[10px] text-[#8C6D53] mt-1">
                        Browser simulation · No real coupon issued
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-2 py-3">
                    <div className="inline-flex items-center rounded-full bg-[#F5EFE8] border border-[#E5D3BE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6B4F3B]">
                      Round Complete
                    </div>
                    <div className="text-[28px] font-black text-[#2C1A12] leading-tight tracking-tight">
                      Try again next time
                    </div>
                    <div className="text-sm font-medium text-[#6B4F3B] max-w-[260px] mx-auto leading-relaxed">
                      The wheel landed on Try Again — no simulated coupon this round.
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleReplay}
                  className="mt-1 min-h-[44px] px-9 py-2.5 rounded-full bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-bold cursor-pointer transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-offset-2"
                >
                  Play again
                </button>
              </div>
            </div>
          ) : (
            <SpinWheelRenderer
              key={roundKey}
              presentationVariant={PRESET.presentationVariant}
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
              colorMode={PRESET.colorMode}
              palette={PRESET.palette}
              experienceName={PRESET.experienceName}
              locationName={CAFE_NAME}
              onCommitPlay={handleCommitPlay}
              onPresentationSettled={handlePresentationSettled}
            />
          )}
        </div>
      </div>
    </LuckAudioProvider>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<SpinWheelStaticDemo />);
}
