'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Whychooseus = () => {
  const [scale, setScale] = useState(1);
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
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const approachItems = [
    {
      text: 'Branded Hypercasual Game Library',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
        </svg>
      )
    },
    {
      text: 'Upload & Manage Your Own Coupons',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a7 7 0 0 0 0 14h1a2 2 0 0 1 2 2 4 4 0 0 0 4-4 9 9 0 0 0-7-12z" />
        </svg>
      )
    },
    {
      text: 'QR Codes, Links & Website Embeds',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      )
    },
    {
      text: 'Switch Live Experiences Anytime',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
        </svg>
      )
    },
    {
      text: 'Forms & Real-Time Analytics',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      )
    }
  ];

  if (isMobile) {
    return (
      <div style={{ width: '100%', backgroundColor: '#ddebfb', padding: '60px 20px', boxSizing: 'border-box' }}>
        {/* Top Product Architecture Visual (replaces external template image) */}
        <motion.div
          style={{ width: '100%', borderRadius: '20px', overflow: 'hidden', marginBottom: '40px', background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #2563EB 100%)', padding: '28px 20px', boxSizing: 'border-box', color: '#FFFFFF' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#93C5FD', marginBottom: '12px' }}>
            Live Location Inheritance
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '12px', padding: '12px 14px', fontSize: '13px', fontWeight: 600 }}>
              1 Experience → runs across multiple Locations
            </div>
            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '12px', padding: '12px 14px', fontSize: '13px', fontWeight: 600 }}>
              1 live Experience per Location (swap anytime)
            </div>
            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '12px', padding: '12px 14px', fontSize: '13px', fontWeight: 600 }}>
              Touchpoints (QR, Link, Embed) inherit it automatically
            </div>
          </div>
        </motion.div>

        {/* Text Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Activations & Touchpoints</span>
          </div>

          <h2 style={{ ...styles.mainTitle, width: '100%', fontSize: '38px', lineHeight: '44px' }}>
            One experience. Multiple ways to play.
          </h2>

          <p style={{ ...styles.subTitle, width: '100%', textAlign: 'left' }}>
            Organize your distribution through Activations and Touchpoints. Publish through QR codes, shareable links, and website embeds.
          </p>
        </div>

        {/* Approach List Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Built-In Flexibility</span>
          </div>

          <div style={styles.approachList}>
            {approachItems.map((item, index) => (
              <div key={index} style={styles.approachItem}>
                <div style={styles.approachIconBox}>
                  {item.icon}
                </div>
                <span style={styles.approachItemText}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Description */}
        <p style={{ ...styles.bottomRightText, position: 'relative', left: 'auto', top: 'auto', width: '100%', height: 'auto', textAlign: 'left' }}>
          Assign multiple touchpoints to an activation and switch its live experience without changing existing QR codes or links.
        </p>

        {/* CTA Button */}
        <div
          className="animated-btn"
          style={{ ...styles.ctaWrapper, position: 'relative', left: 'auto', top: 'auto', marginTop: '30px' }}
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div style={styles.ctaIconBox}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FEFFFE" strokeWidth="2">
              <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
            </svg>
          </div>
          <div style={styles.ctaTextBox}>
            <span style={styles.ctaText}>Start Creating</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.fullWidthWrapper}>
      <div style={{ 
        ...styles.container, 
        transform: `scale(${scale})`,
        marginBottom: `${-1248 * (1 - scale)}px`
      }}>
        
        {/* Top Visual Banner (replaces external template image) */}
        <motion.div
          style={{
            ...styles.topImage,
            background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #2563EB 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 80px',
            boxSizing: 'border-box',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div style={{ width: '100%', maxWidth: '1360px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '28px', alignItems: 'stretch' }}>
            {[
              { step: '01 · EXPERIENCE', title: 'One Experience, Many Locations', body: 'Build once in the Experience Builder and assign it to any number of branches.' },
              { step: '02 · ACTIVATION', title: 'One Live Experience Per Location', body: 'Each physical or digital location holds one active Experience — swap it anytime with zero reprinting.' },
              { step: '03 · TOUCHPOINTS', title: 'Inherited QR, Links & Embeds', body: 'Every QR code, direct link, and website embed at that location automatically serves the assigned Experience.' },
            ].map((card) => (
              <div key={card.step} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '24px', padding: '44px 36px', color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', color: '#93C5FD' }}>{card.step}</span>
                <h3 style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '28px', lineHeight: '34px', fontWeight: 700, margin: 0 }}>{card.title}</h3>
                <p style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '17px', lineHeight: '26px', color: '#DBEAFE', margin: 0 }}>{card.body}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Left Column */}
        <div style={styles.leftColumn}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Activations & Touchpoints</span>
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
              {"One experience. Multiple ways to play.".split(" ").map((word, i, arr) => (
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
            <motion.p style={styles.subTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Organize your distribution through Activations and Touchpoints. Publish an experience through QR codes, shareable links, and website embeds.
            </motion.p>
          </div>
        </div>

        {/* CTA Button */}
        <div
          className="animated-btn"
          style={styles.ctaWrapper}
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div style={styles.ctaIconBox}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FEFFFE" strokeWidth="2">
              <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
            </svg>
          </div>
          <div style={styles.ctaTextBox}>
            <span style={styles.ctaText}>Start Creating</span>
          </div>
        </div>

        {/* Right Column */}
        <div style={styles.rightColumn}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Built-In Flexibility</span>
          </div>

          <motion.div 
            style={styles.approachList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {}
            }}
          >
            {approachItems.map((item, index) => (
              <motion.div 
                key={index} 
                style={styles.approachItem}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
                }}
              >
                <div style={styles.approachIconBox}>
                  {item.icon}
                </div>
                <span style={styles.approachItemText}>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Right Description */}
        <motion.p 
          style={styles.bottomRightText}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Assign multiple touchpoints to an activation and switch its live experience without changing existing QR codes or links.
        </motion.p>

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
  },
  container: {
    width: '1600px',
    height: '1248px',
    position: 'relative',
    transformOrigin: 'top center',
    flexShrink: 0, 
  },
  topImage: {
    position: 'absolute',
    width: '1600px',
    height: '709px',
    left: '0px',
    top: '0px',
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: '20px',
    position: 'absolute',
    width: '657px',
    height: '252px',
    left: '80px',
    top: '769px',
  },
  pillRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '5px',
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
    fontWeight: 500,
    fontSize: '18px',
    lineHeight: '24px',
    textTransform: 'capitalize',
    color: '#010100',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: '16px',
    width: '657px',
  },
  mainTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '60px',
    lineHeight: '66px',
    letterSpacing: '-0.02em',
    color: '#0F172A',
    margin: 0,
    width: '657px',
  },
  subTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#1D4ED8',
    margin: 0,
    width: '598px',
  },
  ctaWrapper: {
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '4px',
    gap: '2px',
    position: 'absolute',
    width: '220px',
    height: '56px',
    left: '80px',
    top: '1112px',
    border: '1px solid #2563EB',
    borderRadius: '999px',
    cursor: 'pointer',
  },
  ctaIconBox: {
    width: '46px',
    height: '46px',
    backgroundColor: '#2563EB',
    borderRadius: '999px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  ctaTextBox: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '10px 20px',
    gap: '5px',
    width: '162px',
    height: '46px',
    backgroundColor: '#2563EB',
    borderRadius: '999px',
    justifyContent: 'center',
  },
  ctaText: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#FEFFFE',
    margin: 0,
    whiteSpace: 'nowrap',
  },
  rightColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '20px',
    position: 'absolute',
    width: '320px',
    height: '245px',
    left: '1091px',
    top: '769px',
  },
  approachList: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '14px',
    width: '320px',
  },
  approachItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px',
    width: '320px',
    height: '29px',
  },
  approachIconBox: {
    width: '29px',
    height: '29px',
    backgroundColor: 'rgba(37, 99, 235, 0.08)',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  approachItemText: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 500,
    fontSize: '18px',
    lineHeight: '22px',
    color: '#1D4ED8',
  },
  bottomRightText: {
    position: 'absolute',
    width: '429px',
    height: '104px',
    left: '1091px',
    top: '1064px',
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#1D4ED8',
    margin: 0,
  }
} satisfies Record<string, React.CSSProperties>;

export default Whychooseus;
