'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GamiflowLogo } from '@/components/GamiflowLogo';
import type { PlayableDemoId } from '@/lib/game-catalog';

const EMPTY_PIXEL_DATA_URI =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

const NAV_ITEMS = [
  { label: 'Preview', target: 'game-preview' },
  { label: 'Walkthrough', target: 'product-walkthrough' },
  { label: 'Capabilities', target: 'bento-features' },
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'Pricing', target: 'pricing' },
] as const;

function launchHeroDemo(
  event: React.MouseEvent<HTMLAnchorElement>,
  demoId: PlayableDemoId
) {
  // Respect modifier clicks so users can still open/jump normally
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  window.dispatchEvent(
    new CustomEvent('gamiflow:open-demo', {
      detail: { demoId, triggerEl: event.currentTarget },
    })
  );
}

import { HERO_REEL_ITEMS } from '@/lib/game-catalog';

// Continuous sweeping S-curve path across the hero (1440×640 stage).
// Extended offscreen (-1050 → 2480, arc length ~3620px) so the visible S-curve stays
// identical while all 38 unique format tiles rotate once before repeating (~95px pitch).
const HERO_RIBBON_PATH =
  'M -1050 280 C -720 370 -540 426 -360 476 C -40 568 290 612 520 562 C 705 522 830 374 965 236 C 1095 104 1290 126 1800 308 C 2020 385 2240 440 2480 490';

const HERO_REEL_DURATION_SEC = 68;
const HERO_REEL_SLOT_COUNT = HERO_REEL_ITEMS.length;
const HERO_REEL_SLOTS = HERO_REEL_ITEMS.map((item, idx) => ({
  slotIndex: idx,
  item,
}));

