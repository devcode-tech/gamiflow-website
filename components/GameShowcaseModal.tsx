'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import {
  DemoPlayerFrame,
  type DemoLuckOutcomeMode,
  type DemoRuntimeStateMessage,
  type DemoViewportMode,
} from '@/components/DemoPlayerFrame';
import {
  GAME_CATEGORY_LABELS,
  PLAYABLE_DEMO_LIST,
  PLAYABLE_DEMOS,
  type GameCatalogItem,
  type PlayableDemoId,
} from '@/lib/game-catalog';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export type ShowcaseModalState =
  | { mode: 'play'; demoId: PlayableDemoId }
  | { mode: 'preview'; item: GameCatalogItem }
  | null;

interface GameShowcaseModalProps {
  state: ShowcaseModalState;
  onSwitchDemo: (demoId: PlayableDemoId) => void;
  onClose: () => void;
}

export function GameShowcaseModal({
  state,
  onSwitchDemo,
  onClose,
}: GameShowcaseModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const isOpen = state !== null;
  const activeDemoId = state?.mode === 'play' ? state.demoId : null;
  const activeDemo = activeDemoId ? PLAYABLE_DEMOS[activeDemoId] : null;

  const [presetSelection, setPresetSelection] = useState<{ demoId: PlayableDemoId; presetId: string } | null>(null);
  const [viewportMode, setViewportMode] = useState<DemoViewportMode>('mobile');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInspector, setShowInspector] = useState(false);
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);
  const [luckOutcomeMode, setLuckOutcomeMode] = useState<DemoLuckOutcomeMode>('win');
  const [restartNonce, setRestartNonce] = useState(0);
  const [runtimeState, setRuntimeState] = useState<DemoRuntimeStateMessage | null>(null);

  const presetId =
    activeDemo && presetSelection?.demoId === activeDemo.demoId
      ? presetSelection.presetId
      : (activeDemo?.defaultPresetId ?? 'clean_default');
  const setPresetId = (nextPresetId: string) => {
    if (!activeDemoId) return;
    setPresetSelection({ demoId: activeDemoId, presetId: nextPresetId });
  };

  // Reset transient controls cleanly whenever switching demos
  useEffect(() => {
    if (!activeDemo) return;
    setLuckOutcomeMode('win');
    setRestartNonce(0);
    setRuntimeState(null);
    setMobileDetailsOpen(false);
  }, [activeDemo]);

  // Body scroll lock, Escape handling (exit fullscreen first or close), and Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    savedScrollYRef.current = window.scrollY;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' });
      const prevFocus = previousFocusRef.current;
      if (prevFocus && prevFocus.isConnected && typeof prevFocus.focus === 'function') {
        window.requestAnimationFrame(() => {
          prevFocus.focus({ preventScroll: true });
        });
      }
    };
  }, [isOpen, isFullscreen, onClose]);

  if (!state) return null;

  const isPlay = state.mode === 'play';
  const previewItem = !isPlay ? state.item : null;
  const activePreset = activeDemo?.presets.find((p) => p.presetId === presetId) ?? activeDemo?.presets[0];

  const shellDimensions = !isPlay
    ? 'sm:max-w-[680px] sm:h-auto sm:max-h-[calc(100dvh-32px)] sm:rounded-[24px]'
    : isFullscreen
      ? 'max-w-none h-[100dvh] max-h-[100dvh] rounded-none'
      : viewportMode === 'desktop'
        ? 'sm:max-w-[1180px] h-[100dvh] sm:h-[min(860px,calc(100dvh-24px))] sm:rounded-[22px]'
        : 'sm:max-w-[980px] h-[100dvh] sm:h-[min(840px,calc(100dvh-24px))] sm:rounded-[22px]';

  return (
    <div
      data-testid="showcase-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[100] bg-[#0F172A]/65 flex items-stretch sm:items-center justify-center ${
        prefersReducedMotion ? '' : 'transition-opacity duration-150'
      } ${
        isFullscreen ? 'p-0' : 'p-0 sm:p-3'
      }`}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gf-showcase-modal-title"
        className={`w-full bg-white flex flex-col overflow-hidden shadow-[0_32px_80px_-16px_rgba(15,23,42,0.5)] ${shellDimensions}`}
      >
        {/* Row 1: Compact Preview Navigation Bar (Strictly OUTSIDE game viewport) */}
        <div className="min-h-[50px] px-2.5 sm:px-4 py-1.5 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-2 shrink-0">
          <div className={`${isPlay ? 'sr-only' : 'flex'} items-center gap-2 min-w-0 shrink-0`}>
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB] shrink-0" aria-hidden="true" />
            <h2
              id="gf-showcase-modal-title"
              className="m-0 text-[14px] font-bold text-[#0F172A] truncate max-w-[175px]"
            >
              {isPlay ? (runtimeState?.experienceName || activeDemo?.campaignTitle) : previewItem?.title}
            </h2>
          </div>

          {isPlay && activeDemo && (
            <div
              role="group"
              aria-label="Switch playable demo"
              className="min-w-0 flex-1 inline-flex items-center bg-[#F1F5F9] rounded-full p-0.5 gap-0.5 overflow-x-auto"
            >
              {PLAYABLE_DEMO_LIST.map((demo) => {
                const selected = demo.demoId === activeDemo.demoId;
                return (
                  <button
                    key={demo.demoId}
                    ref={selected ? (el) => { el?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } : undefined}
                    type="button"
                    aria-pressed={selected}
                    data-testid={`switch-demo-${demo.demoId}`}
                    onClick={() => {
                      if (!selected) onSwitchDemo(demo.demoId);
                    }}
                    className={`rounded-full px-2.5 sm:px-3 min-h-[32px] text-[11.5px] sm:text-[12px] font-bold border-0 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'bg-transparent text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {demo.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-1 shrink-0">
            {isPlay && (
              <>
                {/* Desktop / Mobile preview toggle */}
                <div
                  role="group"
                  aria-label="Preview viewport"
                  className="hidden md:inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
                >
                  <button
                    type="button"
                    aria-pressed={viewportMode === 'mobile'}
                    data-testid="viewport-mobile-btn"
                    onClick={() => setViewportMode('mobile')}
                    title="Mobile viewport"
                    className={`px-2.5 h-7 rounded-full text-[11px] font-bold border-0 cursor-pointer transition-colors ${
                      viewportMode === 'mobile'
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-transparent text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Mobile
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewportMode === 'desktop'}
                    data-testid="viewport-desktop-btn"
                    onClick={() => setViewportMode('desktop')}
                    title="Desktop viewport"
                    className={`px-2.5 h-7 rounded-full text-[11px] font-bold border-0 cursor-pointer transition-colors ${
                      viewportMode === 'desktop'
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-transparent text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Desktop
                  </button>
                </div>

                {/* Spec inspector toggle (desktop) */}
                <button
                  type="button"
                  data-testid="toggle-inspector-btn"
                  aria-pressed={showInspector}
                  onClick={() => setShowInspector((s) => !s)}
                  title={showInspector ? 'Hide details rail' : 'Show details rail'}
                  className={`hidden lg:inline-flex items-center px-2.5 h-8 rounded-full border text-[11px] font-bold cursor-pointer transition-colors ${
                    showInspector
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  Specs
                </button>

                {/* Fullscreen toggle */}
                <button
                  type="button"
                  data-testid="fullscreen-demo-btn"
                  aria-pressed={isFullscreen}
                  onClick={() => setIsFullscreen((f) => !f)}
                  aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Enter fullscreen preview'}
                  title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
                  className="hidden sm:inline-flex w-8 h-8 rounded-full border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#0F172A] items-center justify-center cursor-pointer transition-colors"
                >
                  {isFullscreen ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="4 14 10 14 10 20" />
                      <polyline points="20 10 14 10 14 4" />
                      <line x1="14" y1="10" x2="21" y2="3" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                  )}
                </button>

                {/* Restart button */}
                <button
                  type="button"
                  data-testid="replay-demo-btn"
                  onClick={() => setRestartNonce((n) => n + 1)}
                  aria-label="Restart demo"
                  title="Restart demo"
                  className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#0F172A] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
              </>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              data-testid="close-showcase-btn"
              onClick={onClose}
              aria-label="Close overlay"
              title="Close (Esc)"
              className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#0F172A] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Row 2: One-Click Theme Preset Switcher (Strictly OUTSIDE game viewport) */}
        {isPlay && activeDemo && (
          <div className="px-2.5 sm:px-4 py-1.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#64748B] shrink-0 mr-0.5">
                Look:
              </span>
              <div role="group" aria-label="Theme presets" className="inline-flex items-center gap-1">
                {activeDemo.presets.map((preset) => {
                  const isSelected = preset.presetId === presetId;
                  return (
                    <button
                      key={preset.presetId}
                      type="button"
                      aria-pressed={isSelected}
                      data-testid={`preset-btn-${preset.presetId}`}
                      onClick={() => setPresetId(preset.presetId)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 h-7 text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#94A3B8]'
                      }`}
                    >
                      <span>{preset.shortLabel}</span>
                      {preset.scope === 'full' && (
                        <span
                          className={`text-[9.5px] px-1.5 py-0.2 rounded-full font-semibold ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-[#EFF6FF] text-[#1D4ED8]'
                          }`}
                        >
                          Full Pack
                        </span>
                      )}
                      {preset.previewOnly && (
                        <span
                          data-testid={`preset-preview-only-${preset.presetId}`}
                          className={`text-[9.5px] px-1.5 py-0.2 rounded-full font-semibold ${
                            isSelected ? 'bg-amber-300 text-[#0F172A]' : 'bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          Preview-Only
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeDemo.supportsOutcomeMode && (
              <div
                role="group"
                aria-label="Simulated outcome"
                className="hidden sm:inline-flex items-center gap-1 text-[10.5px]"
              >
                <span className="font-bold uppercase tracking-[0.06em] text-[#64748B] mr-0.5">Outcome:</span>
                {(['win', 'no_win', 'weighted'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={luckOutcomeMode === mode}
                    data-testid={`luck-outcome-${mode}`}
                    onClick={() => setLuckOutcomeMode(mode)}
                    className={`rounded-full px-2 h-6 text-[10.5px] font-bold border cursor-pointer transition-colors ${
                      luckOutcomeMode === mode
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {mode === 'win' ? 'Win' : mode === 'no_win' ? 'No Win' : 'Mixed'}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Playable Demo Viewport + Optional Collapsible Spec Rail */}
        {isPlay && activeDemo && (
          <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
            {/* Unobstructed Game Stage — Game Studio dot-grid reference, zero nested scroll */}
            <div
              className="flex-1 min-h-0 flex items-center justify-center overflow-hidden relative"
              style={
                viewportMode === 'mobile' && !isFullscreen
                  ? {
                      backgroundColor: '#F8FAFC',
                      backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }
                  : { backgroundColor: activeDemo.pageBg }
              }
            >
              <div
                className={
                  viewportMode === 'mobile' && !isFullscreen
                    ? 'h-full w-full sm:w-[416px] sm:max-h-[736px] sm:my-2 sm:rounded-[22px] sm:border sm:border-[#E2E8F0] sm:shadow-[0_20px_50px_-16px_rgba(15,23,42,0.18)] overflow-hidden'
                    : 'h-full w-full overflow-hidden'
                }
              >
                <DemoPlayerFrame
                  demoId={activeDemo.demoId}
                  iframeSrc={activeDemo.iframeSrc}
                  title={`${activeDemo.campaignTitle} — ${activePreset?.label ?? activeDemo.presetLabel}`}
                  backgroundColor={activeDemo.pageBg}
                  accentColor={activeDemo.accentColor}
                  spinnerTrack={activeDemo.spinnerTrack}
                  presetId={presetId}
                  viewportMode={viewportMode}
                  luckOutcomeMode={luckOutcomeMode}
                  restartNonce={restartNonce}
                  onStateChange={setRuntimeState}
                />
              </div>
            </div>

            {/* Desktop Collapsible Merchant Spec Rail */}
            {showInspector && !isFullscreen && (
              <aside className="hidden lg:flex w-[284px] shrink-0 bg-white border-l border-[#E2E8F0] p-5 flex-col justify-between gap-4 overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] text-[#166534] px-2.5 py-0.5 text-[10.5px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
                      Shared App Renderer
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#EFF6FF] text-[#1D4ED8] px-2 py-0.5 text-[10.5px] font-bold">
                      {activePreset?.scope === 'full'
                        ? 'Full Pack'
                        : activePreset?.scope === 'shell_only'
                          ? 'Brand Shell'
                          : 'Clean Default'}
                    </span>
                    {activePreset?.previewOnly && (
                      <span className="inline-flex items-center rounded-full bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 text-[10.5px] font-bold">
                        Preview-Only Theme
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 mb-1.5 text-[19px] font-extrabold text-[#0F172A] tracking-[-0.02em]">
                    {runtimeState?.experienceName || activeDemo.campaignTitle}
                  </h3>
                  <p className="m-0 text-[12.5px] leading-[1.55] text-[#475569]">
                    {activeDemo.summary}
                  </p>

                  <dl className="mt-4 mb-0 flex flex-col gap-2 text-[12px]">
                    {activeDemo.details.map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-start justify-between gap-2 pb-2 border-b border-[#F1F5F9]"
                      >
                        <dt className="text-[#64748B] font-medium shrink-0">{label}</dt>
                        <dd className="m-0 text-[#0F172A] font-bold text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href="#pricing"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-bold px-4 min-h-[42px] no-underline transition-colors w-full"
                  >
                    Use this format →
                  </a>
                  <Link
                    href={activeDemo.sharePath}
                    className="inline-flex items-center justify-center rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-[12px] font-semibold px-3 min-h-[38px] no-underline transition-colors w-full"
                  >
                    Open standalone ({activeDemo.sharePath})
                  </Link>
                  <p className="m-0 text-[10.5px] text-[#64748B] text-center">
                    Zero live network · connect-src &apos;none&apos; · Simulated pass
                  </p>
                </div>
              </aside>
            )}

            {/* Mobile Compact Bottom Bar + Expandable Details Sheet */}
            {!isFullscreen && (
              <div className="lg:hidden shrink-0 bg-white border-t border-[#E2E8F0] px-3 py-2">
                {mobileDetailsOpen && (
                  <div className="mb-2.5 pb-2.5 border-b border-[#F1F5F9] space-y-2 text-[12px]">
                    <p className="m-0 text-[#475569] leading-snug">{activeDemo.summary}</p>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                      <span>Active look: <strong className="text-[#0F172A]">{activePreset?.label}</strong></span>
                      <Link href={activeDemo.sharePath} className="font-semibold text-[#2563EB] no-underline">
                        Standalone →
                      </Link>
                    </div>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileDetailsOpen((o) => !o)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 h-9 text-[12px] font-bold text-[#334155] cursor-pointer"
                  >
                    {mobileDetailsOpen ? 'Hide specs ▾' : 'Specs ▴'}
                  </button>
                  <a
                    href="#pricing"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-bold px-4 h-9 no-underline flex-1 max-w-[200px]"
                  >
                    Use format →
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Informational Preview Mode (remaining 32 formats) */}
        {!isPlay && previewItem && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex flex-col gap-5">
            <div
              className="w-full rounded-2xl overflow-hidden border border-[#E2E8F0] flex items-center justify-center aspect-[16/10]"
              style={{ backgroundColor: previewItem.artworkBg }}
            >
              <img
                src={previewItem.artworkSrc}
                alt={previewItem.artworkAlt}
                width={previewItem.artworkWidth}
                height={previewItem.artworkHeight}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="rounded-full bg-[#EFF6FF] text-[#1D4ED8] px-3 py-1 text-[11.5px] font-bold">
                  {GAME_CATEGORY_LABELS[previewItem.category]}
                </span>
                {previewItem.industryHint && (
                  <span className="rounded-full bg-[#F1F5F9] text-[#475569] px-3 py-1 text-[11.5px] font-semibold">
                    {previewItem.industryHint}
                  </span>
                )}
              </div>

              <h3 className="m-0 mb-2 text-[22px] font-extrabold text-[#0F172A] tracking-[-0.02em]">
                {previewItem.title}
              </h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[#475569]">
                {previewItem.description}
              </p>

              <dl className="mt-5 mb-0 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Customization
                  </dt>
                  <dd className="m-0 mt-1 text-[13px] font-bold text-[#0F172A]">
                    {previewItem.customizationCopy}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Rewards
                  </dt>
                  <dd className="m-0 mt-1 text-[13px] font-bold text-[#0F172A]">
                    {previewItem.rewardCopy}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Forms Flow
                  </dt>
                  <dd className="m-0 mt-1 text-[13px] font-bold text-[#0F172A]">
                    {previewItem.formSupportCopy}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2 border-t border-[#F1F5F9]">
              <a
                href="#pricing"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-bold px-6 min-h-[46px] no-underline transition-colors flex-1"
              >
                Use this format →
              </a>
              <button
                type="button"
                onClick={() => onSwitchDemo('tap-reaction')}
                className="inline-flex items-center justify-center rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-[13.5px] font-bold px-5 min-h-[46px] border-0 cursor-pointer transition-colors"
              >
                Try interactive demos
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
