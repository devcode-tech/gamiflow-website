'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { GamiflowLogo } from '@/components/GamiflowLogo';

export interface SiteHeaderProps {
  /** True on the homepage (`/`) so section anchors scroll in-page. */
  isHome?: boolean;
  /** Highlights the active route in primary navigation. */
  activePath?: '/pricing';
}

const SIGNUP_URL = 'https://app.gamiflow.com/auth/signup';
const LOGIN_URL = 'https://app.gamiflow.com/auth/login';

function getNavItems(isHome: boolean) {
  const prefix = isHome ? '' : '/';
  return [
    { label: 'Preview', href: `${prefix}#game-preview`, active: false },
    { label: 'Walkthrough', href: `${prefix}#product-walkthrough`, active: false },
    { label: 'Capabilities', href: `${prefix}#bento-features`, active: false },
    { label: 'How It Works', href: `${prefix}#how-it-works`, active: false },
    { label: 'Pricing', href: '/pricing', active: true },
  ] as const;
}

export function SiteHeader({ isHome = false, activePath }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollYRef = useRef(0);
  const isHiddenRef = useRef(false);
  const isCompactRef = useRef(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isHeaderCompact, setIsHeaderCompact] = useState(false);
  const [isHeaderFocused, setIsHeaderFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const navItems = getNavItems(isHome);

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

  return (
    <>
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
          {isHome ? (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
              aria-label="Gamiflow — back to top"
              className="inline-flex items-center bg-transparent border-0 p-1 -ml-1 min-h-[44px] cursor-pointer shrink-0"
            >
              <GamiflowLogo variant="horizontal-light" className="h-[26px] w-auto" />
            </button>
          ) : (
            <Link
              href="/"
              aria-label="Gamiflow — home"
              className="inline-flex items-center p-1 -ml-1 min-h-[44px] no-underline shrink-0"
            >
              <GamiflowLogo variant="horizontal-light" className="h-[26px] w-auto" />
            </Link>
          )}

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navItems.map((item) => {
              const isCurrent = activePath === '/pricing' && item.active;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 text-[14px] no-underline whitespace-nowrap py-2 transition-colors ${
                    isCurrent
                      ? 'font-bold text-[#1E3A8A]'
                      : 'font-semibold text-[#1D4ED8] hover:text-[#1E3A8A]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-[2px] ${
                      isCurrent ? 'bg-[#1E3A8A]' : 'bg-[#2563EB]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <a
              href={LOGIN_URL}
              className="text-[14px] font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] no-underline whitespace-nowrap px-2 py-2"
            >
              Open App
            </a>
            <a
              href={SIGNUP_URL}
              className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold px-5 min-h-[42px] no-underline whitespace-nowrap transition-colors shadow-sm"
            >
              Create Account
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-transparent border border-[#1D4ED8]/20 text-[#1D4ED8] cursor-pointer shrink-0"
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
              {navItems.map((item) => {
                const isCurrent = activePath === '/pricing' && item.active;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 min-h-[44px] px-2 rounded-lg text-[16px] no-underline ${
                      isCurrent
                        ? 'font-bold text-[#1E3A8A] bg-white/70'
                        : 'font-semibold text-[#1D4ED8] hover:bg-white/60'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href="/support"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-2 rounded-lg text-[16px] font-semibold text-[#1D4ED8] hover:bg-white/60 no-underline"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>Support &amp; Docs</span>
              </a>
              <a
                href={LOGIN_URL}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-2 rounded-lg text-[16px] font-semibold text-[#1D4ED8] hover:bg-white/60 no-underline"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <span>Open App</span>
              </a>
              <div className="pt-2">
                <a
                  href={SIGNUP_URL}
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold px-6 min-h-[46px] no-underline w-full sm:w-auto"
                >
                  Create Account
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
