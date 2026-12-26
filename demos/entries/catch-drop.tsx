import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { EngagePalette } from '@gamiflow/engage-core';
import { ArcadeGame } from '@/features/engage/games/arcade/ArcadeGame';

const DEMO_PALETTE: EngagePalette = {
  primaryColor: '#2563EB',
  accentColor: '#F59E0B',
  backgroundColor: '#F6F7FB',
  cardColor: '#FFFFFF',
  textColor: '#1E293B',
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

function CatchDropStaticDemo() {
  const [roundKey, setRoundKey] = useState(0);
  const [phase, setPhase] = useState<'start' | 'gameplay' | 'end'>('start');
  const containerRef = useAutoFrameHeight('catch-drop', `${roundKey}-${phase}`);

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#F6F7FB] text-[#1E293B] flex flex-col items-center justify-center px-3 py-5 sm:px-5 sm:py-6 font-sans"
    >
      <div className="w-full max-w-[420px] flex flex-col gap-3 rounded-[22px] border border-[#CBD5E1] bg-white p-4 sm:p-5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.14)]">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F1F5F9]">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8]">
              Roast &amp; Bloom Café
            </div>
            <h2 className="m-0 text-[18px] font-extrabold text-[#0F172A] leading-tight">
              Catch Drop — Orchard Harvest
            </h2>
          </div>
          <span className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8] uppercase tracking-wider shrink-0">
            Simulation
          </span>
        </div>

        <ArcadeGame
          key={roundKey}
          game="catch"
          config={{ difficulty: 'Medium', seconds: 20, speed: 1, mode: null }}
          text={{
            title: 'Catch Drop',
            tagline: 'Roast & Bloom Café',
            instructions: 'Slide or use arrow keys to catch falling fruit and dodge bombs.',
          }}
          palette={DEMO_PALETTE}
          colorMode="light"
          embedded={true}
          offerText="Catch oranges & berries before time runs out."
          onPhaseChange={setPhase}
        />

        {phase === 'end' && (
          <div className="pt-2 border-t border-[#F1F5F9] flex flex-col items-center gap-2 text-center">
            <div className="w-full rounded-xl border border-dashed border-[#93C5FD] bg-[#EFF6FF]/60 px-4 py-2.5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#1D4ED8]">
                Sample Completion Pass · CATCH-WIN
              </div>
              <div className="text-[10.5px] text-[#475569] mt-0.5">
                Browser simulation · No real coupon issued
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPhase('start');
                setRoundKey((k) => k + 1);
              }}
              className="mt-1 min-h-[42px] px-7 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold border-0 cursor-pointer transition-colors"
            >
              Reset demo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<CatchDropStaticDemo />);
}