const Header = () => {
  const heroRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollYRef = useRef(0);
  const isHiddenRef = useRef(false);
  const isCompactRef = useRef(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isHeaderCompact, setIsHeaderCompact] = useState(false);
  const [isHeaderFocused, setIsHeaderFocused] = useState(false);
  const [wheelBoost, setWheelBoost] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  // Scroll-direction-aware smart header (transform-only, rAF-throttled, zero layout shift)
  useEffect(() => {
    let rafId: number | null = null;
    lastScrollYRef.current = window.scrollY;

    const updateHeader = () => {
      rafId = null;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastScrollYRef.current;

      const nextCompact = y > 56;
      if (nextCompact !== isCompactRef.current) {
        isCompactRef.current = nextCompact;
        setIsHeaderCompact(nextCompact);
      }

      if (y <= 80 || isMenuOpen || isHeaderFocused) {
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          setIsHeaderHidden(false);
        }
        lastScrollYRef.current = y;
        return;
      }

      if (Math.abs(delta) < 10) return;

      const nextHidden = delta > 0 && y > 110;
      if (nextHidden !== isHiddenRef.current) {
        isHiddenRef.current = nextHidden;
        setIsHeaderHidden(nextHidden);
      }
      lastScrollYRef.current = y;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isMenuOpen, isHeaderFocused]);

  // Suspend continuous hero reel, wheel, and floating card animations when offscreen or tab hidden
  useEffect(() => {
    const heroEl = heroRef.current;
    let observer: IntersectionObserver | undefined;
    if (heroEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          setIsHeroInView(Boolean(entries[0]?.isIntersecting));
        },
        { rootMargin: '80px 0px' }
      );
      observer.observe(heroEl);
    }
    const onVisibilityChange = () => {
      setIsTabVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const heroMotionActive = isHeroInView && isTabVisible && !prefersReducedMotion;

  return (
    <div className="w-full bg-[#ddebfb] relative overflow-x-clip">
      <style>{`
        @keyframes gfWheelSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gfFloatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes gfFloatYAlt {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(7px); }
        }
        @keyframes gfHeroReelGlide {
          0% {
            offset-distance: 0%;
          }
          100% {
            offset-distance: 100%;
          }
        }
        .gf-hero-wheel {
          animation: gfWheelSlow 18s linear infinite;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gf-hero-wheel.boosted {
          animation-duration: 5s;
        }
        .gf-sat-a { animation: gfFloatY 5.2s ease-in-out infinite; }
        .gf-sat-b { animation: gfFloatYAlt 5.8s ease-in-out infinite; }
        .gf-sat-c { animation: gfFloatY 6.4s ease-in-out infinite 0.5s; }
        .gf-reel-tile {
          position: absolute;
          top: 0;
          left: 0;
          offset-path: path('${HERO_RIBBON_PATH}');
          offset-anchor: center;
          offset-rotate: auto;
        }
        @media (min-width: 768px) {
          .gf-hero-active .gf-reel-tile--moving {
            will-change: offset-distance;
          }
        }
        .gf-reel-tile--moving {
          animation: gfHeroReelGlide ${HERO_REEL_DURATION_SEC}s linear infinite both;
        }
        .gf-hero-paused .gf-hero-wheel,
        .gf-hero-paused .gf-sat-a,
        .gf-hero-paused .gf-sat-b,
        .gf-hero-paused .gf-sat-c,
        .gf-hero-paused .gf-reel-tile--moving {
          animation-play-state: paused !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .gf-hero-wheel,
          .gf-sat-a,
          .gf-sat-b,
          .gf-sat-c,
          .gf-reel-tile--moving {
            animation: none !important;
          }
        }
      `}</style>

      {/* Fixed-height spacer prevents any layout shift as smart header hides/reveals via transform */}
      <div className="h-[72px]" aria-hidden="true" />

      {/* Smart Scroll-Direction Navigation Header (preserved appearance at top; compact on scroll-up) */}
      <header
        ref={headerRef}
        data-testid="smart-header"
        data-header-hidden={isHeaderHidden ? 'true' : 'false'}
        data-header-compact={isHeaderCompact ? 'true' : 'false'}
        onFocusCapture={() => {
          setIsHeaderFocused(true);
          if (isHiddenRef.current) {
            isHiddenRef.current = false;
            setIsHeaderHidden(false);
          }
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHeaderFocused(false);
          }
        }}
        style={{
          transform:
            isHeaderHidden && !isMenuOpen && !isHeaderFocused
              ? 'translate3d(0, -100%, 0)'
              : 'translate3d(0, 0, 0)',
        }}
        className={`w-full fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b ${
          prefersReducedMotion
            ? ''
            : 'transition-[transform,background-color,box-shadow,border-color] duration-200 ease-out will-change-transform'
        } ${
          isHeaderCompact
            ? 'bg-white/92 border-[#BFDBFE]/80 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.16)]'
            : 'bg-[#ddebfb]/92 border-[#1D4ED8]/10'
        }`}
      >
        <div
          className={`gf-container flex items-center justify-between gap-4 ${
            prefersReducedMotion ? '' : 'transition-[height] duration-200 ease-out'
          } ${isHeaderCompact ? 'h-[60px]' : 'h-[72px]'}`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
            aria-label="Gamiflow — back to top"
            className="inline-flex items-center bg-transparent border-0 p-1 -ml-1 min-h-[44px] cursor-pointer"
          >
            <GamiflowLogo variant="horizontal-light" className="h-[26px] w-auto" />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] no-underline whitespace-nowrap py-2 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://app.gamiflow.com/auth/login"
              className="text-[14px] font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] no-underline whitespace-nowrap px-2 py-2"
            >
              Open App
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold px-5 min-h-[42px] no-underline whitespace-nowrap transition-colors shadow-sm"
            >
              View Plans
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-transparent border border-[#1D4ED8]/20 text-[#1D4ED8] cursor-pointer"
          >
            {isMenuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            className="lg:hidden w-full bg-[#ddebfb] border-t border-[#1D4ED8]/15 shadow-lg"
          >
            <div className="gf-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 min-h-[44px] px-2 rounded-lg text-[16px] font-semibold text-[#1D4ED8] hover:bg-white/60 no-underline"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href="/support"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-2 rounded-lg text-[16px] font-semibold text-[#1D4ED8] hover:bg-white/60 no-underline"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>Support &amp; Docs</span>
              </a>
              <a
                href="https://app.gamiflow.com/auth/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-2 rounded-lg text-[16px] font-semibold text-[#1D4ED8] hover:bg-white/60 no-underline"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>Open App</span>
              </a>
              <div className="pt-2">
                <a
                  href="#pricing"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold px-6 min-h-[46px] no-underline w-full sm:w-auto"
                >
                  View Plans
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Elevated Original Hero Composition (Fluid CSS, Zero Fixed-Canvas Scaling) */}
      <section
        ref={heroRef}
        data-hero-motion={heroMotionActive ? 'active' : 'paused'}
        className={`relative pt-6 pb-0 sm:pt-12 lg:pt-14 overflow-hidden ${
          heroMotionActive ? 'gf-hero-active' : 'gf-hero-paused'
        }`}
      >
        {/* Restored Original 40747d2 Curved Moving Game-Icon Sequence (Desktop & Tablet) */}
        <div
          aria-hidden="true"
          data-testid="hero-moving-reel"
          className="pointer-events-none hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[1440px] h-[640px] z-[5]"
        >
          {/* Soft creative ribbon guide echoing the original sweeping S-curve */}
          <svg
            viewBox="0 0 1440 640"
            fill="none"
            className="absolute inset-0 w-full h-full overflow-visible"
          >
            <path
              d={HERO_RIBBON_PATH}
              stroke="#93C5FD"
              strokeOpacity="0.28"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d={HERO_RIBBON_PATH}
              stroke="#60A5FA"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
          </svg>

          {/* Moving game tiles gliding at constant arc-length speed along the curved path */}
          {HERO_REEL_SLOTS.map(({ slotIndex, item }) => {
            const staticPercent = ((slotIndex + 0.5) / HERO_REEL_SLOT_COUNT) * 100;
            const exactNegativeDelay = -((HERO_REEL_DURATION_SEC * slotIndex) / HERO_REEL_SLOT_COUNT);
            return (
              <div
                key={`${item.id}-${slotIndex}`}
                data-testid="hero-reel-tile"
                data-slot-index={slotIndex}
                data-game-id={item.id}
                className={`gf-reel-tile w-[56px] h-[56px] rounded-[16px] shadow-[0_6px_14px_-6px_rgba(37,99,235,0.16)] flex items-center justify-center overflow-hidden ${
                  prefersReducedMotion ? '' : 'gf-reel-tile--moving'
                }`}
                style={{
                  offsetDistance: `${staticPercent}%`,
                  opacity: 1,
                  ...(prefersReducedMotion
                    ? {}
                    : { animationDelay: `${exactNegativeDelay}s` }),
                }}
              >
                {/* Use <picture> media query so mobile (<768px) skips all 38 hidden desktop reel WebP requests */}
                <picture className="block w-full h-full">
                  <source media="(min-width: 768px)" srcSet={item.artworkSrc} />
                  <img
                    src={EMPTY_PIXEL_DATA_URI}
                    width={128}
                    height={128}
                    alt=""
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
            );
          })}
        </div>

        <div className="gf-container relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] gap-7 sm:gap-10 lg:gap-6 items-end">
          {/* Left Copy Column */}
          <div className="relative z-20 flex flex-col items-start text-left max-w-[600px] lg:pb-28 xl:pb-32">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 rounded-full bg-white/70 border border-[#2563EB]/20 mb-4 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" aria-hidden="true" />
              <span className="text-[10.5px] sm:text-[12px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.08em] leading-tight text-[#1D4ED8]">
                Interactive Promotional Experiences Platform
              </span>
            </div>

            <h1 className="m-0 font-extrabold text-[#1D4ED8] tracking-[-0.03em] leading-[1.06] text-[clamp(33px,4.8vw,58px)]">
              Create branded games.{' '}
              <span className="text-[#0F172A]">Run rewarding promotions.</span>
            </h1>

            <p className="mt-4 sm:mt-5 mb-0 text-[15.5px] sm:text-[17.5px] leading-[1.58] sm:leading-[1.6] text-[#1E3A8A] max-w-[540px]">
              Engage customers with interactive experiences, collect consented participant details, distribute rewards, and launch across QR codes, links, and authorized websites — all in one workspace.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5 w-full sm:w-auto">
              {/* Signature pill-in-ring primary CTA recovered from original hero */}
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 p-1.5 rounded-full border-[1.5px] border-[#2563EB] hover:border-[#1D4ED8] no-underline transition-colors w-full sm:w-auto justify-center"
              >
                <span
                  aria-hidden="true"
                  className="w-[46px] h-[46px] rounded-full bg-[#2563EB] group-hover:bg-[#1D4ED8] flex items-center justify-center shrink-0 transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M6 5L13 12L6 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 4" />
                    <path d="M13 5L20 12L13 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 4" />
                  </svg>
                </span>
                <span className="h-[46px] px-7 rounded-full bg-[#2563EB] group-hover:bg-[#1D4ED8] text-white text-[16px] sm:text-[17px] font-bold flex items-center justify-center whitespace-nowrap transition-colors flex-1 sm:flex-initial">
                  View Plans
                </span>
              </a>

              <a
                href="#game-preview"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/80 hover:bg-white border border-[#1D4ED8]/30 text-[#1D4ED8] text-[15.5px] font-semibold px-6 min-h-[54px] no-underline transition-colors w-full sm:w-auto whitespace-nowrap"
              >
                <span>Try 15 Live Demos →</span>
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[13px] sm:text-[13.5px] font-medium text-[#1E3A8A] max-w-[490px]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Create once, activate across channels, reward responsibly, and track engagement.</span>
            </div>
          </div>

          {/* Right Signature Showcase Stage — Royal-Blue Arch + Phone + Non-Obstructing Floating Cards */}
          <div className="relative z-10 flex flex-col items-center justify-end w-full pt-4 lg:pt-2">
            {/* Desktop/Tablet Orbiting Satellite Cards — Positioned strictly OUTSIDE phone screen */}
            <div className="relative w-full max-w-[620px] flex justify-center">
              {/* Left Top Floating Card: Reward Unlocked */}
              <div
                className="gf-sat-a hidden sm:flex items-center gap-2.5 absolute -left-1 md:left-0 lg:-left-10 xl:-left-14 top-[54px] z-20 bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.18)] border border-[#BFDBFE]/80"
              >
                <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <circle cx="7" cy="7" r="1.5" fill="currentColor" />
                  </svg>
                </div>
                <div className="leading-tight">
                  <div className="text-[11.5px] font-extrabold text-[#1D4ED8] whitespace-nowrap">10% OFF UNLOCKED</div>
                  <div className="text-[10.5px] font-semibold text-[#475569] whitespace-nowrap">Instant Reward</div>
                </div>
              </div>

              {/* Left Bottom Floating Card: Scratch Card Mini Mechanic (Gamiflow Blue System) */}
              <a
                href="#play-scratch-card"
                onClick={(e) => launchHeroDemo(e, 'scratch-card')}
                aria-label="Play interactive Scratch Card demo"
                className="gf-sat-c hidden sm:flex items-center gap-2.5 absolute -left-1 md:left-3 lg:-left-10 xl:-left-12 bottom-[36px] z-20 bg-white rounded-2xl p-2.5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.18)] border border-[#BFDBFE]/80 no-underline transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                <div className="w-11 h-9 rounded-lg bg-gradient-to-br from-[#1D4ED8] to-[#3B82F6] relative overflow-hidden flex items-center justify-center shrink-0">
                  <div className="absolute right-0 top-0 bottom-0 w-5 bg-gradient-to-br from-[#CBD5E1] to-[#E2E8F0] skew-x-[-10deg] translate-x-1 border-l border-white" />
                  <span className="text-[#FDE68A] text-[13px] relative -left-2" aria-hidden="true">★</span>
                </div>
                <div className="leading-tight pr-1">
                  <div className="text-[11.5px] font-bold text-[#0F172A] whitespace-nowrap">Scratch Card</div>
                  <div className="text-[10px] font-semibold text-[#475569] whitespace-nowrap">Instant reveal</div>
                </div>
              </a>

              {/* Right Top Floating Card: Scan & Play QR */}
              <div
                className="gf-sat-b hidden sm:flex flex-col items-center gap-1.5 absolute right-1 md:right-2 lg:-right-2 top-[88px] z-20 bg-white rounded-2xl p-3 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.18)] border border-[#BFDBFE]/80"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.9" aria-hidden="true">
                    <rect x="2" y="2" width="8" height="8" rx="1.5" />
                    <rect x="14" y="2" width="8" height="8" rx="1.5" />
                    <rect x="2" y="14" width="8" height="8" rx="1.5" />
                    <rect x="14" y="14" width="3.5" height="3.5" fill="#2563EB" stroke="none" />
                    <rect x="18.5" y="18.5" width="3.5" height="3.5" fill="#2563EB" stroke="none" />
                    <rect x="18.5" y="14" width="3.5" height="3.5" fill="#93C5FD" stroke="none" />
                  </svg>
                </div>
                <span className="text-[10.5px] font-bold text-[#1D4ED8] whitespace-nowrap">Scan &amp; Play</span>
              </div>

              {/* Right Bottom Floating Card: Tap Reaction Target Badge */}
              <a
                href="#play-tap-reaction"
                onClick={(e) => launchHeroDemo(e, 'tap-reaction')}
                aria-label="Play interactive Tap Reaction demo"
                className="gf-sat-a hidden sm:flex items-center gap-2.5 absolute right-1 md:right-1 lg:-right-4 bottom-[50px] z-20 bg-white rounded-2xl px-3 py-2.5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.18)] border border-[#BFDBFE]/80 no-underline transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                <div className="w-9 h-9 rounded-full bg-[#EFF6FF] border border-[#93C5FD] flex items-center justify-center shrink-0">
                  <div className="w-5 h-5 rounded-full bg-[#2563EB] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
                <div className="leading-tight">
                  <div className="text-[11.5px] font-bold text-[#0F172A] whitespace-nowrap">Tap Reaction</div>
                  <div className="text-[10px] font-semibold text-[#475569] whitespace-nowrap">10s skill game</div>
                </div>
              </a>

              {/* Signature Tall Royal-Blue Showcase Backdrop Frame */}
              <motion.div
                initial={false}
                animate={{ y: 0, opacity: 1 }}
                className="relative w-full max-w-[356px] sm:max-w-[388px] rounded-t-[36px] bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] pt-7 sm:pt-8 px-6 sm:px-7 pb-0 flex flex-col items-center shadow-[0_-12px_40px_-18px_rgba(37,99,235,0.45)]"
              >
                {/* Live preview indicator neatly above the phone bezel (never overlaps notch!) */}
                <a
                  href="#play-spin-wheel"
                  onClick={(e) => launchHeroDemo(e, 'spin-wheel')}
                  className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#1D4ED8] shadow-sm no-underline hover:bg-[#EFF6FF] transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                  <span>Spin &amp; Win · Preview</span>
                </a>

                {/* Smartphone Frame — 100% Unobstructed Screen */}
                <a
                  href="#play-spin-wheel"
                  onClick={(e) => launchHeroDemo(e, 'spin-wheel')}
                  onMouseEnter={() => setWheelBoost(true)}
                  onMouseLeave={() => setWheelBoost(false)}
                  onFocus={() => setWheelBoost(true)}
                  onBlur={() => setWheelBoost(false)}
                  aria-label="Open interactive Spin Wheel demo preview"
                  className="group block w-full max-w-[286px] rounded-t-[36px] bg-[#0F172A] pt-3 px-3 pb-0 border-x-[3px] border-t-[3px] border-[#334155] shadow-[0_24px_60px_rgba(15,23,42,0.38)] no-underline"
                >
                  {/* Speaker notch */}
                  <div className="mx-auto w-[76px] h-[14px] rounded-b-xl bg-[#0F172A] relative z-10 -mb-2.5 flex items-center justify-center">
                    <span className="w-8 h-1 rounded-full bg-[#334155]" />
                  </div>

                  {/* Clean Bright Phone Screen */}
                  <div className="rounded-t-[26px] bg-gradient-to-b from-[#EFF6FF] to-[#ddebfb] px-5 pt-7 pb-6 flex flex-col items-center">
                    <div className="inline-flex items-center gap-1.5 mb-2">
                      <GamiflowLogo variant="symbol" className="h-3 w-auto" decorative />
                      <span className="text-[11.5px] font-bold text-[#001C57]">Gamiflow Brand</span>
                    </div>

                    <div className="text-[19px] font-extrabold text-[#0F172A] tracking-[-0.02em] text-center leading-tight">
                      Spin the Wheel!
                    </div>
                    <div className="text-[11px] font-medium text-[#334155] text-center mt-1 mb-5">
                      Tap below to explore live demos
                    </div>

                    {/* Crisp CSS/SVG Wheel (Zero Heavy Engine) */}
                    <div className="relative w-[176px] h-[176px] flex items-center justify-center mb-6">
                      {/* Pointer pin */}
                      <div
                        aria-hidden="true"
                        className="absolute -top-2 z-20 w-0 h-0 border-l-[9px] border-r-[9px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#1D4ED8] drop-shadow-sm"
                      />
                      <div
                        className={`gf-hero-wheel w-[166px] h-[166px] rounded-full border-[6px] border-white shadow-[0_10px_28px_rgba(37,99,235,0.28)] relative ${
                          wheelBoost ? 'boosted' : ''
                        }`}
                        style={{
                          background:
                            'conic-gradient(#1D4ED8 0% 16.66%, #60A5FA 16.66% 33.33%, #2563EB 33.33% 50%, #93C5FD 50% 66.66%, #3B82F6 66.66% 83.33%, #BFDBFE 83.33% 100%)',
                        }}
                      >
                        <div className="absolute inset-0 rounded-full border border-[#1D4ED8]/15" />
                      </div>
                      {/* Static center WIN hub */}
                      <div className="absolute w-[44px] h-[44px] rounded-full bg-white shadow-[0_4px_12px_rgba(15,23,42,0.18)] border-2 border-[#DBEAFE] flex items-center justify-center text-[10.5px] font-extrabold tracking-wide text-[#1D4ED8]">
                        WIN
                      </div>
                    </div>

                    {/* Phone CTA */}
                    <span className="w-full py-2.5 rounded-full bg-[#1D4ED8] group-hover:bg-[#1E40AF] text-white text-[13px] font-bold text-center shadow-[0_6px_16px_rgba(29,78,216,0.32)] transition-colors">
                      Try Live Demo →
                    </span>
                  </div>
                </a>
              </motion.div>
            </div>

            {/* Mobile-only compact game-icon ribbon (lightweight, zero overflow, artwork-ready) */}
            <div
              aria-hidden="true"
              className="sm:hidden w-full bg-[#1D4ED8] px-4 py-3.5 border-t border-white/15 flex items-center justify-center gap-2.5 flex-wrap"
            >
              {HERO_REEL_ITEMS.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="w-10 h-10 rounded-xl bg-white/95 shadow-sm flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={item.artworkSrc}
                    width={128}
                    height={128}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;
