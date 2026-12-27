'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { PlayableDemoId } from '@/lib/game-catalog';

export type DemoViewportMode = 'mobile' | 'desktop';
export type DemoLuckOutcomeMode = 'win' | 'no_win' | 'weighted';

export interface DemoRuntimeStateMessage {
  readonly catalogId: string;
  readonly presetId: string;
  readonly presetLabel: string;
  readonly presetScope: 'full' | 'shell_only' | 'default';
  readonly colorMode: 'light' | 'dark';
  readonly muted: boolean;
  readonly phase: 'start' | 'gameplay' | 'end' | 'reward';
  readonly reducedMotion: boolean;
  readonly experienceName: string;
  readonly brandName: string | null;
}

export interface DemoPlayerFrameProps {
  demoId: PlayableDemoId;
  iframeSrc: string;
  title: string;
  backgroundColor: string;
  accentColor: string;
  spinnerTrack: string;
  presetId?: string;
  viewportMode?: DemoViewportMode;
  luckOutcomeMode?: DemoLuckOutcomeMode;
  restartNonce?: number;
  onStateChange?: (state: DemoRuntimeStateMessage) => void;
  className?: string;
}

export function isValidDemoStateMessage(
  event: MessageEvent,
  expectedOrigin: string,
  expectedSource: Window | null,
  expectedDemoId: PlayableDemoId
): DemoRuntimeStateMessage | null {
  if (event.origin !== expectedOrigin) return null;
  if (!expectedSource || event.source !== expectedSource) return null;
  const payload = event.data;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;
  const candidate = payload as { type?: unknown; demoId?: unknown; snapshot?: unknown };
  if (candidate.type !== 'gf-demo-state') return null;
  if (candidate.demoId !== expectedDemoId) return null;
  if (!candidate.snapshot || typeof candidate.snapshot !== 'object') return null;
  const snap = candidate.snapshot as Record<string, unknown>;
  if (
    typeof snap.presetId !== 'string' ||
    (snap.colorMode !== 'light' && snap.colorMode !== 'dark') ||
    (snap.phase !== 'start' && snap.phase !== 'gameplay' && snap.phase !== 'end' && snap.phase !== 'reward')
  ) {
    return null;
  }
  return snap as unknown as DemoRuntimeStateMessage;
}

function resolveReadableTextColor(hexBg: string): string {
  const clean = hexBg.trim().replace(/^#/, '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return '#0F172A';
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const lum = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return lum < 0.4 ? '#F8FAFC' : '#0F172A';
}

export function DemoPlayerFrame({
  demoId,
  iframeSrc,
  title,
  backgroundColor,
  accentColor,
  spinnerTrack,
  presetId,
  viewportMode = 'mobile',
  luckOutcomeMode = 'win',
  restartNonce = 0,
  onStateChange,
  className = '',
}: DemoPlayerFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [bridgeConnected, setBridgeConnected] = useState(false);

  // Compute initial src only when demoId changes so preset/viewport switches happen via instant postMessage (zero iframe reload!)
  const resolvedInitialSrc = React.useMemo(() => {
    const qs = new URLSearchParams();
    if (presetId) qs.set('preset', presetId);
    qs.set('viewport', viewportMode);
    const str = qs.toString();
    return str ? `${iframeSrc}?${str}` : iframeSrc;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoId, iframeSrc]);

  useEffect(() => {
    setStatus('loading');
    setBridgeConnected(false);
  }, [resolvedInitialSrc]);

  useEffect(() => {
    const iframe = iframeRef.current;
    return () => {
      // Explicitly release iframe document, timers, rAF loops, and WebAudio strictly on unmount
      if (iframe) {
        try {
          iframe.src = 'about:blank';
        } catch {
          // Ignore cross-origin or detached iframe errors
        }
      }
    };
  }, []);

  const postCommand = useCallback(
    (cmd: Record<string, unknown>) => {
      const target = iframeRef.current?.contentWindow;
      if (!target) return;
      target.postMessage(
        {
          type: 'gf-demo-cmd',
          demoId,
          ...cmd,
        },
        window.location.origin
      );
    },
    [demoId]
  );

  // Sync preset changes seamlessly via postMessage once iframe bridge is connected
  useEffect(() => {
    if (!bridgeConnected || !presetId) return;
    postCommand({ cmd: 'set-preset', presetId });
  }, [presetId, bridgeConnected, postCommand]);

  // Sync viewport profile changes seamlessly via postMessage once iframe bridge is connected
  useEffect(() => {
    if (!bridgeConnected) return;
    postCommand({ cmd: 'set-viewport', viewportProfile: viewportMode });
  }, [viewportMode, bridgeConnected, postCommand]);

  // Sync Luck outcome simulation mode seamlessly via postMessage
  useEffect(() => {
    if (!bridgeConnected) return;
    postCommand({ cmd: 'set-luck-outcome', luckOutcomeMode });
  }, [luckOutcomeMode, bridgeConnected, postCommand]);

  // Trigger clean restart via postMessage (avoids full iframe reload!)
  useEffect(() => {
    if (!bridgeConnected || restartNonce === 0) return;
    postCommand({ cmd: 'restart' });
  }, [restartNonce, bridgeConnected, postCommand]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const snap = isValidDemoStateMessage(
        event,
        window.location.origin,
        iframeRef.current?.contentWindow ?? null,
        demoId
      );
      if (!snap) return;
      setBridgeConnected(true);
      setStatus('ready');
      onStateChange?.(snap);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [demoId, onStateChange]);

  return (
    <div
      data-testid="demo-player-frame"
      data-demo-id={demoId}
      data-viewport-mode={viewportMode}
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor }}
    >
      {status === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 p-6 text-center"
          style={{ backgroundColor, color: resolveReadableTextColor(backgroundColor) }}
        >
          <span
            className={`h-7 w-7 rounded-full border-[3px] ${
              prefersReducedMotion ? '' : 'animate-spin'
            }`}
            style={{
              borderColor: spinnerTrack,
              borderTopColor: accentColor,
            }}
            aria-hidden="true"
          />
          <span className="text-sm font-medium opacity-90">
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
          <p className="m-0 text-sm font-semibold">
            Unable to load {title} right now.
          </p>
          <button
            type="button"
            onClick={() => setStatus('loading')}
            className="min-h-[42px] cursor-pointer rounded-full border-0 px-5 text-sm font-bold text-white"
            style={{ backgroundColor: accentColor }}
          >
            Retry demo
          </button>
        </div>
      )}

      <iframe
        key={demoId}
        ref={iframeRef}
        title={title}
        src={resolvedInitialSrc}
        sandbox="allow-scripts allow-same-origin"
        scrolling="no"
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
        className={`block h-full w-full overflow-hidden border-0 transition-opacity ${
          prefersReducedMotion ? 'duration-0' : 'duration-200'
        } ${status === 'ready' ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundColor }}
      />
    </div>
  );
}
