'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';

export const GAME_CARD_FOCUS_KEY = 'gamiflow-focus-game-card';

export interface StaticDemoViewProps {
  demoId: 'spin-wheel' | 'tap-reaction';
  focusCardId: 'play-spin-wheel' | 'play-tap-reaction';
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
  initialHeight = 560,
}: StaticDemoViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [frameHeight, setFrameHeight] = useState(initialHeight);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; demoId?: string; height?: number } | null;
      if (!data || data.type !== 'gamiflow-demo-height') return;
      if (data.demoId === demoId && typeof data.height === 'number' && data.height > 120) {
        const next = Math.ceil(data.height) + 4;
        setFrameHeight((prev) => (Math.abs(prev - next) <= 1 ? prev : next));
        setLoaded(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [demoId]);

  const handleBackClick = () => {
    try {
      window.sessionStorage.setItem(GAME_CARD_FOCUS_KEY, focusCardId);
    } catch {
      // Safe ignore in restricted storage contexts
    }
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col font-['Inter_Tight',_sans-serif]"
      style={{ backgroundColor: theme.pageBg, color: theme.pageText }}
    >
      <header
        className="w-full border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.pageBg }}
      >
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            href="/#game-preview"
            scroll={false}
            onClick={handleBackClick}
            data-testid="back-to-games"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 -ml-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: theme.pageText,
              outlineColor: theme.accent,
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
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
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide"
            style={{
              borderColor: theme.border,
              color: theme.pageText,
              opacity: 0.85,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: theme.accent }}
              aria-hidden="true"
            />
            <span>Isolated simulation</span>
          </span>
        </div>
      </header>

      <main className="flex-1 w-full flex flex-col items-center justify-start px-0 sm:px-4 py-2 sm:py-6">
        <div
          className="relative w-full max-w-[520px] overflow-hidden"
          style={{ minHeight: `${frameHeight}px` }}
        >
          {!loaded && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 p-6 text-center"
              style={{ backgroundColor: theme.pageBg }}
            >
              <span
                className={`w-7 h-7 rounded-full border-[3px] ${
                  prefersReducedMotion ? '' : 'animate-spin'
                }`}
                style={{
                  borderColor: theme.spinnerTrack,
                  borderTopColor: theme.accent,
                }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium opacity-80">
                Loading {title}…
              </span>
            </div>
          )}

          <iframe
            title={title}
            src={iframeSrc}
            sandbox="allow-scripts allow-same-origin"
            scrolling="no"
            onLoad={() => setLoaded(true)}
            className={`block w-full border-0 overflow-hidden transition-opacity ${
              prefersReducedMotion ? 'duration-0' : 'duration-200'
            } ${loaded ? 'opacity-100' : 'opacity-0'}`}
            style={{
              height: `${frameHeight}px`,
              backgroundColor: theme.pageBg,
            }}
          />
        </div>
      </main>
    </div>
  );
}
