'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Shield, Layers, ArrowUpRight, CheckCircle2, Sparkle } from 'lucide-react';

const evidenceCards = [
  {
    name: 'Permanent QR Routing',
    role: 'Activations & Touchpoints',
    quote:
      'One Experience can run at multiple locations, and each location has one live Experience. QR codes, direct links, and website embeds inherit that assignment automatically.',
    initials: 'QR',
  },
  {
    name: 'Per-Location Rewards',
    role: 'Coupon Inventory & Staff Redemption',
    quote:
      'Import CSV coupon batches per branch, set issuance limits, and pause supply by location. Staff redeem codes using SHA-256 lookup, single-use locking, and wrong-branch checks.',
    initials: 'PR',
  },
  {
    name: 'Reusable Workspace Library',
    role: 'Themes, Games & Forms',
    quote:
      'Save Reusable Themes, Brand Kits, Saved Game Configs, and versioned Forms once — then apply them across campaigns and branch launches without rebuilding from scratch.',
    initials: 'RL',
  },
];

const Testimonials = () => {
  const doubledIndices = [0, 1, 2, 0, 1, 2];

  return (
    <section
      id="testimonials"
      className="w-full bg-[#ddebfb] py-[110px] px-8 md:px-[80px] selection:bg-[#2563EB] selection:text-white"
    >
      <style>{`
        @keyframes marquee-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
      `}</style>

      <div className="max-w-[1280px] mx-auto">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-[48px] gap-6">
          <div className="max-w-[660px]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-[44px] h-[44px] rounded-full border border-[#BFDBFE] flex items-center justify-center bg-white overflow-hidden shadow-xs">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkle size={18} className="text-[#1D4ED8] fill-[#2563EB]" />
                </motion.div>
              </div>
              <div className="px-4 py-2.5 rounded-full border border-[#BFDBFE] flex items-center justify-center bg-white shadow-xs">
                <span className="text-[15px] font-semibold text-[#1D4ED8] tracking-tight whitespace-nowrap">
                  Built for Real Operations
                </span>
              </div>
            </div>

            <h2
              className="text-[42px] md:text-[56px] text-[#0F172A] leading-[1.08] tracking-tight m-0"
              style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}
            >
              Operational controls
              <br />
              <span className="text-[#1D4ED8]">built into Gamiflow</span>
            </h2>
          </div>

          <div className="max-w-[320px] md:text-right pb-2">
            <p className="text-[15px] text-[#475569] font-normal leading-relaxed m-0">
              Verified product capabilities across locations, rewards, redemption, and embeds — replacing placeholder reviews with real platform facts.
            </p>
          </div>
        </div>

        {/* Three-column equal-height grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px] items-stretch">
          {/* Left Column — Product Summary Card */}
          <div className="flex flex-col bg-white p-8 rounded-[32px] border border-[#BFDBFE]/60 min-h-[480px] lg:h-[560px] shadow-[0_10px_30px_rgba(37,99,235,0.05)]">
            <div className="flex items-start gap-[14px] mb-[28px]">
              <div className="flex items-baseline gap-1">
                <span className="text-[44px] font-bold text-[#0F172A] leading-none tracking-tight">40</span>
                <span className="text-[14px] text-[#64748B] font-medium">formats</span>
              </div>
              <div className="pt-1.5 text-[13px] text-[#475569] leading-[1.35] font-medium">
                Across <strong className="text-[#0F172A] font-bold">6 game &amp; format</strong>
                <br />
                collections in the app
              </div>
            </div>

            <div className="space-y-[16px] mb-[32px]">
              <div className="flex items-center gap-[12px]">
                <MapPin size={17} className="text-[#1D4ED8] shrink-0" />
                <span className="text-[14px] text-[#334155] font-medium tracking-tight">
                  1 live Experience per location, inherited by Touchpoints
                </span>
              </div>
              <div className="flex items-center gap-[12px]">
                <Shield size={17} className="text-[#1D4ED8] shrink-0" />
                <span className="text-[14px] text-[#334155] font-medium tracking-tight">
                  Origin-locked embeds &amp; SHA-256 hashed codes
                </span>
              </div>
              <div className="flex items-center gap-[12px]">
                <Layers size={17} className="text-[#1D4ED8] shrink-0" />
                <span className="text-[14px] text-[#334155] font-medium tracking-tight">
                  Reusable Themes, Saved Games &amp; versioned Forms
                </span>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-[#E2E8F0]">
              <p className="text-[14px] text-[#64748B] mb-0.5 font-normal m-0">
                Try the live browser demos
              </p>
              <p className="text-[16px] font-bold text-[#0F172A] mb-[18px] tracking-tight mt-1">
                Spin Wheel &amp; Tap Reaction
              </p>
              <div
                className="flex items-center gap-[8px] group w-fit cursor-pointer"
                onClick={() => document.getElementById('game-preview')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <button
                  type="button"
                  className="px-8 py-[14px] bg-[#2563EB] text-white text-[15px] font-bold rounded-full hover:bg-[#1D4ED8] transition-all cursor-pointer whitespace-nowrap duration-300 active:scale-95 shadow-sm border-0"
                >
                  Open Game Preview
                </button>
                <button
                  type="button"
                  aria-label="Open Game Preview"
                  className="w-[48px] h-[48px] bg-[#2563EB] rounded-full flex items-center justify-center text-white hover:bg-[#1D4ED8] transition-all cursor-pointer shadow-sm duration-300 group-hover:-translate-x-1.5 active:scale-95 border-0"
                >
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Center Column — Branded Architecture Highlight Card (replaces Unsplash stock photo) */}
          <div className="flex min-h-[480px] lg:h-[560px]">
            <div className="relative w-full h-full rounded-[32px] overflow-hidden shadow-[0_12px_32px_rgba(15,23,42,0.12)] flex flex-col justify-between p-8 bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] text-white">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#93C5FD] bg-white/10 px-3 py-1 rounded-full">
                  Merchant Journey
                </span>
                <span className="text-[11px] text-[#DBEAFE] font-medium">Read-only evidence</span>
              </div>

              <div className="space-y-2.5 my-auto py-6">
                {[
                  '1. Games Library',
                  '2. Experience Builder',
                  '3. Activations (Locations)',
                  '4. Touchpoints (Inherited)',
                  '5. Per-Location Rewards',
                  '6. Publish & Staff Redemption',
                ].map((step) => (
                  <div
                    key={step}
                    className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-[14px] font-semibold text-white"
                  >
                    {step}
                  </div>
                ))}
              </div>

              <p className="text-[13px] text-[#DBEAFE] leading-relaxed m-0">
                Real app screenshots pending capture for this showcase slot (see handoff list).
              </p>
            </div>
          </div>

          {/* Right Column — Vertical Infinite Marquee of Verified Capabilities */}
          <div className="md:col-span-2 lg:col-span-1 min-h-[480px] lg:h-[560px] relative overflow-hidden rounded-[32px] border border-[#BFDBFE]/60 bg-white/40">
            <div
              className="flex flex-col gap-4 p-2.5"
              style={{ animation: 'marquee-up 30s linear infinite' }}
            >
              {doubledIndices.map((itemIdx, idx) => {
                const item = evidenceCards[itemIdx];
                return (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-[24px] border border-[#E2E8F0] shadow-xs flex flex-col shrink-0"
                  >
                    <div className="flex items-center gap-1.5 mb-3 text-[#1D4ED8] text-[12px] font-bold uppercase tracking-wider">
                      <CheckCircle2 size={14} className="shrink-0" />
                      <span>In App Source</span>
                    </div>
                    <p className="text-[14px] text-[#334155] font-medium leading-[1.6] mb-4 m-0">
                      {item.quote}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-bold text-[12px] flex items-center justify-center shrink-0">
                        {item.initials}
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-[#0F172A]">{item.name}</div>
                        <div className="text-[12px] text-[#64748B] font-medium">{item.role}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
