'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Design 1: Create Your Experience
const ProcessCreateDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Game Library & Brand Themes</h4>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', backgroundColor: '#EFF6FF', padding: '4px 10px', borderRadius: '999px' }}>Step 01</span>
      </div>
      
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 700, fontSize: '20px' }}>
          🎯
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Spin & Win Experience</span>
          <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: '#64748B' }}>Brand colors: Primary Blue (#2563EB), Soft Blue (#ddebfb)</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '6px' }}>
        {['Spin Wheel', 'Scratch Card', 'Quiz Format'].map((fmt, idx) => (
          <div key={fmt} style={{
            padding: '10px',
            borderRadius: '10px',
            backgroundColor: idx === 0 ? '#EFF6FF' : '#FFFFFF',
            border: idx === 0 ? '1.5px solid #2563EB' : '1px solid #E2E8F0',
            textAlign: 'center',
            fontSize: '12px',
            fontWeight: 700,
            color: idx === 0 ? '#2563EB' : '#475569'
          }}>
            {fmt}
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', height: '140px' }}>
      <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <h5 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>Brand Identity</h5>
        <p style={{ margin: 0, fontSize: '11px', color: '#64748B' }}>Custom logos, fonts, colors & background assets</p>
        <span style={{ fontSize: '10px', color: '#1D4ED8', fontWeight: 700 }}>✓ Matches your brand</span>
      </div>
      <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <h5 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>No Code Setup</h5>
        <p style={{ margin: 0, fontSize: '11px', color: '#64748B' }}>Start with a proven game, not a blank canvas</p>
        <span style={{ fontSize: '10px', color: '#1D4ED8', fontWeight: 700 }}>✓ Ready in minutes</span>
      </div>
    </div>
  </div>
);

// Design 2: Configure Your Rewards
const ProcessRewardsDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Flexible Reward Management</h4>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', backgroundColor: '#EFF6FF', padding: '4px 10px', borderRadius: '999px' }}>Step 02</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[
          { label: '10% OFF Welcome Code', pct: 45, color: '#1D4ED8' },
          { label: 'Free Add-On Voucher', pct: 25, color: '#3B82F6' },
          { label: '15% OFF Next Order', pct: 20, color: '#60A5FA' },
          { label: 'Mystery Gift Prize', pct: 10, color: '#93C5FD' }
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ width: '140px', fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#0F172A', fontWeight: 600 }}>{item.label}</span>
            <div style={{ flex: 1, height: '8px', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${item.pct}%`, height: '100%', backgroundColor: item.color, borderRadius: '999px' }} />
            </div>
            <span style={{ width: '32px', textAlign: 'right', fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: '#0F172A', fontWeight: 700 }}>{item.pct}%</span>
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: 'flex', gap: '16px', height: '130px' }}>
      <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>Upload Your Coupons</span>
        <span style={{ fontSize: '14px', fontWeight: 800, color: '#1D4ED8' }}>Bulk CSV Import</span>
        <span style={{ fontSize: '10px', color: '#475569' }}>Unique code per player</span>
      </div>
      <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>Reward Inventory</span>
        <span style={{ fontSize: '14px', fontWeight: 800, color: '#1D4ED8' }}>Controlled Distribution</span>
        <span style={{ fontSize: '10px', color: '#475569' }}>Expiration & probability rules</span>
      </div>
    </div>
  </div>
);

// Design 3: Set Up Your Activation
const ProcessActivationDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Activations & Touchpoints</h4>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', backgroundColor: '#EFF6FF', padding: '4px 10px', borderRadius: '999px' }}>Step 03</span>
      </div>

      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '10px', color: '#1D4ED8', fontWeight: 700, textTransform: 'uppercase' }}>Active Campaign</span>
          <h5 style={{ margin: '2px 0 0 0', fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>Spring Store & Online Activation</h5>
        </div>
        <span style={{ fontSize: '11px', backgroundColor: '#DBEAFE', color: '#1D4ED8', padding: '4px 10px', borderRadius: '999px', fontWeight: 700 }}>Live Experience</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {[
          { label: 'Touchpoint 01', name: 'Checkout QR Code' },
          { label: 'Touchpoint 02', name: 'Shareable Link' },
          { label: 'Touchpoint 03', name: 'Website Embed' }
        ].map((tp, i) => (
          <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '10px', border: '1px solid #E2E8F0', padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '9px', color: '#1D4ED8', fontWeight: 700 }}>{tp.label}</span>
            <span style={{ fontSize: '12px', color: '#0F172A', fontWeight: 700 }}>{tp.name}</span>
          </div>
        ))}
      </div>
    </div>

    <div style={{ backgroundColor: '#2563EB', color: '#FFFFFF', borderRadius: '14px', padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: '12px', fontWeight: 600 }}>Switch the live game anytime without replacing existing QR codes</span>
      <span style={{ fontSize: '11px', fontWeight: 700, backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '999px' }}>Dynamic Routing</span>
    </div>
  </div>
);

// Design 4: Publish and Share
const ProcessShareDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'row', gap: '20px', alignItems: 'center' }}>
      <div style={{ width: '124px', height: '124px', backgroundColor: '#FFFFFF', borderRadius: '14px', padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.06)' }}>
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.8">
          <rect x="2" y="2" width="8" height="8" rx="1" />
          <rect x="14" y="2" width="8" height="8" rx="1" />
          <rect x="2" y="14" width="8" height="8" rx="1" />
          <rect x="14" y="14" width="4" height="4" />
          <rect x="18" y="18" width="4" height="4" />
        </svg>
        <span style={{ fontSize: '9px', fontWeight: 700, color: '#1D4ED8', marginTop: '4px' }}>SCAN TO PLAY</span>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase' }}>Step 04 • Publish Anywhere</span>
        <h4 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '18px', color: '#0F172A' }}>QR, Link or Embed Code</h4>
        <div style={{ padding: '8px 12px', backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '11px', color: '#334154', fontFamily: 'monospace' }}>play.gamiflow.io/brand</span>
          <span style={{ fontSize: '10px', fontWeight: 700, color: '#1D4ED8', cursor: 'pointer' }}>Copy Link</span>
        </div>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', height: '125px' }}>
      {[
        { title: 'Retail Counters', icon: '🛍️', desc: 'Waiting areas' },
        { title: 'Tables & Menus', icon: '🍽️', desc: 'Cafes & dining' },
        { title: 'Thank You Page', icon: '🛒', desc: 'Website embeds' },
        { title: 'Streams & Bio', icon: '🎥', desc: 'Creator links' }
      ].map((item, i) => (
        <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px' }}>
          <span style={{ fontSize: '18px' }}>{item.icon}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F172A' }}>{item.title}</span>
          <span style={{ fontSize: '9px', color: '#64748B' }}>{item.desc}</span>
        </div>
      ))}
    </div>
  </div>
);

// Design 5: Engage and Measure
const ProcessDeliverDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
      {[
        { label: 'Example Views', val: 'Sample', grow: 'By Branch' },
        { label: 'Example Plays', val: 'Sample', grow: 'By Game' },
        { label: 'Redemption', val: 'SHA-256', grow: 'Single-use' },
        { label: 'CSV Exports', val: '3 Types', grow: '90-Day Cap' }
      ].map((stat, i) => (
        <div key={i} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '9px', color: '#64748B', fontWeight: 600 }}>{stat.label}</span>
          <span style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>{stat.val}</span>
          <span style={{ fontSize: '10px', color: '#1D4ED8', fontWeight: 700 }}>{stat.grow}</span>
        </div>
      ))}
    </div>

    <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '16px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h5 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>Activation Performance</h5>
        <span style={{ fontSize: '10px', color: '#1D4ED8', fontWeight: 600, backgroundColor: '#EFF6FF', padding: '2px 8px', borderRadius: '999px' }}>Step 05 • Real-time</span>
      </div>

      <div style={{ flex: 1, position: 'relative' }}>
        <svg width="100%" height="100%" viewBox="0 0 300 100">
          <defs>
            <linearGradient id="growthGradBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 10 90 L 50 75 L 100 60 L 150 70 L 200 40 L 250 50 L 290 15 L 290 100 L 10 100 Z" fill="url(#growthGradBlue)" />
          <path d="M 10 90 L 50 75 L 100 60 L 150 70 L 200 40 L 250 50 L 290 15" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        </svg>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#94A3B8', marginTop: '6px' }}>
        <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
      </div>
    </div>
  </div>
);

const Process = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const steps = [
    {
      name: '01 — Games & Experience Builder',
      title: 'Games & Experience Builder',
      desc: 'Pick from 38 selectable formats across 6 collections. Customize themes, Brand Kit, and optional before/after forms with consent fields.',
      design: <ProcessCreateDesign />,
    },
    {
      name: '02 — Activations & Touchpoints',
      title: 'Activations & Touchpoints',
      desc: 'One Experience can run at multiple locations; each location has one live Experience. QR codes, direct links, and embeds inherit that assignment.',
      design: <ProcessActivationDesign />,
    },
    {
      name: '03 — Per-Location Rewards',
      title: 'Per-Location Rewards',
      desc: 'Import CSV coupon batches per location, set issuance limits, and pause supply by branch without affecting other locations.',
      design: <ProcessRewardsDesign />,
    },
    {
      name: '04 — Publish & Share',
      title: 'Publish & Share',
      desc: 'Publish an immutable Experience version and deploy permanent QR codes, direct links, or origin-locked website embeds.',
      design: <ProcessShareDesign />,
    },
    {
      name: '05 — Staff Redemption & Reports',
      title: 'Staff Redemption & Reports',
      desc: 'Staff redeem codes with SHA-256 lookup, single-use locking, and branch checks. Filter funnel and reward reports by Activation or Touchpoint.',
      design: <ProcessDeliverDesign />,
    },
  ];

  const metrics = [
    { value: '38', label: 'Selectable Formats' },
    { value: '6', label: 'Game Collections' },
    { value: '0', label: 'App Installs Needed' },
    { value: '1 Live', label: 'Experience Per Location' },
    { value: 'Permanent', label: 'QR Code Links' },
    { value: 'SHA-256', label: 'Staff Redemption' },
  ];

  const activeStep = steps[activeStepIndex];

  return (
    <section id="how-it-works" className="w-full bg-[#2563EB] text-white overflow-x-clip">
      <style>{`
        @keyframes gfProcessMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .gf-process-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: gfProcessMarquee 26s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .gf-process-track {
            animation: none;
          }
        }
      `}</style>

      <div className="gf-container gf-section">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[720px] mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#93C5FD]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#DBEAFE]">
              How Gamiflow works
            </span>
          </div>
          <h2 className="m-0 font-bold text-white tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,50px)]">
            How Gamiflow works
          </h2>
          <p className="mt-4 mb-0 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#EFF6FF]/90">
            Getting started doesn&apos;t require a development team or a complicated setup.
          </p>
        </div>

        {/* Fluid Interactive 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] gap-6 lg:gap-10 items-start">
          {/* Step Selector List */}
          <div role="tablist" aria-label="How Gamiflow works steps" className="flex flex-col gap-2.5">
            {steps.map((step, index) => {
              const isActive = index === activeStepIndex;
              return (
                <button
                  key={step.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStepIndex(index)}
                  className={`w-full text-left rounded-2xl px-5 py-4 min-h-[54px] border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1D4ED8] border-white shadow-lg'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                  }`}
                >
                  <div className={`text-[14px] sm:text-[15px] font-bold ${isActive ? 'text-[#1D4ED8]' : 'text-white'}`}>
                    {step.name}
                  </div>
                  {isActive && (
                    <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.5] text-[#334155]">
                      {step.desc}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Step Visual Panel */}
          <motion.div
            key={activeStepIndex}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="rounded-[24px] bg-white text-[#0F172A] shadow-[0_24px_56px_-18px_rgba(15,23,42,0.35)] overflow-hidden border border-white/30"
          >
            <div className="px-6 pt-6 pb-2">
              <h3 className="m-0 text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#0F172A]">
                {activeStep.title}
              </h3>
              <p className="mt-1.5 mb-0 text-[14.5px] text-[#475569] leading-[1.55] lg:hidden">
                {activeStep.desc}
              </p>
            </div>
            <div className="w-full min-h-[340px] sm:min-h-[390px] overflow-x-auto">
              {activeStep.design}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      <div className="w-full bg-[#1D4ED8] border-t border-white/15 py-5 overflow-hidden">
        <div className="gf-process-track gap-10 px-6">
          {[...metrics, ...metrics].map((metric, idx) => (
            <div key={`${metric.label}-${idx}`} className="flex items-baseline gap-2.5 whitespace-nowrap">
              <span className="text-[20px] sm:text-[22px] font-extrabold text-white">{metric.value}</span>
              <span className="text-[13px] font-medium text-[#DBEAFE]">/ {metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  fullWidthWrapper: {
    width: '100%',
    height: '460vh',
    position: 'relative',
  },
  stickyWindow: {
    position: 'sticky',
    top: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  container: {
    width: '1600px',
    height: '1077px',
    position: 'relative',
    transformOrigin: 'top center',
    flexShrink: 0,
  },
  topGreenArea: {
    position: 'absolute',
    height: '976px',
    top: '0px',
    backgroundColor: '#1D4ED8',
  },
  headerFrame: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    position: 'absolute',
    width: '844px',
    height: '210px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '80px',
    zIndex: 10,
  },
  pillRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    width: 'auto',
    height: '24px',
  },
  pillSquare: {
    width: '8px',
    height: '8px',
    backgroundColor: '#93C5FD',
    borderRadius: '2px',
  },
  pillText: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 500,
    fontSize: '18px',
    lineHeight: '24px',
    textAlign: 'center',
    color: '#FEFFFF',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    width: '844px',
  },
  mainTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '58px',
    lineHeight: '64px',
    textAlign: 'center',
    letterSpacing: '-0.02em',
    color: '#FEFFFF',
    margin: 0,
    width: '820px',
  },
  subTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textAlign: 'center',
    color: '#FEFFFF',
    margin: 0,
    width: '600px',
    opacity: 0.9,
  },
  leftNavContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: '20px',
    position: 'absolute',
    width: '360px',
    left: '90px',
    top: '360px',
    zIndex: 10,
  },
  navTrack: {
    width: '3px',
    height: '256px',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: '2px',
    position: 'relative',
    marginTop: '6px',
  },
  navIndicator: {
    width: '3px',
    height: '40px',
    backgroundColor: '#93C5FD',
    borderRadius: '2px',
    position: 'absolute',
    left: 0,
    transition: 'top 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
  },
  navTextList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '26px',
  },
  navItem: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: '20px',
    lineHeight: '28px',
    userSelect: 'none',
    whiteSpace: 'nowrap',
  },
  rightContentArea: {
    position: 'absolute',
    left: '480px',
    top: '340px',
    width: '1000px',
    display: 'flex',
    flexDirection: 'row',
    gap: '40px',
    alignItems: 'flex-start',
    zIndex: 10,
  },
  rightTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    width: '380px',
    paddingTop: '20px',
  },
  rightTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '36px',
    lineHeight: '42px',
    color: '#FEFFFF',
    margin: 0,
  },
  rightDesc: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#FFFFFF',
    margin: 0,
  },
  screenPreviewWrapper: {
    width: '580px',
    height: '470px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
  },
  bottomMetricsBar: {
    position: 'absolute',
    height: '101px',
    top: '976px',
    backgroundColor: '#ddebfb',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    zIndex: 10,
  },
  metricsMarqueeScroller: {
    display: 'flex',
    width: 'max-content',
    animation: 'processMarquee 25s linear infinite',
  },
  metricsTrack: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '60px',
    paddingRight: '60px',
    width: 'max-content',
    flexShrink: 0,
  },
  metricGroup: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
  },
  metricValue: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '36px',
    color: '#1D4ED8',
  },
  metricLabel: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    color: '#1D4ED8',
  }
} satisfies Record<string, React.CSSProperties>;

export default Process;
