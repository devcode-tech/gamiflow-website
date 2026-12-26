'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  DemoPlayerFrame,
  type DemoViewportMode,
} from '@/components/DemoPlayerFrame';
import { PLAYABLE_DEMOS, type PlayableDemoId } from '@/lib/game-catalog';

export const GAME_CARD_FOCUS_KEY = 'gamiflow-focus-game-card';

export interface StaticDemoViewProps {
  demoId: PlayableDemoId;
  focusCardId: `play-${PlayableDemoId}`;
  iframeSrc: string;
  title: string;
  theme: {
    pageBg: string;
    pageText: string;
    border: string;
    accent: string;
    spinnerTrack: string;
    backHoverBg: string;
  };
  initialHeight?: number;
}

export function StaticDemoView({
  demoId,
  focusCardId,
  iframeSrc,
  title,
  theme,
}: StaticDemoViewProps) {
  const demo = PLAYABLE_DEMOS[demoId];
  const [presetId, setPresetId] = useState(demo.defaultPresetId);
  const [viewportMode, setViewportMode] = useState<DemoViewportMode>('mobile');
  const [restartNonce, setRestartNonce] = useState(0);

  const handleBackClick = () => {
    try {
      window.sessionStorage.setItem(GAME_CARD_FOCUS_KEY, focusCardId);
    } catch {
      // Safe ignore in restricted storage contexts
    }
  };

  return (
    <div
      className="h-dvh w-full flex flex-col overflow-hidden"
      style={{ backgroundColor: theme.pageBg, color: theme.pageText }}
    >
      <header
        className="w-full border-b shrink-0"
        style={{ borderColor: theme.border, backgroundColor: theme.pageBg }}
      >
        <div className="w-full max-w-6xl mx-auto px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link
              href="/#game-preview"
              scroll={false}
              onClick={handleBackClick}
              data-testid="back-to-games"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 -ml-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 no-underline"
              style={{
                color: theme.pageText,
                outlineColor: theme.accent,
              }}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to games</span>
            </Link>

            <div role="group" aria-label="Theme presets" className="inline-flex items-center gap-1 overflow-x-auto">
              {demo.presets.map((preset) => {
                const selected = preset.presetId === presetId;
                return (
                  <button
                    key={preset.presetId}
                    type="button"
                    aria-pressed={selected}
                    data-testid={`preset-btn-${preset.presetId}`}
                    onClick={() => setPresetId(preset.presetId)}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 h-7 text-[11px] font-bold border cursor-pointer transition-colors whitespace-nowrap"
                    style={{
                      borderColor: selected ? theme.accent : theme.border,
                      backgroundColor: selected ? theme.accent : 'transparent',
                      color: selected ? '#FFFFFF' : theme.pageText,
                    }}
                  >
                    <span>{preset.shortLabel}</span>
                    {preset.previewOnly && (
                      <span className="rounded-full bg-amber-400/25 px-1.5 text-[9px] font-bold">
                        Preview-Only
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="hidden md:inline-flex items-center gap-1">
              {(['mobile', 'desktop'] as const).map((vp) => (
                <button
                  key={vp}
                  type="button"
                  aria-pressed={viewportMode === vp}
                  onClick={() => setViewportMode(vp)}
                  className="rounded-full px-2.5 h-7 text-[11px] font-bold border cursor-pointer capitalize"
                  style={{
                    borderColor: viewportMode === vp ? theme.accent : theme.border,
                    backgroundColor: viewportMode === vp ? theme.accent : 'transparent',
                    color: viewportMode === vp ? '#FFFFFF' : theme.pageText,
                  }}
                >
                  {vp}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setRestartNonce((n) => n + 1)}
              className="rounded-full px-3 h-7 text-[11px] font-bold border cursor-pointer"
              style={{ borderColor: theme.border, color: theme.pageText, backgroundColor: 'transparent' }}
            >
              Restart
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 min-h-0 w-full flex items-center justify-center p-0 sm:p-3 overflow-hidden">
        <div
          className={
            viewportMode === 'mobile'
              ? 'h-full w-full sm:w-[420px] sm:max-h-[760px] sm:rounded-[22px] sm:shadow-2xl overflow-hidden'
              : 'h-full w-full max-w-[1040px] sm:rounded-[22px] sm:shadow-2xl overflow-hidden'
          }
        >
          <DemoPlayerFrame
            demoId={demoId}
            iframeSrc={iframeSrc}
            title={title}
            backgroundColor={theme.pageBg}
            accentColor={theme.accent}
            spinnerTrack={theme.spinnerTrack}
            presetId={presetId}
            viewportMode={viewportMode}
            restartNonce={restartNonce}
          />
        </div>
      </main>
    </div>
  );
}
