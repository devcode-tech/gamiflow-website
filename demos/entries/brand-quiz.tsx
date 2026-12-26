import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getDefaultBrandQuizConfig } from '@gamiflow/engage-core/games/brand-quiz';
import { BrandQuizGame } from '@/features/engage/games/brand-quiz/BrandQuizGame';

const QUIZ_CONFIG = {
  ...getDefaultBrandQuizConfig(),
  content: {
    title: 'Roast & Blend Quiz',
    subtitle: 'Three quick espresso trivia questions for a sample café reward.',
    instructions: 'Select the best answer for each question to complete the isolated round.',
    startButtonText: 'Start Quiz',
    successTitle: 'Quiz Complete!',
    successMessage: 'Isolated preview round complete — live campaigns grade answers server-side.',
    retryButtonText: 'Play Again',
  },
  questions: [
    {
      id: 'q_roast',
      text: 'Which brewing ratio is closest to a classic double espresso?',
      options: [
        { id: 'opt_1_2', text: '1:2 coffee dose to liquid espresso yield' },
        { id: 'opt_1_16', text: '1:16 coarse pour-over immersion' },
        { id: 'opt_1_25', text: '1:25 cold concentrate dilution' },
      ],
      correctOptionId: 'opt_1_2',
      explanation: 'Balanced espresso typically targets around a 1:2 dose-to-yield ratio.',
    },
    {
      id: 'q_temp',
      text: 'What water temperature range brings out sweet espresso extraction?',
      options: [
        { id: 'opt_55', text: '55–65 °C' },
        { id: 'opt_90', text: '90–96 °C' },
        { id: 'opt_110', text: '110–120 °C' },
      ],
      correctOptionId: 'opt_90',
      explanation: 'Brewing between 90–96 °C extracts sweetness cleanly without scorching.',
    },
    {
      id: 'q_milk',
      text: 'Why do micro-foam bubbles matter for flat whites and lattes?',
      options: [
        { id: 'opt_velvet', text: 'Velvety texture that integrates smoothly with crema' },
        { id: 'opt_freeze', text: 'They freeze the shot instantly' },
        { id: 'opt_decaf', text: 'They remove caffeine from espresso' },
      ],
      correctOptionId: 'opt_velvet',
      explanation: 'Fine micro-foam blends with espresso crema for a silky mouthfeel.',
    },
  ],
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

function BrandQuizStaticDemo() {
  const [roundKey, setRoundKey] = useState(0);
  const [result, setResult] = useState<{ score: number } | null>(null);
  const containerRef = useAutoFrameHeight('brand-quiz', `${roundKey}-${result?.score ?? 'playing'}`);

  const handleReplay = () => {
    setResult(null);
    setRoundKey((k) => k + 1);
  };

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#0F172A] text-[#F8FAFC] flex flex-col items-center justify-center px-3 py-5 sm:px-5 sm:py-6 font-sans"
    >
      <div className="w-full max-w-[420px] flex flex-col gap-3">
        {result !== null ? (
          <div
            role="status"
            aria-live="polite"
            data-result-kind="win"
            className="rounded-[22px] border border-[#6366F1]/40 bg-[#1E293B] overflow-hidden text-center flex flex-col shadow-[0_20px_48px_-18px_rgba(15,23,42,0.75)]"
          >
            <div className="bg-gradient-to-r from-[#4338CA] via-[#6366F1] to-[#4338CA] px-5 py-2.5 flex items-center justify-between text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                Roast &amp; Bloom Café
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                Simulated Pass
              </span>
            </div>

            <div className="px-6 py-8 flex flex-col items-center justify-center gap-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#6366F1]/20 border border-[#818CF8]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C7D2FE]">
                Quiz Complete
              </div>
              <div className="space-y-1.5">
                <div className="text-[34px] font-black text-white leading-none tracking-tight">
                  Score: {result.score} / 3
                </div>
                <div className="text-sm font-medium text-[#CBD5E1]">
                  Simulated Barista Perk Unlocked
                </div>
              </div>
              <div className="w-full max-w-[264px] rounded-xl bg-[#0F172A] border-2 border-dashed border-[#6366F1]/50 px-4 py-3.5 my-1">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-[#A5B4FC]">
                  Sample Coupon Code
                </div>
                <div className="font-mono text-[20px] font-extrabold tracking-[0.14em] text-white mt-1">
                  ROAST-QUIZ
                </div>
                <div className="text-[10px] text-[#94A3B8] mt-1">
                  Browser simulation · No real coupon issued
                </div>
              </div>

              <button
                type="button"
                onClick={handleReplay}
                className="mt-1 min-h-[44px] px-9 py-2.5 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold cursor-pointer transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E293B]"
              >
                Play again
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full">
            <BrandQuizGame
              key={roundKey}
              sessionId="preview-session"
              placementCode="preview-code"
              clientToken="preview-token"
              config={QUIZ_CONFIG}
              experienceName="Roast & Blend Quiz"
              locationName="Roast & Bloom Café"
              colorMode="dark"
              presentationSystem="v3_foundation"
              preview={true}
              hideGamiflowBranding={true}
              onComplete={({ score }) => setResult({ score })}
            />
          </div>
        )}
      </div>
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<BrandQuizStaticDemo />);
}
