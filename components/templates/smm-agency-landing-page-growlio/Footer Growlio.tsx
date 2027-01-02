'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GamiflowLogo } from '@/components/GamiflowLogo';

const FLOATING_TILES = [
  {
    key: 'target',
    pos: 'left-[5%] xl:left-[7%] top-[76px] -rotate-6',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.1" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.8" fill="#2563EB" />
      </svg>
    ),
  },
  {
    key: 'gift',
    pos: 'left-[14%] xl:left-[18%] top-[210px] rotate-6',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.1" aria-hidden="true">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
  },
  {
    key: 'qr',
    pos: 'right-[14%] xl:right-[18%] top-[200px] -rotate-6',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.1" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="3" height="3" fill="#2563EB" stroke="none" />
        <rect x="18" y="18" width="3" height="3" fill="#2563EB" stroke="none" />
      </svg>
    ),
  },
  {
    key: 'star',
    pos: 'right-[5%] xl:right-[7%] top-[72px] rotate-6',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.1" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
] as const;

export interface FooterProps {
  /** True on the homepage (`/`) so section anchors scroll in-page. */
  isHome?: boolean;
  /** Override FAQ anchor destination on subpages (e.g. `#pricing-faq`). */
  faqHref?: string;
}

const Footer = ({ isHome = true, faqHref }: FooterProps) => {
  const sectionPrefix = isHome ? '' : '/';
  const resolvedFaqHref = faqHref ?? `${sectionPrefix}#faq`;
  const ctaHref = isHome ? '#pricing' : '/pricing#pricing';
  const ctaLabel = isHome ? 'View Plans' : 'Compare Plans';
  const footerRef = useRef<HTMLElement>(null);
  const eyesRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isFooterNearView, setIsFooterNearView] = useState(false);
  const [pupilOffset, setPupilOffset] = useState({
    left: { x: 0, y: 0 },
    right: { x: 0, y: 0 },
  });

  // Suspend global pointer tracking whenever the footer is offscreen
  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || typeof IntersectionObserver === 'undefined') {
      setIsFooterNearView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsFooterNearView(Boolean(entry?.isIntersecting));
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isFooterNearView) {
      if (prefersReducedMotion) {
        setPupilOffset({ left: { x: 0, y: 0 }, right: { x: 0, y: 0 } });
      }
      return;
    }

    let rafId: number | null = null;
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const node = eyesRef.current;
      if (!node) return;
      if (rafId !== null) window.cancelAnimationFrame(rafId);

      const clientX = event.clientX;
      const clientY = event.clientY;
      rafId = window.requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        // Clamp pupils comfortably inside the tall pill eye shape
        const maxDistX = Math.min(28, rect.width * 0.055);
        const maxDistY = Math.min(46, rect.height * 0.16);

        const calcOffset = (centerX: number, centerY: number) => {
          const dx = clientX - centerX;
          const dy = clientY - centerY;
          const dist = Math.hypot(dx, dy) || 1;
          const strength = Math.min(dist / 280, 1);
          return {
            x: (dx / dist) * maxDistX * strength,
            y: (dy / dist) * maxDistY * strength,
          };
        };

        const eyeCenterY = rect.top + rect.height / 2;
        setPupilOffset({
          left: calcOffset(rect.left + rect.width * 0.24, eyeCenterY),
          right: calcOffset(rect.left + rect.width * 0.76, eyeCenterY),
        });
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, isFooterNearView]);

  return (
    <footer ref={footerRef} id="contact" className="w-full bg-[#1B1B1B] text-[#EFF6FF] relative overflow-hidden">
      {/* Centered Charcoal CTA Header + Margin Floating Game Elements */}
      <div className="gf-container relative z-10 pt-16 pb-10 sm:pt-24 sm:pb-14 flex flex-col items-center text-center">
        {FLOATING_TILES.map((tile, idx) => (
          <motion.div
            key={tile.key}
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.12 + idx * 0.06 }}
            className={`hidden lg:flex items-center justify-center w-14 h-14 rounded-[18px] bg-[#EFF6FF] shadow-[0_12px_28px_rgba(0,0,0,0.28)] absolute ${tile.pos}`}
          >
            {tile.icon}
          </motion.div>
        ))}

        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 font-bold text-white tracking-[-0.02em] leading-[1.08] text-[clamp(32px,4.8vw,60px)] max-w-[780px]"
        >
          More than a game. A new way to engage.
        </motion.h2>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-5 mb-0 text-[15.5px] sm:text-[18px] leading-[1.6] text-[#EFF6FF]/90 max-w-[580px]"
        >
          Ready to make engagement more interesting? Give people something to play and explore Gamiflow’s plans for your first experience.
        </motion.p>

        {/* Original Signature White Pill-in-Ring Pricing CTA — immediately visible with no delayed entrance */}
        <a
          href={ctaHref}
          className="group mt-8 inline-flex items-center gap-2 p-1.5 rounded-full border-[1.5px] border-white hover:border-[#DBEAFE] no-underline transition-colors"
        >
          <span className="px-7 min-h-[48px] rounded-full bg-white group-hover:bg-[#EFF6FF] text-[#1D4ED8] text-[17px] sm:text-[19px] font-bold flex items-center justify-center transition-colors">
            {ctaLabel}
          </span>
          <span
            aria-hidden="true"
            className="w-[48px] h-[48px] rounded-full bg-white group-hover:bg-[#EFF6FF] flex items-center justify-center transition-colors"
          >
            <svg width="14" height="19" viewBox="0 0 14 19" fill="none">
              <path d="M1.8 1.8L11.8 9.5L1.8 17.2" stroke="#1D4ED8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>

      {/* Signature Large Animated Royal-Blue Curved Ellipse + Symmetrical Centered Eyes */}
      <div className="relative w-full pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-12">
        <motion.div
          aria-hidden="true"
          data-testid="footer-blue-curve"
          initial={prefersReducedMotion ? false : { y: 120, opacity: 0.85 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[185%] sm:w-[145%] lg:w-[126%] min-w-[640px] h-[165%] sm:h-[215%] lg:h-[235%] rounded-[50%] bg-[#2563EB]"
        />

        <div className="relative z-10 gf-container flex flex-col items-center">
          {/* Original Iconic Centered Tall Pill Eyes */}
          <div
            ref={eyesRef}
            aria-hidden="true"
            data-testid="interactive-footer-eyes"
            className="mx-auto mb-12 sm:mb-14 flex items-center justify-center gap-6 sm:gap-10 lg:gap-14 w-fit select-none"
          >
            {(['left', 'right'] as const).map((side) => (
              <div
                key={side}
                className="w-[100px] h-[166px] sm:w-[152px] sm:h-[252px] lg:w-[200px] lg:h-[332px] rounded-full bg-white shadow-[0_20px_44px_rgba(15,23,42,0.16)] relative flex items-center justify-center overflow-hidden"
              >
                <div
                  data-testid={`footer-eye-pupil-${side}`}
                  className="w-[54px] h-[54px] sm:w-[82px] sm:h-[82px] lg:w-[108px] lg:h-[108px] rounded-full bg-[#2563EB] relative"
                  style={{
                    transform: `translate(${pupilOffset[side].x}px, ${pupilOffset[side].y}px)`,
                    transition: prefersReducedMotion ? 'none' : 'transform 0.09s ease-out',
                  }}
                >
                  <span className="absolute top-[16%] left-[22%] w-[24%] h-[24%] rounded-full bg-white/80" />
                </div>
              </div>
            ))}
          </div>

          {/* Balanced 5-Column Desktop Navigation (Brand + Product + Solutions + Legal + Account & Support) */}
          <div
            data-testid="footer-nav-grid"
            className="w-full max-w-[1160px] pt-9 border-t border-white/20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.35fr_1fr_1fr_0.9fr_1.05fr] gap-x-6 gap-y-7 sm:gap-8 text-left"
          >
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-start">
              <a
                href={isHome ? '#' : '/'}
                aria-label={isHome ? 'Gamiflow — back to top' : 'Gamiflow — home'}
                className="inline-flex items-center rounded-full bg-white/95 px-3.5 py-2 shadow-sm no-underline mb-3.5"
              >
                <GamiflowLogo variant="horizontal-light" className="h-[22px] w-auto" />
              </a>
              <p className="m-0 text-[14px] leading-[1.6] text-[#EFF6FF]/90 max-w-[260px]">
                Playable mini-games and instant rewards built for businesses, venues, and agencies.
              </p>
            </div>

            {/* Product */}
            <div className="flex flex-col items-start">
              <h3 className="m-0 mb-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">
                Product
              </h3>
              <ul className="list-none m-0 p-0 flex flex-col gap-1 items-start">
                <li>
                  <a href={`${sectionPrefix}#game-preview`} className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Playable Catalog</span>
                  </a>
                </li>
                <li>
                  <a href={`${sectionPrefix}#product-walkthrough`} className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Platform Walkthrough</span>
                  </a>
                </li>
                <li>
                  <a href={`${sectionPrefix}#why-gamiflow`} className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Why Gamiflow</span>
                  </a>
                </li>
                <li>
                  <a href="/pricing" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Pricing</span>
                  </a>
                </li>
                <li>
                  <a href="/changelog" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Changelog</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Solutions */}
            <div className="flex flex-col items-start">
              <h3 className="m-0 mb-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">
                Solutions
              </h3>
              <ul className="list-none m-0 p-0 flex flex-col gap-1 items-start">
                <li>
                  <a href="/solutions/retail" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Retail &amp; Stores</span>
                  </a>
                </li>
                <li>
                  <a href="/solutions/restaurants-cafes" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Restaurants &amp; Cafés</span>
                  </a>
                </li>
                <li>
                  <a href="/solutions/ecommerce" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>E-commerce</span>
                  </a>
                </li>
                <li>
                  <a href="/solutions/agencies" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Marketing Agencies</span>
                  </a>
                </li>
                <li>
                  <a href="/solutions/events" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Events &amp; Exhibitions</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="flex flex-col items-start">
              <h3 className="m-0 mb-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">
                Legal
              </h3>
              <ul className="list-none m-0 p-0 flex flex-col gap-1 items-start">
                <li>
                  <a href="/privacy" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Privacy Policy</span>
                  </a>
                </li>
                <li>
                  <a href="/terms" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Terms &amp; Conditions</span>
                  </a>
                </li>
                <li>
                  <a href="/security" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Security</span>
                  </a>
                </li>
                <li>
                  <a href="/refund-policy" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Refund Policy</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Account & Support */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-start pt-3 border-t border-white/15 md:pt-0 md:border-t-0">
              <h3 className="m-0 mb-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">
                Account &amp; Support
              </h3>
              <ul className="list-none m-0 p-0 flex flex-row flex-wrap gap-x-5 gap-y-1 md:flex-col md:gap-1 items-start">
                <li>
                  <a href="https://app.gamiflow.com/auth/signup" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-semibold text-white hover:text-[#DBEAFE] no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-white" aria-hidden="true" />
                    <span>Create Account</span>
                  </a>
                </li>
                <li>
                  <a href="https://app.gamiflow.com/auth/login" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Open App</span>
                  </a>
                </li>
                <li>
                  <a href="/support" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>Support &amp; Docs</span>
                  </a>
                </li>
                <li>
                  <a href={resolvedFaqHref} className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>FAQ</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:support@gamiflow.com" className="inline-flex items-center gap-2 min-h-[36px] text-[14.5px] font-medium text-[#EFF6FF] hover:text-white no-underline">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#DBEAFE]/75" aria-hidden="true" />
                    <span>support@gamiflow.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full max-w-[1120px] mt-8 pt-5 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-white/95">
            <p className="m-0">© {new Date().getFullYear()} Gamiflow. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
