'use client';

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

const AnimatedMetric = ({ metric }: { metric: string; index: number; studyIndex: number }) => {
  // Keep operational labels such as "1 Live Per Location" static (no 0 -> 1 count-up flash).
  return <span style={{ whiteSpace: 'nowrap' }}>{metric}</span>;
};

const CaseStudy = () => {
  const [scale, setScale] = useState(1);
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const baseWidth = 1600;
        let newScale = screenWidth / baseWidth;
        if (newScale > 1.1) newScale = 1.1;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const customerJourneyData = [
    {
      name: '1. Games',
      logo: '40 Formats · 6 Collections',
      description:
        'Start from Core Classics & Arcade, Pastel Skill, Pastel Luck, Interactive Discovery, Advent Calendar, or Social & Contest Hub — no game coding required.',
      metrics: ['40 Formats', '6 Collections', 'Reusable Presets'],
      tag: 'Step 01 • Games'
    },
    {
      name: '2. Experience Builder',
      logo: 'Customize & Reuse',
      description:
        'Configure gameplay, Brand Kit themes, optional before/after forms with consent fields, and immutable published versions in the Experience Builder.',
      metrics: ['Saved Game Configs', 'Reusable Themes', 'Versioned Forms'],
      tag: 'Step 02 • Experience Builder',
      screenshotSrc: '/walkthrough/experience-builder.png',
      screenshotAlt: 'Gamiflow Experience Builder showing Tap Reaction selected with visual treatments and live preview',
      screenshotCaption: 'Experience Builder with game format selection, visual treatment options, and live draft preview.'
    },
    {
      name: '3. Activations',
      logo: 'Locations & Touchpoints',
      description:
        'One Experience can run at multiple locations, and each location has one live Experience. QR codes, direct links, and website embeds inherit that assignment automatically.',
      metrics: ['1 Live Per Location', 'Inherited Touchpoints', 'Permanent QR'],
      tag: 'Step 03 • Activations',
      screenshotSrc: '/walkthrough/activations-touchpoints.png',
      screenshotAlt: 'Two locations (Downtown Store and North Mall Store) assigned to one Experience with active QR placements',
      screenshotCaption: 'One Experience assigned across two locations (Downtown Store and North Mall Store) with permanent QR placements.'
    },
    {
      name: '4. Rewards',
      logo: 'Per-Location Stock',
      description:
        'Import coupon CSV batches per location, set issuance limits, pause supply by branch, and publish updates without breaking printed QR materials.',
      metrics: ['Branch CSV Batches', 'Issuance Limits', 'Pause By Branch'],
      tag: 'Step 04 • Per-Location Rewards',
      screenshotSrc: '/walkthrough/per-location-rewards.png',
      screenshotAlt: 'Rewards overview showing separate imported POS and managed voucher stock per location',
      screenshotCaption: 'Rewards overview separating imported POS stock and managed vouchers per branch.'
    },
    {
      name: '5. Redemption',
      logo: 'Staff Verification & Reports',
      description:
        'Verify claim codes in-store with SHA-256 lookup and single-use locking (wrong branch rejected), then filter funnel and reward reports by Activation or Touchpoint.',
      metrics: ['Single-Use Locking', 'Wrong Branch Check', 'CSV Export'],
      tag: 'Step 05 • Staff Redemption'
    }
  ];

  const activeData = customerJourneyData[activeStudyIndex];

  const renderLogos = () => (
    <>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>RETAIL STORES</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>RESTAURANTS & CAFES</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>ECOMMERCE</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>CONTENT CREATORS</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>LIVE STREAMERS</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>NEWSLETTERS</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>AGENCIES</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>EVENTS & EXPOS</span>
      <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#1D4ED8' }}>SAAS & DIGITAL</span>
    </>
  );

  if (isMobile) {
    return (
      <div style={{ width: '100%', backgroundColor: '#ddebfb', padding: '60px 20px', boxSizing: 'border-box' }}>
        <style>{`
          @keyframes scrollMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '36px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>From Passive to Playable</span>
          </div>
          <h2 style={{ ...styles.mainTitle, width: '100%', fontSize: '34px', lineHeight: '40px' }}>
            One experience, multiple touchpoints.
          </h2>
          <p style={{ ...styles.subTitle, width: '100%', textAlign: 'center' }}>
            Turn QR codes at retail counters, embedded checkout games, and creator links into rewarding experiences.
          </p>
        </div>

        {/* Clean wrapping tab grid on mobile */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '20px' }}>
          {customerJourneyData.map((pill, index) => {
            const isActive = index === activeStudyIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setActiveStudyIndex(index)}
                style={{
                  border: 'none',
                  borderRadius: '999px',
                  backgroundColor: isActive ? '#2563EB' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#1E293B',
                  fontSize: '13px',
                  fontWeight: 600,
                  padding: '8px 14px',
                  cursor: 'pointer'
                }}
              >
                {pill.name}
              </button>
            );
          })}
        </div>

        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '16px' }}>
          {activeData.screenshotSrc ? (
            <figure style={{ margin: 0, width: '100%' }}>
              <div style={{ width: '100%', borderRadius: '14px', overflow: 'hidden', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                <img
                  src={activeData.screenshotSrc}
                  alt={activeData.screenshotAlt}
                  style={{ display: 'block', width: '100%', height: 'auto' }}
                />
              </div>
              <figcaption style={{ fontSize: '12px', color: '#64748B', marginTop: '8px', lineHeight: '1.4' }}>
                {activeData.screenshotCaption}
              </figcaption>
            </figure>
          ) : (
            <div style={{ width: '100%', padding: '24px', borderRadius: '16px', background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #2563EB 100%)', color: '#FFFFFF', boxSizing: 'border-box' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#93C5FD', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{activeData.tag}</div>
              <div style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '20px', fontWeight: 700, marginTop: '8px' }}>{activeData.logo}</div>
            </div>
          )}
          <div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase' }}>{activeData.tag}</span>
            <h3 style={{ ...styles.cardLogoText, fontSize: '26px', margin: '6px 0 10px 0', textAlign: 'left' }}>{activeData.logo}</h3>
            <p style={{ ...styles.cardDescription, fontSize: '15px', lineHeight: '24px', marginBottom: '16px' }}>
              {activeData.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {activeData.metrics.map((metric, idx) => (
                <div key={idx} style={{ ...styles.metricPill, fontSize: '13px', padding: '6px 12px' }}>
                  <AnimatedMetric metric={metric} index={idx} studyIndex={activeStudyIndex} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ ...styles.logoBarWrapper, width: '100%' }}>
          <div style={styles.logoBarScroller}>
            <div style={styles.marqueeTrack}>{renderLogos()}</div>
            <div style={styles.marqueeTrack}>{renderLogos()}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.fullWidthWrapper}>
      <style>{`
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div
        style={{
          ...styles.container,
          transform: `scale(${scale})`,
          marginBottom: `${-1340 * (1 - scale)}px`
        }}
      >
        {/* Header Section */}
        <div style={styles.headerFrame}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>From Passive to Playable</span>
          </div>

          <div style={styles.titleGroup}>
            <motion.h2
              style={styles.mainTitle}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {'One experience, multiple touchpoints.'.split(' ').map((word, i, arr) => (
                <React.Fragment key={i}>
                  <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                    <motion.span
                      variants={{
                        hidden: { y: '100%', opacity: 0 },
                        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < arr.length - 1 && ' '}
                </React.Fragment>
              ))}
            </motion.h2>
            <motion.p
              style={styles.subTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Turn QR codes at retail counters, embedded checkout games, and creator links into rewarding experiences.
            </motion.p>
          </div>
        </div>

        {/* Centered Vertical Stack (Tabs + Balanced 2-Col Card + Logo Marquee + Video) */}
        <div style={styles.contentWrapper}>
          {/* 5 Non-Overflowing Tabs Bar */}
          <div style={styles.navBar}>
            {customerJourneyData.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveStudyIndex(index)}
                  style={{
                    ...styles.navPill,
                    backgroundColor: isActive ? '#2563EB' : '#F1F5F9',
                    color: isActive ? '#FFFFFF' : '#1E293B',
                    boxShadow: isActive ? '0 4px 12px rgba(37, 99, 235, 0.25)' : 'none'
                  }}
                >
                  {pill.name}
                </button>
              );
            })}
          </div>

          {/* Balanced Two-Column Card (no crooked absolute elements) */}
          <motion.div
            key={activeStudyIndex}
            style={styles.topCard}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeData.screenshotSrc ? (
              <figure style={{ ...styles.cardLeftVisual, margin: 0, backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '12px', boxSizing: 'border-box' }}>
                <img
                  src={activeData.screenshotSrc}
                  alt={activeData.screenshotAlt}
                  style={{ display: 'block', width: '100%', height: 'calc(100% - 26px)', objectFit: 'contain', borderRadius: '10px' }}
                />
                <figcaption style={{ fontSize: '11px', color: '#475569', textAlign: 'center', marginTop: '6px', lineHeight: '1.3' }}>
                  {activeData.screenshotCaption}
                </figcaption>
              </figure>
            ) : (
              <div style={{ ...styles.cardLeftVisual, background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #2563EB 100%)', padding: '32px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#FFFFFF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#93C5FD', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{activeData.tag}</span>
                  <span style={{ fontSize: '11px', fontWeight: 600, background: 'rgba(255,255,255,0.14)', padding: '4px 12px', borderRadius: '999px' }}>App Workflow</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Games & Library', 'Experience Builder', 'Activations (1 Live / Location)', 'Inherited Touchpoints (QR · Link · Embed)', 'Per-Location Rewards & Staff Redemption'].map((row, idx) => {
                    const isCurrent = idx === activeStudyIndex;
                    return (
                      <div key={row} style={{ padding: '11px 16px', borderRadius: '12px', background: isCurrent ? '#FFFFFF' : 'rgba(255,255,255,0.1)', color: isCurrent ? '#0F172A' : '#E2E8F0', fontWeight: isCurrent ? 700 : 500, fontSize: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{row}</span>
                        {isCurrent && <span style={{ fontSize: '11px', color: '#1D4ED8', fontWeight: 800 }}>ACTIVE</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={styles.cardRightDetails}>
              <span style={styles.cardStepBadge}>{activeData.tag}</span>
              <h3 style={styles.cardLogoText}>{activeData.logo}</h3>
              <p style={styles.cardDescription}>{activeData.description}</p>
              <div style={styles.metricsRow}>
                {activeData.metrics.map((metric, idx) => (
                  <div key={idx} style={styles.metricPill}>
                    <AnimatedMetric metric={metric} index={idx} studyIndex={activeStudyIndex} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Logo Marquee Bar */}
          <div style={styles.logoBarWrapper}>
            <div style={styles.logoBarScroller}>
              <div style={styles.marqueeTrack}>{renderLogos()}</div>
              <div style={styles.marqueeTrack}>{renderLogos()}</div>
            </div>
          </div>

          {/* Bottom Architecture Overview Card (replaces external template video) */}
          <motion.div
            style={{ ...styles.bottomCard, background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #2563EB 100%)', color: '#FFFFFF', padding: '48px 56px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#93C5FD' }}>
                How Assignments Flow
              </span>
              <h3 style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '36px', lineHeight: '42px', fontWeight: 700, margin: '10px 0 0 0' }}>
                One Experience → Many Locations → Inherited Touchpoints
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '18px' }}>
              {[
                { label: 'EXPERIENCE', title: 'Build Once', desc: 'Reusable game config, theme, forms & rules.' },
                { label: 'LOCATION', title: '1 Live Per Branch', desc: 'Assign or swap the active Experience per location.' },
                { label: 'TOUCHPOINTS', title: 'Inherit Assignment', desc: 'QR codes, direct links & embeds update automatically.' },
                { label: 'REDEMPTION', title: 'Per-Location Stock', desc: 'SHA-256 lookup, single-use lock & branch check.' },
              ].map((col) => (
                <div key={col.label} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '18px', padding: '22px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#93C5FD' }}>{col.label}</div>
                  <div style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '20px', fontWeight: 700, marginTop: '8px' }}>{col.title}</div>
                  <p style={{ fontSize: '14px', lineHeight: '21px', color: '#DBEAFE', margin: '8px 0 0 0' }}>{col.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  fullWidthWrapper: {
    width: '100%',
    backgroundColor: '#ddebfb',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    overflow: 'hidden',
    padding: '80px 0',
  },
  container: {
    width: '1600px',
    height: '1340px',
    position: 'relative',
    transformOrigin: 'top center',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  headerFrame: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    width: '900px',
    marginBottom: '40px',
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
    backgroundColor: '#2563EB',
    borderRadius: '2px',
  },
  pillText: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: '15px',
    lineHeight: '24px',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: '#1D4ED8',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '14px',
    width: '900px',
  },
  mainTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '64px',
    lineHeight: '70px',
    textAlign: 'center',
    letterSpacing: '-0.02em',
    color: '#0F172A',
    margin: 0,
    width: '860px',
  },
  subTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textAlign: 'center',
    color: '#334155',
    margin: 0,
    width: '660px',
  },
  contentWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '18px',
    width: '1120px',
  },
  navBar: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    width: '1120px',
    height: '72px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    padding: '0 14px',
    boxSizing: 'border-box',
    border: '1px solid rgba(37, 99, 235, 0.12)',
    boxShadow: '0 4px 16px rgba(37, 99, 235, 0.04)',
    overflow: 'visible',
  },
  navPill: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '10px 14px',
    border: 'none',
    borderRadius: '999px',
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: '15px',
    lineHeight: '22px',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
  },
  topCard: {
    width: '1120px',
    height: '410px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    padding: '28px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '40px',
    border: '1px solid rgba(37, 99, 235, 0.12)',
    boxShadow: '0 12px 32px rgba(37, 99, 235, 0.06)',
  },
  cardLeftVisual: {
    flex: 1.05,
    height: '100%',
    borderRadius: '18px',
    overflow: 'hidden',
  },
  cardRightDetails: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: '16px',
  },
  cardStepBadge: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontSize: '12px',
    fontWeight: 700,
    color: '#1D4ED8',
    backgroundColor: '#EFF6FF',
    padding: '5px 12px',
    borderRadius: '999px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  cardLogoText: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '36px',
    lineHeight: '42px',
    color: '#0F172A',
    margin: 0,
    textAlign: 'left',
  },
  cardDescription: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '17px',
    lineHeight: '27px',
    color: '#334155',
    margin: 0,
    width: '100%',
  },
  metricsRow: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    marginTop: '4px',
  },
  metricPill: {
    display: 'inline-flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '7px 16px',
    backgroundColor: '#EFF6FF',
    borderRadius: '999px',
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: '14px',
    lineHeight: '20px',
    color: '#1D4ED8',
    whiteSpace: 'nowrap',
  },
  logoBarWrapper: {
    width: '1120px',
    height: '72px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    flexShrink: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    border: '1px solid rgba(37, 99, 235, 0.12)',
  },
  logoBarScroller: {
    display: 'flex',
    width: 'max-content',
    animation: 'scrollMarquee 22s linear infinite',
  },
  marqueeTrack: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '60px',
    paddingRight: '60px',
    width: 'max-content',
    flexShrink: 0,
  },
  bottomCard: {
    width: '1120px',
    height: '460px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    position: 'relative',
    flexShrink: 0,
    overflow: 'hidden',
    border: '1px solid rgba(37, 99, 235, 0.12)',
  }
} satisfies Record<string, React.CSSProperties>;

export default CaseStudy;
