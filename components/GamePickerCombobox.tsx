'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import {
  GAME_CATALOG,
  GAME_CATEGORIES,
  GAME_CATEGORY_LABELS,
  PLAYABLE_DEMO_LIST,
  type GameCategoryId,
  type PlayableDemoId,
} from '@/lib/game-catalog';

export interface GamePickerOption {
  readonly demoId: PlayableDemoId;
  readonly label: string;
  readonly category: Exclude<GameCategoryId, 'all'>;
  readonly categoryLabel: string;
  readonly artworkSrc: string;
  readonly artworkAlt: string;
  readonly shortHook: string;
}

const GAME_PICKER_OPTIONS: ReadonlyArray<GamePickerOption> = PLAYABLE_DEMO_LIST.map((demo) => {
  const cat = GAME_CATALOG.find((item) => item.playableDemoId === demo.demoId);
  const category = cat?.category ?? 'arcade';
  return {
    demoId: demo.demoId,
    label: demo.shortLabel,
    category,
    categoryLabel: GAME_CATEGORY_LABELS[category],
    artworkSrc: cat?.artworkSrc ?? '/catalog/v1/catalog/tap_reaction.webp',
    artworkAlt: cat?.artworkAlt ?? demo.shortLabel,
    shortHook: cat?.shortHook ?? demo.summary,
  };
});

export interface GamePickerComboboxProps {
  activeDemoId: PlayableDemoId;
  onSelect: (demoId: PlayableDemoId) => void;
  className?: string;
}

