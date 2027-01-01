'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const MERCHANT_JOURNEY_STAGES = [
  {
    id: 'qr',
    num: '01',
    label: 'QR / Link',
    detail: 'Counter QR, share link or embed',
    stepIndex: 3,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="3" height="3" fill="currentColor" stroke="none" />
        <rect x="18" y="18" width="3" height="3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'play',
    num: '02',
    label: 'Branded Play',
    detail: 'Zero-install mobile game',
    stepIndex: 0,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'reward',
    num: '03',
    label: 'Eligible Reward',
    detail: 'Rule-based voucher or code',
    stepIndex: 2,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" rx="1" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
  },
  {
    id: 'fulfill',
    num: '04',
    label: 'Fulfillment',
    detail: 'Staff check or POS coupon',
    stepIndex: 4,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    id: 'report',
    num: '05',
    label: 'Reporting',
    detail: 'Plays, claims & CSV exports',
    stepIndex: 4,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </svg>
    ),
  },
] as const;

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
        <h4 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Illustrative Offer Mix</h4>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', backgroundColor: '#EFF6FF', padding: '4px 10px', borderRadius: '999px' }}>Rewards Step</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[
          { label: '10% Off Discount', pct: 45, color: '#1D4ED8' },
          { label: 'Free Add-On Voucher', pct: 25, color: '#3B82F6' },
          { label: 'Gift Voucher Offer', pct: 20, color: '#60A5FA' },
          { label: 'Custom Prize Entry', pct: 10, color: '#93C5FD' }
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
        <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>External Coupons</span>
        <span style={{ fontSize: '14px', fontWeight: 800, color: '#1D4ED8' }}>Reviewed CSV Import</span>
        <span style={{ fontSize: '10px', color: '#475569' }}>Duplicates flagged before save</span>
      </div>
      <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>Managed Vouchers</span>
        <span style={{ fontSize: '14px', fontWeight: 800, color: '#1D4ED8' }}>Staff-Verified Supply</span>
        <span style={{ fontSize: '10px', color: '#475569' }}>Shared or per-activation limits</span>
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
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', backgroundColor: '#EFF6FF', padding: '4px 10px', borderRadius: '999px' }}>Channels</span>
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
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase' }}>Publish &amp; Share</span>
        <h4 style={{ margin: 0, fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '18px', color: '#0F172A' }}>QR, Link or Embed Code</h4>
        <div style={{ padding: '8px 12px', backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '11px', color: '#334154', fontFamily: 'monospace' }}>app.gamiflow.com/p/brand</span>
          <span style={{ fontSize: '10px', fontWeight: 700, color: '#1D4ED8' }}>Copy Link</span>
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
        { label: 'Example Views', val: 'Sample', grow: 'By Activation' },
        { label: 'Example Plays', val: 'Sample', grow: 'By Format' },
        { label: 'Fulfillment', val: 'Verified', grow: 'Managed Vouchers' },
        { label: 'Exports', val: 'CSV', grow: 'Plan-Dependent' }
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
        <span style={{ fontSize: '10px', color: '#1D4ED8', fontWeight: 600, backgroundColor: '#EFF6FF', padding: '2px 8px', borderRadius: '999px' }}>Illustrative • Funnel &amp; CSV</span>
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
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeJourneyId, setActiveJourneyId] = useState<(typeof MERCHANT_JOURNEY_STAGES)[number]['id']>('play');
  const [isSectionInView, setIsSectionInView] = useState(false);
  const [isMarqueePausedByUser, setIsMarqueePausedByUser] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Suspend continuous metrics marquee while offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsSectionInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '100px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeJourneyIdx = MERCHANT_JOURNEY_STAGES.findIndex((s) => s.id === activeJourneyId);
  const journeyProgress = activeJourneyIdx >= 0 ? activeJourneyIdx / (MERCHANT_JOURNEY_STAGES.length - 1) : 0;

  const handleSelectJourney = (stage: (typeof MERCHANT_JOURNEY_STAGES)[number]) => {
    setActiveJourneyId(stage.id);
    setActiveStepIndex(stage.stepIndex);
  };

  const handleSelectStep = (index: number) => {
    setActiveStepIndex(index);
    const matchingStage = MERCHANT_JOURNEY_STAGES.find((s) => s.stepIndex === index);
    if (matchingStage) setActiveJourneyId(matchingStage.id);
  };

  const steps = [
    {
      name: '01 — Choose Game & Appearance',
      title: 'Steps 1–2: Game & Appearance',
      desc: 'Choose from available formats or saved Game Studio presets (18 Studio, 20 Experience Builder), then apply your Brand Kit, compatible theme, and supported styling.',
      design: <ProcessCreateDesign />,
    },
    {
      name: '02 — Forms & Activations',
      title: 'Steps 3–4: Flow & Forms + Activations',
      desc: 'Attach a published consent-aware form where supported, then search and check eligible physical locations or digital channels with live availability status.',
      design: <ProcessActivationDesign />,
    },
    {
      name: '03 — Configure Rewards & Supply',
      title: 'Step 5: Rewards',
      desc: 'Create reusable offers with shared or activation-specific supply. Choose staff-verified Gamiflow vouchers or import external coupon codes from CSV with reviewed duplicate handling.',
      design: <ProcessRewardsDesign />,
    },
    {
      name: '04 — Review, Publish & Share',
      title: 'Step 6: Review & Publish',
      desc: 'Save, resolve readiness checks, and publish. Distribute through permanent QR codes, shareable links, and authorized website embeds without affecting prior published versions mid-edit.',
      design: <ProcessShareDesign />,
    },
    {
      name: '05 — Fulfill & Measure',
      title: 'Staff Verification & Reporting',
      desc: 'Authorized staff verify managed vouchers against issuing activation and claim status. Review participation, reward activity, and available CSV reports by Activation or Touchpoint.',
      design: <ProcessDeliverDesign />,
    },
  ];

  const metrics = [
    { value: '6 Steps', label: 'Guided Experience Builder' },
    { value: '38', label: 'Portfolio Formats (Plan-Scoped)' },
    { value: '2 Modes', label: 'Managed & Imported Rewards' },
    { value: '0', label: 'App Installs Needed' },
    { value: 'Permanent', label: 'QR Code Links' },
    { value: 'Staff-Verified', label: 'Managed Redemption' },
  ];

  const activeStep = steps[activeStepIndex];

  return (
    <section ref={sectionRef} id="how-it-works" className="w-full bg-[#2563EB] text-white overflow-x-clip">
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
        .gf-process-marquee:hover .gf-process-track,
        .gf-process-marquee:focus-within .gf-process-track,
        .gf-process-marquee[data-paused="true"] .gf-process-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .gf-process-track {
            animation: none !important;
            width: 100%;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>

      <div className="gf-container py-14 md:py-20">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[720px] mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#93C5FD]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-white">
              How Gamiflow works
            </span>
          </div>
          <h2 className="m-0 font-bold text-white tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,50px)]">
            How Gamiflow works
          </h2>
          <p className="mt-3.5 mb-0 text-[15.5px] sm:text-[17px] leading-[1.6] text-white">
            Follow the full merchant journey from QR scan to reporting — powered by the six-step Experience Builder in one calm workspace.
          </p>
        </div>

        {/* Distinctive 5-Stage Visual Merchant Journey (unnumbered to stay distinct from the 6-step Experience Builder) */}
        <div
          aria-label="End-to-end merchant journey"
          data-testid="merchant-journey-rail"
          className="mb-8 md:mb-10 rounded-[22px] bg-[#1D4ED8]/80 border border-white/20 p-3.5 sm:p-5 lg:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-0.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#DBEAFE]">
              Campaign Journey Overview
            </span>
            <span className="text-[11.5px] font-medium text-white/90">
              How participants move from scan to reporting
            </span>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-[32px] left-[10%] right-[10%] h-[2px] bg-white/20 rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full bg-white origin-left transition-transform duration-300 ease-out motion-reduce:transition-none"
                style={{ transform: `scaleX(${journeyProgress})` }}
              />
            </div>

            <ol className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 relative z-10">
              {MERCHANT_JOURNEY_STAGES.map((stage, idx) => {
                const isSelected = stage.id === activeJourneyId;
                const isPassed = idx < activeJourneyIdx;
                return (
                  <li key={stage.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      data-testid={`journey-stage-${stage.id}`}
                      onClick={() => handleSelectJourney(stage)}
                      className={`w-full h-full text-left lg:text-center flex lg:flex-col items-center gap-3 lg:gap-2 rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:py-3 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D4ED8] ${
                        isSelected
                          ? 'bg-white text-[#1D4ED8] border-white shadow-[0_10px_24px_-8px_rgba(15,23,42,0.3)]'
                          : isPassed
                            ? 'bg-[#1E40AF]/80 text-white border-white/30 hover:bg-[#1E40AF]'
                            : 'bg-[#1E3A8A]/45 text-white border-white/20 hover:bg-[#1E40AF]/75'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'bg-white/15 text-white'
                        }`}
                      >
                        {stage.icon}
                      </span>
                      <span className="min-w-0 flex flex-col lg:items-center">
                        <span className="text-[13.5px] sm:text-[14px] font-bold leading-tight">
                          {stage.label}
                        </span>
                        <span
                          className={`text-[11.5px] leading-snug mt-0.5 ${
                            isSelected ? 'text-[#475569]' : 'text-[#DBEAFE]/90'
                          }`}
                        >
                          {stage.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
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
                  onClick={() => handleSelectStep(index)}
                  className={`w-full text-left rounded-2xl px-5 py-3.5 min-h-[52px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2563EB] ${
                    isActive
                      ? 'bg-white text-[#1D4ED8] border-white shadow-lg'
                      : 'bg-[#1D4ED8]/80 text-white border-white/20 hover:bg-[#1E40AF]'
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
            initial={prefersReducedMotion ? false : { opacity: 0.4, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] bg-white text-[#0F172A] shadow-[0_24px_56px_-18px_rgba(15,23,42,0.35)] overflow-hidden border border-white/30"
          >
            <div className="px-6 pt-6 pb-2">
              <h3 className="m-0 text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#0F172A]">
                {activeStep.title}
              </h3>
            </div>
            <div className="w-full min-h-[320px] sm:min-h-[370px] overflow-x-auto">
              {activeStep.design}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metrics Strip (WCAG 2.2.2 Pause/Play + Offscreen & Hover Pause) */}
      <div
        className="gf-process-marquee relative w-full bg-[#1D4ED8] border-t border-white/15 py-4 overflow-hidden flex items-center"
        data-paused={isMarqueePausedByUser || !isSectionInView || prefersReducedMotion ? 'true' : 'false'}
      >
        <div className="flex-1 overflow-hidden">
          <div className="gf-process-track gap-10 px-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex items-baseline gap-2.5 whitespace-nowrap">
                <span className="text-[19px] sm:text-[21px] font-extrabold text-white">{metric.value}</span>
                <span className="text-[13px] font-medium text-[#DBEAFE]">/ {metric.label}</span>
              </div>
            ))}
            {!prefersReducedMotion &&
              metrics.map((metric) => (
                <div
                  key={`dup-${metric.label}`}
                  aria-hidden="true"
                  className="flex items-baseline gap-2.5 whitespace-nowrap"
                >
                  <span className="text-[19px] sm:text-[21px] font-extrabold text-white">{metric.value}</span>
                  <span className="text-[13px] font-medium text-[#DBEAFE]">/ {metric.label}</span>
                </div>
              ))}
          </div>
        </div>

        {!prefersReducedMotion && (
          <div className="shrink-0 pl-2 pr-4 bg-gradient-to-l from-[#1D4ED8] via-[#1D4ED8] to-transparent z-10">
            <button
              type="button"
              data-testid="marquee-toggle-btn"
              aria-pressed={isMarqueePausedByUser}
              aria-label={isMarqueePausedByUser ? 'Resume scrolling highlights' : 'Pause scrolling highlights'}
              title={isMarqueePausedByUser ? 'Resume' : 'Pause'}
              onClick={() => setIsMarqueePausedByUser((prev) => !prev)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D4ED8]"
            >
              {isMarqueePausedByUser ? (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M3 1.5L12.5 7L3 12.5V1.5Z" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <rect x="2.5" y="1.5" width="3" height="11" rx="0.8" />
                  <rect x="8.5" y="1.5" width="3" height="11" rx="0.8" />
                </svg>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};


export default Process;
