'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DemoPlayerFrame } from '@/components/DemoPlayerFrame';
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
  const savedScrollYRef = useRef<number>(0);
  const [reloadNonce, setReloadNonce] = useState(0);

  const isOpen = state !== null;
  const activeDemoId = state?.mode === 'play' ? state.demoId : null;

  // Reset reload counter when switching games
  useEffect(() => {
    setReloadNonce(0);
  }, [activeDemoId]);

  // Body scroll lock, Escape handling, and Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    savedScrollYRef.current = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog cleanly
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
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
    };
  }, [isOpen, onClose]);

  if (!state) return null;

  const isPlay = state.mode === 'play';
  const activeDemo = isPlay ? PLAYABLE_DEMOS[state.demoId] : null;
  const previewItem = !isPlay ? state.item : null;

  return (
    <div
      data-testid="showcase-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] bg-[#0F172A]/65 backdrop-blur-sm flex items-stretch sm:items-center justify-center p-0 sm:p-5"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gf-showcase-modal-title"
        className={`w-full bg-white flex flex-col overflow-hidden shadow-[0_32px_80px_-16px_rgba(15,23,42,0.45)] h-[100dvh] sm:h-auto sm:max-h-[calc(100dvh-40px)] rounded-none sm:rounded-[26px] ${
          isPlay ? 'sm:max-w-[940px]' : 'sm:max-w-[680px]'
        }`}
      >
        {/* Header Bar */}
        <div className="h-[60px] px-3 sm:px-5 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-2 shrink-0">
          <div className={`${isPlay ? 'hidden sm:flex' : 'flex'} items-center gap-2 min-w-0`}>
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB] shrink-0" aria-hidden="true" />
            <h2
              id="gf-showcase-modal-title"
              className="m-0 text-[15px] font-bold text-[#0F172A] truncate"
            >
              {isPlay ? activeDemo?.campaignTitle : previewItem?.title}
            </h2>
          </div>

          {isPlay && activeDemo && (
            <div
              role="group"
              aria-label="Switch playable demo"
              className="inline-flex items-center bg-[#F1F5F9] rounded-full p-1 gap-1"
            >
              {PLAYABLE_DEMO_LIST.map((demo) => {
                const selected = demo.demoId === activeDemo.demoId;
                return (
                  <button
                    key={demo.demoId}
                    type="button"
                    aria-pressed={selected}
                    data-testid={`switch-demo-${demo.demoId}`}
                    onClick={() => {
                      if (!selected) onSwitchDemo(demo.demoId);
                    }}
                    className={`rounded-full px-3 sm:px-3.5 min-h-[34px] text-[12px] sm:text-[12.5px] font-bold border-0 whitespace-nowrap transition-colors cursor-pointer ${
                      selected
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'bg-transparent text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {demo.demoId === 'spin-wheel' ? 'Spin Wheel' : 'Tap Reaction'}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            {isPlay && (
              <button
                type="button"
                data-testid="replay-demo-btn"
                onClick={() => setReloadNonce((n) => n + 1)}
                aria-label="Restart demo"
                title="Restart demo"
                className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#0F172A] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              data-testid="close-showcase-btn"
              onClick={onClose}
              aria-label="Close overlay"
              title="Close (Esc)"
              className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#0F172A] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Playable Demo Mode */}
        {isPlay && activeDemo && (
          <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-[minmax(0,1.38fr)_minmax(0,0.82fr)]">
            <div
              className="flex flex-col items-center justify-center px-1 sm:px-3 py-2 sm:py-4 min-h-0"
              style={{ backgroundColor: activeDemo.pageBg }}
            >
              <DemoPlayerFrame
                demoId={activeDemo.demoId}
                iframeSrc={activeDemo.iframeSrc}
                title={`${activeDemo.campaignTitle} — ${activeDemo.presetLabel}`}
                backgroundColor={activeDemo.pageBg}
                accentColor={activeDemo.accentColor}
                spinnerTrack={activeDemo.spinnerTrack}
                initialHeight={activeDemo.initialHeight}
                reloadNonce={reloadNonce}
              />
            </div>

            <aside className="bg-white border-t md:border-t-0 md:border-l border-[#E2E8F0] px-4 py-3 sm:p-6 flex flex-col justify-between gap-3 md:gap-5">
              <div className="hidden md:block">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] text-[#166534] px-2.5 py-1 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
                  Isolated simulation
                </span>
                <h3 className="mt-3 mb-2 text-[22px] font-extrabold text-[#0F172A] tracking-[-0.02em]">
                  {activeDemo.campaignTitle}
                </h3>
                <p className="m-0 text-[13.5px] leading-[1.55] text-[#475569]">
                  {activeDemo.summary}
                </p>

                <dl className="mt-5 mb-0 flex flex-col gap-2.5 text-[13px]">
                  {activeDemo.details.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-start justify-between gap-3 pb-2.5 border-b border-[#F1F5F9]"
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
                  className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-bold px-5 min-h-[46px] no-underline transition-colors w-full"
                >
                  Use this format →
                </a>
                <Link
                  href={activeDemo.sharePath}
                  className="hidden md:inline-flex items-center justify-center rounded-full border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#334155] text-[12.5px] font-semibold px-4 min-h-[40px] no-underline transition-colors w-full"
                >
                  Open standalone link ({activeDemo.sharePath})
                </Link>
                <p className="m-0 text-[11px] sm:text-[11.5px] text-[#64748B] text-center leading-snug">
                  Browser simulation only · Zero live data or real coupons
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Informational Preview Mode (Zero Fake Gameplay) */}
        {!isPlay && previewItem && (
          <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2">
            <div
              className="flex flex-col items-center justify-center gap-3 p-6 sm:p-8"
              style={{ backgroundColor: previewItem.artworkBg || '#EAF3FE' }}
            >
              {previewItem.artworkSrc ? (
                <img
                  src={previewItem.artworkSrc}
                  alt={previewItem.artworkAlt || previewItem.title}
                  className={`w-full max-w-[280px] rounded-2xl ${
                    previewItem.artworkFit === 'cover' ? 'aspect-[4/3] object-cover shadow-[0_14px_30px_-14px_rgba(37,99,235,0.25)]' : 'object-contain'
                  }`}
                />
              ) : (
                <div className="w-[140px] h-[140px] rounded-3xl bg-white shadow-[0_18px_40px_-14px_rgba(37,99,235,0.28)] border border-[#BFDBFE]/80 flex items-center justify-center text-[30px] font-extrabold text-[#1D4ED8] tracking-tight">
                  {previewItem.badgeGlyph || 'GF'}
                </div>
              )}
              {previewItem.pendingArt && (
                <span className="inline-flex items-center rounded-full bg-white/90 border border-[#E2E8F0] px-2.5 py-1 text-[10.5px] font-semibold text-[#64748B]">
                  Temporary artwork · pending visual acceptance
                </span>
              )}
            </div>

            <div className="p-6 flex flex-col justify-between gap-5">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8] mb-1.5">
                  {GAME_CATEGORY_LABELS[previewItem.category]} · Preview Only
                </span>
                <h3 className="m-0 mb-2 text-[24px] font-extrabold text-[#0F172A] tracking-[-0.02em]">
                  {previewItem.title}
                </h3>
                <p className="m-0 text-[14px] leading-[1.6] text-[#475569]">
                  {previewItem.description}
                </p>

                <dl className="mt-5 mb-0 flex flex-col gap-2.5 text-[13px]">
                  <div className="flex justify-between gap-3 pb-2.5 border-b border-[#F1F5F9]">
                    <dt className="text-[#64748B] font-medium">Playable demo</dt>
                    <dd className="m-0 text-[#0F172A] font-bold text-right">Coming soon</dd>
                  </div>
                  <div className="flex justify-between gap-3 pb-2.5 border-b border-[#F1F5F9]">
                    <dt className="text-[#64748B] font-medium">Customization</dt>
                    <dd className="m-0 text-[#0F172A] font-bold text-right">{previewItem.customizationCopy}</dd>
                  </div>
                  <div className="flex justify-between gap-3 pb-2.5 border-b border-[#F1F5F9]">
                    <dt className="text-[#64748B] font-medium">Reward options</dt>
                    <dd className="m-0 text-[#0F172A] font-bold text-right">{previewItem.rewardCopy}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#64748B] font-medium">Distribution</dt>
                    <dd className="m-0 text-[#0F172A] font-bold text-right">QR · Link · Embed</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href="#pricing"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-bold px-5 min-h-[46px] no-underline transition-colors w-full"
                >
                  Build this campaign →
                </a>
                <button
                  type="button"
                  onClick={() => onSwitchDemo('spin-wheel')}
                  className="inline-flex items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#1D4ED8] text-[13px] font-semibold px-4 min-h-[42px] cursor-pointer transition-colors w-full"
                >
                  Or try a live playable demo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