export function GamePickerCombobox({
  activeDemoId,
  onSelect,
  className = '',
}: GamePickerComboboxProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const listId = useId();
  const dialogLabelId = useId();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<GameCategoryId>('all');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);

  const activeOption =
    GAME_PICKER_OPTIONS.find((opt) => opt.demoId === activeDemoId) ?? GAME_PICKER_OPTIONS[0];

  const availableCategories = useMemo(() => {
    const present = new Set(GAME_PICKER_OPTIONS.map((opt) => opt.category));
    return GAME_CATEGORIES.filter((cat) => cat.id === 'all' || present.has(cat.id));
  }, []);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAME_PICKER_OPTIONS.filter((opt) => {
      if (activeCategory !== 'all' && opt.category !== activeCategory) return false;
      if (!q) return true;
      return (
        opt.label.toLowerCase().includes(q) ||
        opt.categoryLabel.toLowerCase().includes(q) ||
        opt.shortHook.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, activeCategory, open]);

  useEffect(() => {
    const el = listRef.current;
    if (!open || !el) {
      setHasMoreBelow(false);
      return;
    }
    const check = () => {
      setHasMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 6);
    };
    check();
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('resize', check);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, [open, filteredOptions.length]);

  const handleListScroll = () => {
    const el = listRef.current;
    if (!el) return;
    setHasMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 6);
    setIsScrolling(true);
    if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => setIsScrolling(false), 700);
  };

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      searchRef.current?.focus({ preventScroll: true });
    }, 0);

    const onPointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  const commitSelection = (demoId: PlayableDemoId) => {
    setOpen(false);
    setQuery('');
    setActiveCategory('all');
    if (demoId !== activeDemoId) {
      onSelect(demoId);
    }
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((idx) =>
        filteredOptions.length === 0 ? 0 : (idx + 1) % filteredOptions.length
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((idx) =>
        filteredOptions.length === 0
          ? 0
          : (idx - 1 + filteredOptions.length) % filteredOptions.length
      );
    } else if (event.key === 'Enter' && filteredOptions[highlightedIndex]) {
      event.preventDefault();
      commitSelection(filteredOptions[highlightedIndex].demoId);
    }
  };

  return (
    <div ref={wrapRef} className={`relative min-w-0 ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        data-testid="game-picker-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-8 max-w-full cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white pl-1 pr-2.5 text-[12.5px] font-bold text-[#0F172A] transition-colors hover:border-[#94A3B8] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        <img
          src={activeOption.artworkSrc}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6 shrink-0 rounded-full border border-[#0F172A]/10 object-cover"
        />
        <span className="truncate max-w-[132px] sm:max-w-[160px]">{activeOption.label}</span>
        <span className="hidden rounded-full bg-[#F1F5F9] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#475569] sm:inline-flex">
          {GAME_PICKER_OPTIONS.length}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#64748B] transition-transform duration-150 motion-reduce:transition-none ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          data-testid="game-picker-popover"
          role="dialog"
          aria-modal="false"
          aria-labelledby={dialogLabelId}
          className="fixed left-2 right-2 top-[54px] z-[160] flex max-h-[min(420px,calc(100dvh-76px))] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.3)] sm:absolute sm:left-0 sm:right-auto sm:top-[calc(100%+6px)] sm:w-[324px]"
        >
          <span id={dialogLabelId} className="sr-only">
            Choose a playable game demo
          </span>

          <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={open}
              aria-controls={listId}
              data-testid="game-picker-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={`Search ${GAME_PICKER_OPTIONS.length} playable games…`}
              className="w-full min-w-0 border-0 bg-transparent text-[12.5px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery('');
                  searchRef.current?.focus();
                }}
                className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-[#E2E8F0] text-[#334155] hover:bg-[#CBD5E1]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter games by category"
            className="flex items-center gap-1 overflow-x-auto border-b border-[#F1F5F9] px-2.5 py-1.5 [scrollbar-width:none]"
          >
            {availableCategories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  data-testid={`game-picker-cat-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-bold transition-colors ${
                    selected
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                  }`}
                >
                  {cat.id === 'all'
                    ? `All (${GAME_PICKER_OPTIONS.length})`
                    : cat.label.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden">
            <div
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label="Playable games"
              onScroll={handleListScroll}
              data-scrolling={isScrolling ? 'true' : 'false'}
              style={{ scrollbarGutter: 'stable' }}
              className="gf-combobox-scroll max-h-[min(300px,calc(100dvh-196px))] overflow-y-auto p-1.5"
            >
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-6 text-center text-[12px] text-[#64748B]">
                No playable games match “{query}”.
              </div>
            ) : (
              filteredOptions.map((opt, index) => {
                const isSelected = opt.demoId === activeDemoId;
                const isHighlighted = index === highlightedIndex;
                return (
                  <button
                    key={opt.demoId}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-testid={`switch-demo-${opt.demoId}`}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => commitSelection(opt.demoId)}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl border-0 px-2 py-1.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#EFF6FF] text-[#0F172A]'
                        : isHighlighted
                          ? 'bg-[#F1F5F9] text-[#0F172A]'
                          : 'bg-transparent text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <img
                      src={opt.artworkSrc}
                      alt=""
                      width={36}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-9 shrink-0 rounded-md border border-[#0F172A]/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-bold leading-tight">
                        {opt.label}
                      </div>
                      <div className="truncate text-[10.5px] text-[#64748B]">
                        {opt.categoryLabel}
                      </div>
                    </div>
                    {isSelected ? (
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-bold text-[#475569]">
                        Play
                      </span>
                    )}
                  </button>
                );
              })
            )}
            </div>
            {hasMoreBelow && (
              <div
                aria-hidden="true"
                data-testid="game-picker-scroll-cue"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white via-white/80 to-transparent"
              />
            )}
          </div>
          <style>{`
            .gf-combobox-scroll {
              scrollbar-width: thin;
              scrollbar-color: transparent transparent;
            }
            .gf-combobox-scroll:hover,
            .gf-combobox-scroll:focus-within,
            .gf-combobox-scroll[data-scrolling="true"] {
              scrollbar-color: rgba(37, 99, 235, 0.38) transparent;
            }
            .gf-combobox-scroll::-webkit-scrollbar {
              width: 5px;
            }
            .gf-combobox-scroll::-webkit-scrollbar-track {
              background: transparent;
            }
            .gf-combobox-scroll::-webkit-scrollbar-thumb {
              background-color: transparent;
              border-radius: 9999px;
              transition: background-color 150ms ease;
            }
            .gf-combobox-scroll:hover::-webkit-scrollbar-thumb,
            .gf-combobox-scroll:focus-within::-webkit-scrollbar-thumb,
            .gf-combobox-scroll[data-scrolling="true"]::-webkit-scrollbar-thumb {
              background-color: rgba(37, 99, 235, 0.38);
            }
            .gf-combobox-scroll::-webkit-scrollbar-thumb:hover {
              background-color: rgba(37, 99, 235, 0.65);
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
