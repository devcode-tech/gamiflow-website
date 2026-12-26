'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameShowcaseModal, type ShowcaseModalState } from '@/components/GameShowcaseModal';
import { GAME_CARD_FOCUS_KEY } from '@/components/StaticDemoView';
import {
  GAME_CATALOG,
  GAME_CATEGORIES,
  GAME_CATEGORY_LABELS,
  type GameCatalogItem,
  type GameCategoryId,
  type PlayableDemoId,
} from '@/lib/game-catalog';

const PLATFORM_STRENGTHS = [
  'Reusable games, themes & forms',
  'Permanent QR codes',
  'Multi-location rewards',
  'Branch inventory controls',
  'Staff redemption locking',
  'Website embeds & analytics',
];

const GamePreviewSection = () => {
  const [activeCategory, setActiveCategory] = useState<GameCategoryId>('all');
  const [isExpanded, setIsExpanded] = useState(false);
  const [modalState, setModalState] = useState<ShowcaseModalState>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Preserve return focus from standalone /play/* routes
  useEffect(() => {
    let timer: number | undefined;
    try {
      const targetId = window.sessionStorage.getItem(GAME_CARD_FOCUS_KEY);
      if (targetId === 'play-spin-wheel' || targetId === 'play-tap-reaction') {
        window.sessionStorage.removeItem(GAME_CARD_FOCUS_KEY);
        const focusCard = () => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ block: 'center', behavior: 'instant' });
            el.focus({ preventScroll: true });
          }
        };
        focusCard();
        requestAnimationFrame(() => {
          timer = window.setTimeout(focusCard, 120);
        });
      }
    } catch {
      // Safe ignore in restricted storage contexts
    }
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<GameCategoryId, number> = {
      all: GAME_CATALOG.length,
      luck: 0,
      arcade: 0,
      puzzle: 0,
      quiz: 0,
      interactive: 0,
      seasonal: 0,
    };
    for (const item of GAME_CATALOG) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const visibleItems = useMemo(() => {
    if (activeCategory !== 'all') {
      return GAME_CATALOG.filter((item) => item.category === activeCategory);
    }
    return isExpanded ? GAME_CATALOG : GAME_CATALOG.filter((item) => item.featured);
  }, [activeCategory, isExpanded]);

  const handleCardOpen = useCallback((item: GameCatalogItem, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    if (item.playableDemoId) {
      setModalState({ mode: 'play', demoId: item.playableDemoId });
    } else {
      setModalState({ mode: 'preview', item });
    }
  }, []);

  const handleSwitchDemo = useCallback((demoId: PlayableDemoId) => {
    setModalState({ mode: 'play', demoId });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true });
      });
    }
  }, []);

  return (
    <section
      id="game-preview"
      className="w-full bg-white gf-section relative overflow-x-clip"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[8%] left-[4%] w-[280px] h-[280px] bg-[#ddebfb] rounded-full blur-[100px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[6%] w-[280px] h-[280px] bg-[#2563EB]/10 rounded-full blur-[110px] opacity-45"
      />

      <div className="gf-container relative z-10">
        {/* Section Heading */}
        <div className="max-w-[700px] mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              Experience Library · {GAME_CATALOG.length} Selectable Formats
            </span>
          </div>
          <h2
            id="game-preview-heading"
            className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4.2vw,48px)]"
          >
            Play a <span className="text-[#2563EB]">campaign.</span> Explore every format.
          </h2>
          <p className="mt-4 mb-0 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#475569]">
            Browse one unified catalog across luck, arcade, puzzles, quizzes, and seasonal campaigns. Select any <strong className="text-[#0F172A] font-semibold">Play demo</strong> card to launch an isolated browser simulation right on this page — zero sign-up, zero live data.
          </p>
        </div>

        {/* Six Customer-Facing Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter experience formats"
          className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto pb-2 sm:pb-0 mb-7 -mx-1 px-1"
        >
          {GAME_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`catalog-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 min-h-[40px] text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#BFDBFE] hover:text-[#1D4ED8]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[11.5px] ${isActive ? 'text-white/75' : 'text-[#64748B]'}`}>
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Artwork-Led Game Card Grid (2-col mobile, 4-col desktop) */}
        <div
          data-testid="catalog-grid"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6"
        >
          {visibleItems.map((item) => {
            const isPlayable = Boolean(item.playableDemoId);
            const cardElementId = item.playableDemoId ? `play-${item.playableDemoId}` : undefined;
            return (
              <button
                key={item.id}
                id={cardElementId}
                type="button"
                data-testid={`catalog-card-${item.id}`}
                data-playable={isPlayable ? 'true' : 'false'}
                data-pending-art={item.pendingArt ? 'true' : 'false'}
                onClick={(e) => handleCardOpen(item, e.currentTarget)}
                className={`group w-full text-left flex flex-col rounded-[16px] sm:rounded-[20px] border bg-white overflow-hidden p-0 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                  isPlayable
                    ? 'border-[#BFDBFE] shadow-[0_1px_2px_rgba(37,99,235,0.06),0_16px_34px_-16px_rgba(37,99,235,0.18)] hover:border-[#60A5FA] hover:shadow-[0_18px_38px_-14px_rgba(37,99,235,0.24)]'
                    : 'border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.10)] hover:border-[#BFDBFE] hover:shadow-[0_16px_34px_-16px_rgba(37,99,235,0.16)]'
                }`}
              >
                {/* Card Artwork */}
                <div
                  className="relative w-full aspect-[4/3] overflow-hidden border-b border-[#F1F5F9] flex items-center justify-center"
                  style={{ backgroundColor: item.artworkBg || '#EAF3FE' }}
                >
                  {item.artworkSrc ? (
                    <img
                      src={item.artworkSrc}
                      width={item.artworkWidth}
                      height={item.artworkHeight}
                      loading="lazy"
                      decoding="async"
                      alt={item.artworkAlt || item.title}
                      className={`block w-full h-full transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-[1.03] ${
                        item.artworkFit === 'contain' ? 'object-contain p-4 sm:p-5' : 'object-cover object-center'
                      }`}
                    />
                  ) : (
                    <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-2xl bg-white border border-[#BFDBFE]/80 shadow-[0_10px_22px_-10px_rgba(37,99,235,0.24)] flex items-center justify-center text-[16px] sm:text-[19px] font-extrabold text-[#1D4ED8] tracking-tight">
                      {item.badgeGlyph}
                    </div>
                  )}

                  {isPlayable && (
                    <>
                      <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9.5px] sm:text-[11px] font-bold text-[#15803D] shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
                        <span className="sm:hidden">Playable</span>
                        <span className="hidden sm:inline">Playable demo</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden sm:flex absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-[#2563EB] group-hover:bg-[#1D4ED8] text-white items-center justify-center shadow-[0_8px_18px_rgba(37,99,235,0.35)] transition-colors"
                      >
                        <svg width="12" height="14" viewBox="0 0 14 16" fill="currentColor">
                          <path d="M2 1.5L13 8L2 14.5V1.5Z" />
                        </svg>
                      </span>
                    </>
                  )}

                  {!isPlayable && item.pendingArt && (
                    <span
                      title="Temporary artwork — pending internal visual acceptance"
                      className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 inline-flex items-center rounded-full bg-white/92 backdrop-blur-sm border border-[#E2E8F0] px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-[#64748B]"
                    >
                      Pending art
                    </span>
                  )}
                </div>

                {/* Compact Card Footer Copy */}
                <div className="p-2.5 sm:px-4 sm:py-3.5 flex flex-col flex-1 gap-0.5 sm:gap-1">
                  <span className="hidden sm:block text-[11px] font-semibold text-[#64748B]">
                    {GAME_CATEGORY_LABELS[item.category]}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                    <div className="min-w-0">
                      <h3 className="m-0 text-[13.5px] sm:text-[16px] font-extrabold text-[#0F172A] tracking-[-0.015em] leading-snug truncate">
                        {item.title}
                      </h3>
                      <p className="m-0 text-[11px] sm:text-[12.5px] leading-[1.35] text-[#64748B] truncate">
                        {item.shortHook}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto pt-1.5 sm:pt-2.5 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center text-[11.5px] sm:text-[12.5px] font-bold transition-colors ${
                        isPlayable
                          ? 'text-[#1D4ED8] sm:bg-[#EFF6FF] sm:border sm:border-[#BFDBFE] sm:rounded-full sm:px-3 sm:py-1'
                          : 'text-[#334155] group-hover:text-[#1D4ED8]'
                      }`}
                    >
                      {isPlayable ? 'Play demo →' : 'Preview →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Progressive Catalog Expansion (only on All view) */}
        {activeCategory === 'all' && (
          <div className="mt-9 flex flex-col items-center gap-2.5">
            <button
              type="button"
              data-testid="expand-catalog-btn"
              aria-expanded={isExpanded}
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#BFDBFE] text-[#0F172A] hover:text-[#1D4ED8] text-[14px] font-bold px-7 min-h-[46px] cursor-pointer transition-colors"
            >
              {isExpanded
                ? 'Show curated 8 formats'
                : `Explore all ${GAME_CATALOG.length} formats`}
            </button>
            <p className="m-0 text-[12.5px] text-[#64748B] text-center">
              {isExpanded
                ? `Showing all ${GAME_CATALOG.length} formats · 12 approved 3D studio artworks live, 26 temporary previews pending visual acceptance.`
                : 'Showing 8 curated formats with approved 3D artwork. Demo bundles load only when you play.'}
            </p>
          </div>
        )}

        {/* Concise Platform Strength Strip */}
        <ul
          aria-label="Included platform capabilities"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 list-none p-0 m-0"
        >
          {PLATFORM_STRENGTHS.map((label) => (
            <li
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F8FAFC] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1E3A8A]"
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                  stroke="#2563EB"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Accessible Gameplay Overlay / Informational Preview Dialog */}
      <GameShowcaseModal
        state={modalState}
        onSwitchDemo={handleSwitchDemo}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default GamePreviewSection;
