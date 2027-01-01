'use client';

import React from 'react';
import { GamiflowLogo } from '@/components/GamiflowLogo';

interface GamiflowLoaderProps {
  label?: string;
  accentColor?: string;
  textColor?: string;
  backgroundColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Lightweight standalone branded loader using the authentic Gamiflow SVG symbol.
 * Renders directly against the active theme background with zero container box,
 * pure CSS transform/opacity motion, and full prefers-reduced-motion support.
 */
export function GamiflowLoader({
  label = 'Loading game preview…',
  accentColor = '#2563EB',
  textColor = '#0F172A',
  backgroundColor = 'transparent',
  reducedMotion = false,
  className = '',
}: GamiflowLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="gamiflow-loader"
      className={`flex flex-col items-center justify-center gap-4 p-6 text-center ${className}`}
      style={{ backgroundColor, color: textColor }}
    >
      <style>{`
        @keyframes gfLoaderFloat {
          0%, 100% { opacity: 0.86; transform: translateY(0px) scale(0.985); }
          50% { opacity: 1; transform: translateY(-4px) scale(1.02); }
        }
        @keyframes gfLoaderDot {
          0%, 80%, 100% { opacity: 0.28; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.1); }
        }
        .gf-loader-symbol {
          animation: gfLoaderFloat 2.1s ease-in-out infinite;
          will-change: transform, opacity;
        }
        .gf-loader-dot {
          animation: gfLoaderDot 1.2s ease-in-out infinite;
        }
        .gf-loader-dot-2 { animation-delay: 0.16s; }
        .gf-loader-dot-3 { animation-delay: 0.32s; }
        @media (prefers-reduced-motion: reduce) {
          .gf-loader-symbol,
          .gf-loader-dot {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className={reducedMotion ? '' : 'gf-loader-symbol'}
      >
        <GamiflowLogo variant="symbol" className="h-8 w-auto" decorative />
      </div>

      <div className="flex flex-col items-center gap-2.5">
        <span className="text-[13.5px] font-medium tracking-[-0.01em] opacity-90">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1.5"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${reducedMotion ? 'opacity-60' : 'gf-loader-dot'}`}
            style={{ backgroundColor: accentColor }}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full ${reducedMotion ? 'opacity-60' : 'gf-loader-dot gf-loader-dot-2'}`}
            style={{ backgroundColor: accentColor }}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full ${reducedMotion ? 'opacity-60' : 'gf-loader-dot gf-loader-dot-3'}`}
            style={{ backgroundColor: accentColor }}
          />
        </span>
      </div>
    </div>
  );
}
