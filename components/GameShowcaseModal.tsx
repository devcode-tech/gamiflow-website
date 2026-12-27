'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import {
  Info,
  Maximize2,
  Minimize2,
  Monitor,
  RotateCcw,
  Smartphone,
  X,
} from 'lucide-react';
import {
  DemoPlayerFrame,
  type DemoLuckOutcomeMode,
  type DemoRuntimeStateMessage,
  type DemoViewportMode,
} from '@/components/DemoPlayerFrame';
import { GamePickerCombobox } from '@/components/GamePickerCombobox';
import {
  GAME_CATEGORY_LABELS,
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

const PRESET_SWATCHES: Record<string, string> = {
  'roast-and-bloom-cafe': '#E07B00',
  'forno-viva-pizzeria': '#DC2626',
  'lumiere-skin-lab': '#C084FC',
  'stridelab-footwear': '#0EA5E9',
  clean_default: '#2563EB',
};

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
  const specsBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const isOpen = state !== null;
  const activeDemoId = state?.mode === 'play' ? state.demoId : null;
  const activeDemo = activeDemoId ? PLAYABLE_DEMOS[activeDemoId] : null;

  const [presetSelection, setPresetSelection] = useState<{
    demoId: PlayableDemoId;
    presetId: string;
  } | null>(null);
  const [viewportMode, setViewportMode] = useState<DemoViewportMode>('mobile');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);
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

  // Reset transient state when switching demos while keeping viewport mode and Specs preference intentional
  useEffect(() => {
    if (!activeDemo) return;
    setLuckOutcomeMode('win');
    setRestartNonce(0);
    setRuntimeState(null);
  }, [activeDemo]);

  // Body scroll lock, initial close-button focus, and focus restoration ONLY on modal open/close
  useEffect(() => {
    if (!isOpen) return;

    savedScrollYRef.current = window.scrollY;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' });
      const prevFocus = previousFocusRef.current;
      if (prevFocus && prevFocus.isConnected && typeof prevFocus.focus === 'function') {
        window.requestAnimationFrame(() => {
          prevFocus.focus({ preventScroll: true });
        });
      }
    };
  }, [isOpen]);

  // Escape layering (fullscreen -> specs -> close) and Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (isFullscreen) {
          setIsFullscreen(false);
        } else if (showSpecs) {
          setShowSpecs(false);
          specsBtnRef.current?.focus({ preventScroll: true });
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
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, isFullscreen, showSpecs, onClose]);

  if (!state) return null;

  const isPlay = state.mode === 'play';
  const previewItem = !isPlay ? state.item : null;
  const activePreset =
    activeDemo?.presets.find((p) => p.presetId === presetId) ?? activeDemo?.presets[0];

  const scopeLabel =
    activePreset?.scope === 'full'
      ? 'Full Artwork Pack'
      : activePreset?.scope === 'shell_only'
        ? 'Brand Theme'
        : 'Clean Default';

  // Hybrid A1 (tight portrait default) + A2 (collapsible side dock on desktop only when requested)
  const shellDimensions = !isPlay
    ? 'sm:w-[680px] sm:max-w-[calc(100vw-24px)] sm:h-auto sm:max-h-[calc(100dvh-28px)] sm:rounded-[20px]'
    : isFullscreen
      ? 'w-screen max-w-none h-[100dvh] max-h-[100dvh] rounded-none'
      : viewportMode === 'desktop'
        ? showSpecs
          ? 'h-[100dvh] sm:w-[min(1380px,calc(100vw-28px))] sm:h-[min(740px,calc(100dvh-24px))] sm:rounded-[20px]'
          : 'h-[100dvh] sm:w-[min(1140px,calc(100vw-32px))] sm:h-[min(740px,calc(100dvh-24px))] sm:rounded-[20px]'
        : showSpecs
          ? 'h-[100dvh] sm:w-[448px] lg:w-[708px] sm:h-[min(824px,calc(100dvh-24px))] sm:rounded-[20px]'
          : 'h-[100dvh] sm:w-[448px] sm:h-[min(824px,calc(100dvh-24px))] sm:rounded-[20px]';

  const transitionCls = prefersReducedMotion
    ? ''
    : 'transition-[width,height,border-radius] duration-200 ease-out';

  const renderDetailsContent = (includePrimaryCta: boolean) => {
    if (!activeDemo) return null;
    return (
      <>
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10.5px] font-bold text-[#166534]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
              Live Interactive Preview
            </span>
            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10.5px] font-bold text-[#1D4ED8]">
              {scopeLabel}
            </span>
            {activePreset?.previewOnly && (
              <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-bold text-[#92400E]">
                Sample Theme
              </span>
            )}
          </div>

          <h3 className="mt-3 mb-1.5 text-[17px] font-extrabold tracking-[-0.02em] text-[#0F172A]">
            {runtimeState?.experienceName || activeDemo.campaignTitle}
          </h3>
          <p className="m-0 text-[12px] leading-[1.5] text-[#475569]">{activeDemo.summary}</p>

          <dl className="mt-3.5 mb-0 flex flex-col gap-1.5 text-[11.5px]">
            {activeDemo.details.map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-2 border-b border-[#F1F5F9] pb-1.5"
              >
                <dt className="shrink-0 font-medium text-[#64748B]">{label}</dt>
                <dd className="m-0 text-right font-bold text-[#0F172A]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-2 pt-3">
          {includePrimaryCta && (
            <a
              href="#pricing"
              onClick={onClose}
              className="inline-flex min-h-[38px] w-full items-center justify-center rounded-full bg-[#2563EB] px-4 text-[12.5px] font-bold text-white no-underline transition-colors hover:bg-[#1D4ED8]"
            >
              Use this format →
            </a>
          )}
          <Link
            href={activeDemo.sharePath}
            className="inline-flex min-h-[34px] w-full items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[11.5px] font-semibold text-[#0F172A] no-underline transition-colors hover:bg-[#F1F5F9]"
          >
            Open standalone page
          </Link>
          <p className="m-0 text-center text-[10.5px] text-[#64748B]">
            Simulated preview · No real rewards issued
          </p>
        </div>
      </>
    );
  };

  return (
    <div
      data-testid="showcase-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[100] flex items-stretch justify-center bg-[#0F172A]/60 sm:items-center ${
        prefersReducedMotion ? '' : 'transition-opacity duration-150'
      } ${isFullscreen ? 'p-0' : 'p-0 sm:p-3'}`}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gf-showcase-modal-title"
        data-testid="showcase-dialog"
        data-specs-open={showSpecs ? 'true' : 'false'}
        data-viewport-mode={viewportMode}
        className={`relative flex w-full flex-col overflow-hidden bg-white shadow-[0_28px_70px_-20px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.06)] ${shellDimensions} ${transitionCls}`}
      >
        <h2 id="gf-showcase-modal-title" className="sr-only">
          {isPlay
            ? runtimeState?.experienceName || activeDemo?.campaignTitle
            : previewItem?.title}
        </h2>

        {/* Unified Single-Row Modal Header (Strictly outside gameplay) */}
        <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-2.5 sm:px-3">
          {isPlay && activeDemo ? (
            <GamePickerCombobox
              activeDemoId={activeDemo.demoId}
              onSelect={onSwitchDemo}
            />
          ) : (
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
              <span className="truncate text-[14px] font-bold text-[#0F172A]">
                {previewItem?.title}
              </span>
            </div>
          )}

          <div className="flex shrink-0 items-center gap-1">
            {isPlay && (
              <>
                {/* Icon-only Mobile / Desktop viewport switch */}
                <div
                  role="group"
                  aria-label="Preview viewport"
                  className="hidden items-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9] p-0.5 md:inline-flex"
                >
                  <button
                    type="button"
                    aria-pressed={viewportMode === 'mobile'}
                    aria-label="Mobile vertical preview"
                    title="Mobile vertical preview"
                    data-testid="viewport-mobile-btn"
                    onClick={() => setViewportMode('mobile')}
                    className={`inline-flex h-6 w-7 cursor-pointer items-center justify-center rounded-full border-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      viewportMode === 'mobile'
                        ? 'bg-[#0F172A] text-white shadow-xs'
                        : 'bg-transparent text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewportMode === 'desktop'}
                    aria-label="Desktop horizontal preview"
                    title="Desktop horizontal preview"
                    data-testid="viewport-desktop-btn"
                    onClick={() => setViewportMode('desktop')}
                    className={`inline-flex h-6 w-7 cursor-pointer items-center justify-center rounded-full border-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      viewportMode === 'desktop'
                        ? 'bg-[#0F172A] text-white shadow-xs'
                        : 'bg-transparent text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Restart demo */}
                <button
                  type="button"
                  data-testid="replay-demo-btn"
                  onClick={() => setRestartNonce((n) => n + 1)}
                  aria-label="Restart demo"
                  title="Restart demo"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#334155] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {/* Fullscreen toggle */}
                <button
                  type="button"
                  data-testid="fullscreen-demo-btn"
                  aria-pressed={isFullscreen}
                  onClick={() => setIsFullscreen((f) => !f)}
                  aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Enter fullscreen preview'}
                  title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
                  className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#334155] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:inline-flex"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              data-testid="close-showcase-btn"
              onClick={onClose}
              aria-label="Close preview"
              title="Close (Esc)"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#334155] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Adaptive Content Area — DemoPlayerFrame NEVER unmounts when Specs toggles */}
        {isPlay && activeDemo && (
          <div className="relative flex min-h-0 flex-1 flex-row overflow-hidden">
            {/* Primary Playable Column */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
              <div
                className="relative min-h-0 flex-1 overflow-hidden"
                style={{ backgroundColor: activeDemo.pageBg }}
              >
                <DemoPlayerFrame
                  key={activeDemo.demoId}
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

              {/* Compact Unified Footer (Theme Chips + Outcome + Specs + CTA) */}
              {!isFullscreen && (
                <div className="flex shrink-0 flex-col gap-1.5 border-t border-[#E2E8F0] bg-white px-2.5 py-2 sm:px-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="group"
                      aria-label="Theme presets"
                      className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]"
                    >
                      {activeDemo.presets.map((preset) => {
                        const isSelected = preset.presetId === presetId;
                        const swatch = PRESET_SWATCHES[preset.presetId] ?? '#2563EB';
                        const chipLabel =
                          preset.presetId === 'clean_default' ? 'Clean' : preset.shortLabel;
                        return (
                          <button
                            key={preset.presetId}
                            type="button"
                            aria-pressed={isSelected}
                            data-testid={`preset-btn-${preset.presetId}`}
                            onClick={() => setPresetId(preset.presetId)}
                            className={`inline-flex h-[26px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border px-2 text-[10.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                              isSelected
                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#94A3B8]'
                            }`}
                          >
                            <span
                              className="h-2 w-2 shrink-0 rounded-full ring-1 ring-black/15"
                              style={{ backgroundColor: swatch }}
                              aria-hidden="true"
                            />
                            <span>{chipLabel}</span>
                            {preset.previewOnly && (
                              <span
                                data-testid={`preset-preview-only-${preset.presetId}`}
                                className={`rounded-full px-1 py-0.2 text-[8.5px] font-bold ${
                                  isSelected
                                    ? 'bg-[#FDE68A] text-[#0F172A]'
                                    : 'bg-[#FEF3C7] text-[#92400E]'
                                }`}
                              >
                                Sample
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {activeDemo.supportsOutcomeMode ? (
                      <div
                        role="group"
                        aria-label="Simulated outcome"
                        className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#E2E8F0] bg-[#F1F5F9] p-0.5"
                      >
                        {(['win', 'no_win', 'weighted'] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            aria-pressed={luckOutcomeMode === mode}
                            data-testid={`luck-outcome-${mode}`}
                            onClick={() => setLuckOutcomeMode(mode)}
                            className={`h-6 cursor-pointer rounded-full border-0 px-2 text-[10.5px] font-bold transition-colors ${
                              luckOutcomeMode === mode
                                ? 'bg-[#0F172A] text-white'
                                : 'bg-transparent text-[#475569] hover:text-[#0F172A]'
                            }`}
                          >
                            {mode === 'win' ? 'Win' : mode === 'no_win' ? 'No Win' : 'Mixed'}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[10.5px] font-semibold text-[#64748B]">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]"
                          aria-hidden="true"
                        />
                        <span className="truncate">Simulated · No real rewards</span>
                      </span>
                    )}

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        ref={specsBtnRef}
                        type="button"
                        data-testid="toggle-inspector-btn"
                        aria-expanded={showSpecs}
                        aria-controls="gf-showcase-specs-panel"
                        onClick={() => setShowSpecs((s) => !s)}
                        className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                          showSpecs
                            ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Specs</span>
                      </button>

                      <a
                        href="#pricing"
                        onClick={onClose}
                        className="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full bg-[#2563EB] px-3.5 text-[12px] font-bold text-white no-underline transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        Use format →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* A2 Collapsible Side Dock (Desktop >= lg, rendered strictly when requested) */}
            {!isFullscreen && (
              <aside
                id="gf-showcase-specs-panel"
                data-testid="showcase-specs-dock"
                aria-label="Game specifications"
                aria-hidden={!showSpecs}
                className={`hidden shrink-0 flex-col justify-between overflow-y-auto border-l border-[#E2E8F0] bg-white lg:flex ${
                  prefersReducedMotion
                    ? ''
                    : 'transition-[width,padding,opacity] duration-200 ease-out'
                } ${
                  showSpecs
                    ? 'w-[260px] p-4 opacity-100'
                    : 'pointer-events-none w-0 overflow-hidden border-l-0 p-0 opacity-0'
                }`}
              >
                {showSpecs && (
                  <>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#64748B]">
                        Format Details
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setShowSpecs(false);
                          specsBtnRef.current?.focus({ preventScroll: true });
                        }}
                        aria-label="Close specs"
                        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F1F5F9]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    {renderDetailsContent(false)}
                  </>
                )}
              </aside>
            )}

            {/* Mobile Accessible Bottom Sheet (< lg) */}
            {showSpecs && !isFullscreen && (
              <div
                className="fixed inset-0 z-[140] flex items-end bg-[#0F172A]/45 lg:hidden"
                role="presentation"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setShowSpecs(false);
                    specsBtnRef.current?.focus({ preventScroll: true });
                  }
                }}
              >
                <div
                  role="region"
                  aria-label="Game specifications"
                  data-testid="showcase-specs-sheet"
                  className={`flex max-h-[78dvh] w-full flex-col justify-between overflow-y-auto rounded-t-2xl border-t border-[#E2E8F0] bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-18px_40px_-16px_rgba(15,23,42,0.3)] ${
                    prefersReducedMotion ? '' : 'transition-transform duration-200 ease-out'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#64748B]">
                      Format Details
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowSpecs(false);
                        specsBtnRef.current?.focus({ preventScroll: true });
                      }}
                      aria-label="Close details sheet"
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#334155]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {activeDemo.supportsOutcomeMode && (
                    <div className="mb-3 flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                      <span className="text-[11px] font-bold text-[#475569]">
                        Simulated outcome
                      </span>
                      <div className="inline-flex items-center gap-1">
                        {(['win', 'no_win', 'weighted'] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            aria-pressed={luckOutcomeMode === mode}
                            onClick={() => setLuckOutcomeMode(mode)}
                            className={`h-6 cursor-pointer rounded-full border px-2 text-[10.5px] font-bold ${
                              luckOutcomeMode === mode
                                ? 'border-[#0F172A] bg-[#0F172A] text-white'
                                : 'border-[#CBD5E1] bg-white text-[#475569]'
                            }`}
                          >
                            {mode === 'win' ? 'Win' : mode === 'no_win' ? 'No Win' : 'Mixed'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {renderDetailsContent(true)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Informational Preview Mode (remaining 23 formats) */}
        {!isPlay && previewItem && (
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5 sm:p-6">
            <div
              className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E2E8F0]"
              style={{ backgroundColor: previewItem.artworkBg }}
            >
              <img
                src={previewItem.artworkSrc}
                alt={previewItem.artworkAlt}
                width={previewItem.artworkWidth}
                height={previewItem.artworkHeight}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
                  {GAME_CATEGORY_LABELS[previewItem.category]}
                </span>
                {previewItem.industryHint && (
                  <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[11.5px] font-semibold text-[#475569]">
                    {previewItem.industryHint}
                  </span>
                )}
              </div>

              <h3 className="m-0 mb-2 text-[22px] font-extrabold tracking-[-0.02em] text-[#0F172A]">
                {previewItem.title}
              </h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[#475569]">
                {previewItem.description}
              </p>

              <dl className="mt-5 mb-0 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Customization
                  </dt>
                  <dd className="m-0 mt-1 text-[13px] font-bold text-[#0F172A]">
                    {previewItem.customizationCopy}
                  </dd>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Rewards
                  </dt>
                  <dd className="m-0 mt-1 text-[13px] font-bold text-[#0F172A]">
                    {previewItem.rewardCopy}
                  </dd>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                    Forms Flow
                  </dt>
                  <dd className="m-0 mt-1 text-[13px] font-bold text-[#0F172A]">
                    {previewItem.formSupportCopy}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col items-stretch gap-2.5 border-t border-[#F1F5F9] pt-2 sm:flex-row sm:items-center">
              <a
                href="#pricing"
                onClick={onClose}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#2563EB] px-6 text-[14px] font-bold text-white no-underline transition-colors hover:bg-[#1D4ED8]"
              >
                Use this format →
              </a>
              <button
                type="button"
                onClick={() => onSwitchDemo('tap-reaction')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border-0 bg-[#EFF6FF] px-5 text-[13.5px] font-bold text-[#1D4ED8] transition-colors hover:bg-[#DBEAFE]"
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
