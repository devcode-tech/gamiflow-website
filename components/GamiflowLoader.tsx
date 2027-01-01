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
 * Lightweight branded loader using the authentic Gamiflow SVG brand symbol.
 * Uses pure CSS opacity/scale motion and respects prefers-reduced-motion.
 */
export function GamiflowLoader({
  label = 'Loading…',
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
      className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
      style={{ backgroundColor, color: textColor }}
    >
      <style>{`
        @keyframes gfBrandPulse {
          0%, 100% { opacity: 0.72; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        .gf-brand-loader-mark {
          animation: gfBrandPulse 1.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .gf-brand-loader-mark {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="relative flex h-12 w-12 items-center justify-center rounded-2xl border shadow-xs"
        style={{
          borderColor: `${accentColor}33`,
          backgroundColor: `${accentColor}14`,
        }}
      >
        <div className={reducedMotion ? '' : 'gf-brand-loader-mark'}>
          <GamiflowLogo variant="symbol" className="h-5 w-auto" decorative />
        </div>
      </div>

      <span className="text-sm font-medium opacity-90">{label}</span>
    </div>
  );
}
