'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const About = () => {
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

  return (
    <div id="engagement" style={isMobile ? { ...styles.fullWidthWrapper, height: 'auto', minHeight: '100vh', paddingBottom: '0' } : { ...styles.fullWidthWrapper, height: `${889 * scale}px`, minHeight: '100vh' }}>
      <div style={isMobile ? {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : { ...styles.container, transform: `scale(${scale})` }}>
        
        {/* Top Logos Row */}
        <div style={isMobile ? {
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          width: '100%',
          padding: '20px',
          boxSizing: 'border-box',
          marginTop: '20px'
        } : styles.logosRow}>
          
          {/* Shopify */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#EFF6FF">
              <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2L18.8 8 12 11.8 5.2 8 12 4.2zM5 9.8l6 3.4v6.8l-6-3.4V9.8zm8 10.2v-6.8l6-3.4v6.8l-6 3.4z"/>
            </svg>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: '#EFF6FF', letterSpacing: '-0.5px' }}>Shopify</span>
          </div>

          {/* Stripe */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '24px', color: '#EFF6FF', letterSpacing: '-1px' }}>stripe</span>
          </div>

          {/* Toast */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '22px', height: '22px', border: '2px solid #EFF6FF', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: '#EFF6FF' }}>T</span>
            </div>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: '#EFF6FF', letterSpacing: '-0.5px' }}>toast</span>
          </div>

          {/* Square */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '18px', height: '18px', border: '3px solid #EFF6FF', borderRadius: '4px' }}></div>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '20px', color: '#EFF6FF', letterSpacing: '-0.5px' }}>Square</span>
          </div>

          {/* Klaviyo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#EFF6FF"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="#2563EB"/></svg>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#EFF6FF', letterSpacing: '1px' }}>KLAVIYO</span>
          </div>

          {/* WooCommerce */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '20px', color: '#EFF6FF', letterSpacing: '-0.5px' }}>WooCommerce</span>
          </div>

          {/* Eventbrite */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: '#EFF6FF', letterSpacing: '0px' }}>eventbrite</span>
          </div>
        </div>

        {/* Dark Section */}
        <div style={isMobile ? {
          width: '100%',
          backgroundColor: '#1B1A1B',
          borderRadius: '40px 40px 0px 0px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '40px 20px',
          boxSizing: 'border-box',
          marginTop: '20px'
        } : styles.darkSection}>
          
          {/* Top Info Row */}
          <div style={isMobile ? {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '40px',
            width: '100%'
          } : styles.infoRow}>
            
            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '30px', width: '100%' }}>
              <motion.p style={isMobile ? { ...styles.infoTextLeft, width: '100%', textAlign: 'center' } : styles.infoTextLeft}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                Traditional marketing asks people to watch, click, subscribe, or buy. Gamiflow gives them something more interesting to do.
              </motion.p>
              <Image src="https://cdn.jiro.build/SMM/images/a1.png" alt="Gamiflow Experience" width={162} height={162} style={isMobile ? { ...styles.teamImage, width: '100%', height: 'auto', aspectRatio: '1/1' } : styles.teamImage} />
            </div>

            <h2 style={isMobile ? { ...styles.aboutUsHeading, width: 'auto' } : styles.aboutUsHeading}>Create. Play. Reward.</h2>

            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '30px', width: '100%' }}>
              <Image src="https://cdn.jiro.build/SMM/images/a2.png" alt="Customer Loyalty" width={162} height={162} style={isMobile ? { ...styles.teamImage, width: '100%', height: 'auto', aspectRatio: '1/1' } : styles.teamImage} />
              <motion.p style={isMobile ? { ...styles.infoTextRight, width: '100%', textAlign: 'center' } : styles.infoTextRight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                Create branded, hypercasual mini-games, connect your rewards, and share them wherever your audience interacts with your brand.
              </motion.p>
            </div>

          </div>

          {/* Main Statement */}
          <div style={isMobile ? {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '30px',
            width: '100%',
            marginTop: '40px'
          } : styles.statementWrapper}>
            <motion.h1 
              style={isMobile ? {
                ...styles.mainStatement,
                width: '100%',
                fontSize: '34px',
                lineHeight: '40px'
              } : styles.mainStatement}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {"Make engagement something people want to participate in — from retail QR codes to checkout embeds.".split(" ").map((word, i, arr) => (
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
            </motion.h1>

            {/* Start Creating Button */}
            <div
              className="animated-btn"
              style={styles.ctaButtonWrapper}
              onClick={() => document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div style={styles.ctaIconCircle}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5L13 12L6 19" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                  <path d="M13 5L20 12L13 19" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                </svg>
              </div>
              <div style={styles.ctaTextPill}>
                <span style={styles.ctaText}>Explore Experiences</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

const styles = {
  fullWidthWrapper: {
    width: '100%',
    backgroundColor: '#2563EB',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '1600px',
    height: '889px',
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0, 
  },
  logosRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '46px',
    position: 'absolute',
    width: '1056px',
    height: '33px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '50px',
  },
  darkSection: {
    position: 'absolute',
    width: '1600px',
    height: '756px',
    left: '0px',
    top: '133px',
    backgroundColor: '#1B1A1B',
    borderRadius: '60px 60px 0px 0px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  infoRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0px',
    gap: '76px',
    width: '1405px',
    height: '162px',
    marginTop: '80px',
  },
  infoTextLeft: {
    width: '360px',
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '140%',
    color: '#E1E1E0',
    margin: 0,
    textAlign: 'left',
    marginTop: '-4px'
  },
  infoTextRight: {
    width: '360px',
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '140%',
    color: '#E1E1E0',
    margin: 0,
    textAlign: 'right',
    marginTop: '-4px'
  },
  teamImage: {
    width: '162px',
    height: '162px',
    borderRadius: '8px',
    objectFit: 'cover'
  },
  aboutUsHeading: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '36px',
    lineHeight: '40px',
    color: '#FEFEFF',
    textAlign: 'center',
    margin: 0,
    width: '185px'
  },
  statementWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '50px',
    width: '1405px',
    marginTop: '60px',
  },
  mainStatement: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '78px',
    lineHeight: '84px',
    textAlign: 'center',
    letterSpacing: '-0.02em',
    color: '#FEFEFF',
    margin: 0,
    width: '1405px'
  },
  ctaButtonWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '4px',
    gap: '2px',
    border: '1.5px solid #FEFEFF',
    borderRadius: '999px',
    cursor: 'pointer',
    backgroundColor: 'transparent',
  },
  ctaIconCircle: {
    width: '46px',
    height: '46px',
    backgroundColor: '#FEFEFF',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaTextPill: {
    height: '46px',
    padding: '0 24px',
    backgroundColor: '#FEFEFF',
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaText: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '16px',
    color: '#1D4ED8',
  },
} satisfies Record<string, React.CSSProperties>;

export default About;
