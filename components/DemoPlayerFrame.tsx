'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { PlayableDemoId } from '@/lib/game-catalog';

const MIN_DEMO_HEIGHT = 120;
const MAX_DEMO_HEIGHT = 1600;

export interface DemoPlayerFrameProps {
  demoId: PlayableDemoId;
  iframeSrc: string;
  title: string;
  backgroundColor: string;
  accentColor: string;
  spinnerTrack: string;
  initialHeight?: number;
  reloadNonce?: number;
  className?: string;
}

export function isValidDemoHeightMessage(
  event: MessageEvent,
  expectedOrigin: string,
  expectedSource: Window | null,
  expectedDemoId: PlayableDemoId
): number | null {
  if (event.origin !== expectedOrigin) return null;
  if (!expectedSource || event.source !== expectedSource) return null;
  const payload = event.data;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;
  const candidate = payload as { type?: unknown; demoId?: unknown; height?: unknown };
  if (candidate.type !== 'gamiflow-demo-height') return null;
  if (candidate.demoId !== expectedDemoId) return null;
  if (typeof candidate.height !== 'number' || !Number.isFinite(candidate.height)) return null;
  if (candidate.height < MIN_DEMO_HEIGHT || candidate.height > MAX_DEMO_HEIGHT) return null;
  return Math.ceil(candidate.height) + 4;
}

export function DemoPlayerFrame({
  demoId,
  iframeSrc,
  title,
  backgroundColor,
  accentColor,
  spinnerTrack,
  initialHeight = 560,
  reloadNonce = 0,
  className = '',
}: DemoPlayerFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [frameHeight, setFrameHeight] = useState(initialHeight);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    setFrameHeight(initialHeight);
    setStatus('loading');
  }, [demoId, iframeSrc, initialHeight, reloadNonce]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const nextHeight = isValidDemoHeightMessage(
        event,
        window.location.origin,
        iframeRef.current?.contentWindow ?? null,
        demoId
      );
      if (nextHeight === null) return;
      setFrameHeight((prev) => (Math.abs(prev - nextHeight) <= 1 ? prev : nextHeight));
      setStatus('ready');
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [demoId, reloadNonce]);

  return (
    <div
      className={`relative w-full max-w-[520px] mx-auto overflow-hidden ${className}`}
      style={{ minHeight: `${frameHeight}px`, backgroundColor }}
    >
      {status === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 p-6 text-center"
          style={{ backgroundColor }}
        >
          <span
            className={`w-7 h-7 rounded-full border-[3px] ${
              prefersReducedMotion ? '' : 'animate-spin'
            }`}
            style={{
              borderColor: spinnerTrack,
              borderTopColor: accentColor,
            }}
            aria-hidden="true"
          />
          <span className="text-sm font-medium opacity-80">
            Loading {title}…
          </span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-6 text-center"
          style={{ backgroundColor }}
        >
          <p className="text-sm font-semibold m-0">
            Unable to load {title} right now.
          </p>
          <button
            type="button"
            onClick={() => setStatus('loading')}
            className="rounded-full px-5 min-h-[42px] text-sm font-bold text-white border-0 cursor-pointer"
            style={{ backgroundColor: accentColor }}
          >
            Retry demo
          </button>
        </div>
      )}

      <iframe
        key={`${demoId}-${reloadNonce}`}
        ref={iframeRef}
        title={title}
        src={iframeSrc}
        sandbox="allow-scripts allow-same-origin"
        scrolling="no"
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
        className={`block w-full border-0 overflow-hidden transition-opacity ${
          prefersReducedMotion ? 'duration-0' : 'duration-200'
        } ${status === 'ready' ? 'opacity-100' : 'opacity-0'}`}
        style={{
          height: `${frameHeight}px`,
          backgroundColor,
        }}
      />
    </div>
  );
}
