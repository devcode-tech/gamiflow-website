'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ArrowUpIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>;
const CheckIcon = () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>;

// Card 1: Spin the Wheel Design
const Card1Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #FFF0F5 0%, #F2E9FE 50%, #FFE5E0 100%)', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(255,192,203,0.3) 0%, rgba(255,192,203,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />
    <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '70%', height: '70%', background: 'radial-gradient(circle, rgba(230,230,250,0.6) 0%, rgba(230,230,250,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

    {/* Content Container */}
    <div style={{ position: 'absolute', inset: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
       {/* Top Row */}
       <div style={{ display: 'flex', gap: '15px', height: '55%' }}>
          {/* Spin Wheel Preview */}
          <div style={{ flex: 1.2, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative', width: '110px', height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'conic-gradient(#3B82F6 0% 25%, #60A5FA 25% 50%, #2563EB 50% 75%, #818CF8 75% 100%)',
                border: '4px solid #FFFFFF',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }} />
              <div style={{
                position: 'absolute',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '9px',
                fontWeight: 800,
                color: '#1D4ED8'
              }}>
                SPIN
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8' }}>GAME LIBRARY</span>
              <h4 style={{ fontSize: '18px', fontWeight: 800, margin: 0, color: '#0E172B' }}>Spin the Wheel</h4>
              <p style={{ fontSize: '11px', color: '#64748A', margin: 0 }}>Start with a game, not a blank canvas</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', color: '#1D4ED8', fontSize: '11px', fontWeight: 700 }}>
                <ArrowUpIcon /> Example Configuration
              </div>
            </div>
          </div>

          {/* Probability & Rewards Config */}
          <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#1E283B', margin: '0 0 10px 0' }}>Reward Segments</p>
            {[
              { label: '10% OFF Code', odds: '40%', color: '#3B82F6' },
              { label: 'Free Add-On', odds: '30%', color: '#818CF8' },
              { label: '15% OFF VIP', odds: '20%', color: '#60A5FA' },
              { label: 'Mystery Gift', odds: '10%', color: '#1D4ED8' }
            ].map((seg, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: seg.color }} />
                  <span style={{ fontSize: '10px', color: '#334154', fontWeight: 600 }}>{seg.label}</span>
                </div>
                <span style={{ fontSize: '10px', fontWeight: 700, color: '#64748A' }}>{seg.odds}</span>
              </div>
            ))}
          </div>
       </div>

       {/* Bottom Row */}
       <div style={{ display: 'flex', gap: '15px', height: '45%' }}>
          {/* Real-time Participation */}
          <div style={{ flex: 1.2, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, color: '#1E283B', margin: 0 }}>Instant Web Access</p>
              <span style={{ fontSize: '9px', backgroundColor: '#EFF6FF', color: '#1D4ED8', padding: '2px 8px', borderRadius: '999px', fontWeight: 700 }}>Zero Download</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '8px', backgroundColor: '#F9FBF9', borderRadius: '8px', border: '1px solid #E5E7EA' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '13px', fontWeight: 800, color: '#1D4ED8' }}>QR Code or Link</span>
                <span style={{ fontSize: '10px', color: '#64748A' }}>Scannable from tables, posters & packaging</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#1E283B', margin: '0 0 10px 0' }}>Capabilities</p>
            {['Custom Brand Colors', 'Guaranteed Reward Odds', 'Unique Coupon Engine', 'Mobile Browser Ready'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#2563EB', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                  <CheckIcon />
                </div>
                <span style={{ fontSize: '10px', color: '#334154', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
       </div>
    </div>
  </div>
);

// Card 2: Scratch & Win Design
const Card2Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #F9F8FF 0%, #E8EDFB 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ position: 'absolute', top: '10%', left: '10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, rgba(167,139,250,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

    {/* Content Container */}
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', position: 'relative', zIndex: 10, transform: 'scale(0.95)' }}>
      {/* Scratch Card Mockup */}
      <div style={{ width: '180px', backgroundColor: 'white', borderRadius: '16px', padding: '14px', boxShadow: '0 15px 35px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', height: '310px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '11px', fontWeight: 700, margin: 0, color: '#1E283B' }}>Scratch & Win</p>
            <p style={{ fontSize: '8px', color: '#64748A', margin: 0 }}>Scratch the box to reveal</p>
          </div>
        </div>

        {/* Scratch Foil Box */}
        <div style={{
          flex: 1,
          backgroundColor: '#2563EB',
          borderRadius: '10px',
          marginBottom: '10px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Confetti decoration */}
          <div style={{ position: 'absolute', top: 6, left: 6, width: '4px', height: '4px', backgroundColor: '#FABF24', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: 8, right: 10, width: '6px', height: '6px', backgroundColor: '#F572B7', borderRadius: '50%' }} />
          
          <span style={{ fontSize: '10px', color: '#93C5FD', fontWeight: 700, letterSpacing: '1px' }}>REWARD UNLOCKED</span>
          <h3 style={{ fontSize: '26px', fontWeight: 900, color: '#FFFFFF', margin: '4px 0' }}>15% OFF</h3>
          <span style={{ fontSize: '9px', color: '#ddebfb', backgroundColor: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: '4px' }}>CODE: SCRATCH15</span>
        </div>

        {/* Claim Reward Button */}
        <button style={{ backgroundColor: '#2563EB', color: 'white', border: 'none', borderRadius: '8px', padding: '8px', fontSize: '10px', fontWeight: 700, width: '100%', cursor: 'pointer' }}>
          Claim Coupon →
        </button>
      </div>

      {/* Example Summary Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '140px' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '9px', color: '#64748A', margin: '0 0 2px 0', fontWeight: 600 }}>Stock Scope</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0, color: '#0E172B' }}>Per Branch</h4>
          </div>
        </div>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '9px', color: '#64748A', margin: '0 0 2px 0', fontWeight: 600 }}>Coupon Import</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0, color: '#0E172B' }}>Bulk CSV</h4>
          </div>
        </div>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <p style={{ fontSize: '9px', color: '#64748A', margin: '0 0 2px 0', fontWeight: 600 }}>Redemption</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0, color: '#0E172B' }}>Single-Use</h4>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Card 3: Slot Machine & Pick a Gift Design
const Card3Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #FFF0F5 0%, #FFE5E0 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ position: 'absolute', top: '20%', left: '20%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(255,182,193,0.3) 0%, rgba(255,182,193,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

    {/* Center Phone Mockup displaying Slot Machine */}
    <div style={{ width: '200px', height: '340px', backgroundColor: 'white', borderRadius: '24px', padding: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', zIndex: 10, position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '10px', fontWeight: 800, color: '#1D4ED8' }}>🎰 Arcade & Rewards</span>
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#2563EB' }} />
      </div>

      {/* 3 Reels Display */}
      <div style={{ flex: 1, backgroundColor: '#2563EB', borderRadius: '16px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['🎁', '🎁', '🎁'].map((item, i) => (
            <div key={i} style={{ width: '42px', height: '54px', backgroundColor: '#FFFFFF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)' }}>
              {item}
            </div>
          ))}
        </div>
        <span style={{ fontSize: '12px', fontWeight: 800, color: '#FABF24' }}>JACKPOT MATCH!</span>
        <span style={{ fontSize: '9px', color: '#FFFFFF', opacity: 0.9 }}>Exclusive $25 Gift Card</span>
      </div>

      <div style={{ marginTop: '10px' }}>
        <button style={{ width: '100%', padding: '8px', backgroundColor: '#2563EB', color: 'white', border: 'none', borderRadius: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}>
          Pull Lever 🕹️
        </button>
      </div>
    </div>

    {/* Floating Left Pill */}
    <div style={{ position: 'absolute', left: '25px', top: '60px', backgroundColor: 'white', padding: '8px 14px', borderRadius: '14px', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', zIndex: 12 }}>
      <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8' }}>Pick a Gift 🎁</span>
    </div>

    {/* Floating Right Pill */}
    <div style={{ position: 'absolute', right: '25px', bottom: '60px', backgroundColor: 'white', padding: '10px 14px', borderRadius: '14px', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', zIndex: 12 }}>
      <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8' }}>Mystery Box 📦</span>
    </div>
  </div>
);

// Card 4: Quiz & Trivia Design
const Card4Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #F0FDF5 0%, #F9FBFC 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ position: 'absolute', top: '10%', left: '10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(134,239,172,0.15) 0%, rgba(134,239,172,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

    {/* Center Quiz Card Mockup */}
    <div style={{ width: '220px', backgroundColor: 'white', borderRadius: '20px', padding: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '10px', fontWeight: 700, color: '#1D4ED8' }}>Question 3 of 3</span>
        <span style={{ fontSize: '10px', fontWeight: 700, color: '#64748A' }}>100 Pts</span>
      </div>
      <h5 style={{ fontSize: '13px', fontWeight: 800, margin: 0, color: '#1E283B' }}>
        Which product fits your workflow best?
      </h5>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {['A. Retail & In-Store QR', 'B. Post-Purchase Thank You', 'C. Newsletter Activation'].map((opt, i) => (
          <div key={i} style={{ padding: '8px 10px', borderRadius: '8px', backgroundColor: i === 0 ? '#EFF6FF' : '#F8FAFC', border: i === 0 ? '1.5px solid #2563EB' : '1px solid #E2E8F0', fontSize: '10px', fontWeight: 600, color: i === 0 ? '#2563EB' : '#475569', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{opt}</span>
            {i === 0 && <span style={{ color: '#1D4ED8', fontWeight: 800 }}>✓</span>}
          </div>
        ))}
      </div>
      <div style={{ backgroundColor: '#2563EB', color: 'white', textAlign: 'center', padding: '8px', borderRadius: '8px', fontSize: '10px', fontWeight: 700, marginTop: '4px' }}>
        Submit & Reveal Reward →
      </div>
    </div>
  </div>
);

const Services = () => {
  const [scale, setScale] = useState(1);
  const targetRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        let scaleX = screenWidth / 1600;
        let scaleY = screenHeight / 946; 
        let newScale = Math.min(scaleX, scaleY);
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const y1 = 0;
  const y2 = useTransform(scrollYProgress, [0, 0.33], [1200, 20]);
  const y3 = useTransform(scrollYProgress, [0.33, 0.66], [1200, 40]);
  const y4 = useTransform(scrollYProgress, [0.66, 0.99], [1200, 60]);

  const cardYs = [y1, y2, y3, y4];

  const cards = [
    {
      bgColor: '#EFF6FF',
      borderColor: '#BFDBFE',
      badgeBg: '#DBEAFE',
      badgeColor: '#1D4ED8',
      titleColor: '#0F172A',
      descColor: '#334155',
      title: 'Start with a game, not a blank canvas.',
      desc: 'Explore a collection of hypercasual game formats designed for quick, accessible interactions. Customize the experience to match your brand.',
      badges: ['Hypercasual Formats', 'Brand & Themes', 'Mobile-First', 'Quick Play'],
      icon: (
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.75">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2v20M2 12h20" />
          <circle cx="12" cy="12" r="4" fill="#2563EB" />
        </svg>
      ),
      rightSide: <Card1Design />
    },
    {
      bgColor: '#F5F3FF',
      borderColor: '#DDD6FE',
      badgeBg: '#EDE9FE',
      badgeColor: '#5B21B6',
      titleColor: '#0F172A',
      descColor: '#334155',
      title: 'Make participation rewarding.',
      desc: 'Upload your own coupon codes or configure rewards through Gamiflow. Give participants an incentive to play without losing control.',
      badges: ['Upload Your Coupons', 'Inventory Control', 'Automated Delivery', 'Custom Odds'],
      icon: (
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" strokeWidth="1.75">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 17l10-10M7 7l10 10" />
        </svg>
      ),
      rightSide: <Card2Design />
    },
    {
      bgColor: '#ECFEFF',
      borderColor: '#A5F3FC',
      badgeBg: '#CFFAFE',
      badgeColor: '#0E7490',
      titleColor: '#0F172A',
      descColor: '#334155',
      title: 'Publish across Activations & Touchpoints.',
      desc: 'Run one Experience across multiple locations. Each location has one live Experience, and its QR codes, links, and website embeds inherit that assignment.',
      badges: ['Activations', 'Inherited Touchpoints', 'Permanent QR', 'Website Embeds'],
      icon: (
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="1.75">
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
        </svg>
      ),
      rightSide: <Card3Design />
    },
    {
      bgColor: '#EEF2FF',
      borderColor: '#C7D2FE',
      badgeBg: '#E0E7FF',
      badgeColor: '#3730A3',
      titleColor: '#0F172A',
      descColor: '#334155',
      title: 'Collect insights & measure play.',
      desc: 'Collect participant information through configurable forms and understand which experiences attract attention and how activations perform.',
      badges: ['Participant Forms', 'Quiz & Trivia', 'Live Analytics', 'CSV Export'],
      icon: (
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#4338CA" strokeWidth="1.75">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      rightSide: <Card4Design />
    }
  ];

  if (isMobile) {
    return (
      <div id="experiences" style={{ width: '100%', backgroundColor: '#FFFFFF', padding: '60px 20px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '60px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Create. Play. Reward.</span>
          </div>
          <motion.h2 
            style={{ ...styles.mainTitle, width: '100%', fontSize: '36px', lineHeight: '42px' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"Create experiences that fit your audience.".split(" ").map((word, i, arr) => (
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
          <motion.p style={{ ...styles.subTitle, width: '100%', textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Choose from engaging game formats, customize the experience with your branding, connect rewards, and publish anywhere.
          </motion.p>
        </div>

        {/* Cards Section Stacked */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {cards.map((card, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              style={{ 
                backgroundColor: card.bgColor,
                border: `1px solid ${card.borderColor}`,
                borderRadius: '32px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                color: card.titleColor,
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '56px', height: '56px', backgroundColor: '#FFFFFF', borderRadius: '16px' }}>
                {card.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '28px', margin: 0, lineHeight: '34px', color: card.titleColor }}>
                  {card.title}
                </h3>
                <p style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: '15px', lineHeight: '150%', margin: 0, color: card.descColor }}>
                  {card.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {card.badges.map(badge => (
                    <div key={badge} style={{ ...styles.badge, backgroundColor: card.badgeBg, color: card.badgeColor }}>
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ width: '100%', height: '300px', borderRadius: '16px', overflow: 'hidden' }}>
                {card.rightSide}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="experiences" ref={targetRef} style={styles.scrollTrack}>
      <div style={styles.stickyWindow}>
        <div style={{ ...styles.container, transform: `scale(${scale})` }}>
          
          {/* Header Section */}
          <div style={styles.headerFrame}>
            <div style={styles.pillRow}>
              <div style={styles.pillSquare}></div>
              <span style={styles.pillText}>Create. Play. Reward.</span>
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
                {"Create experiences that fit your audience.".split(" ").map((word, i, arr) => (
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
                Choose from engaging game formats, customize the experience with your branding, connect rewards, and publish anywhere.
              </motion.p>
            </div>
          </div>

          {/* Cards Section */}
          <div style={styles.cardsContainer}>
            {cards.map((card, idx) => (
              <motion.div 
                key={idx} 
                style={{ 
                  ...styles.card, 
                  backgroundColor: card.bgColor,
                  border: `1.5px solid ${card.borderColor}`,
                  y: cardYs[idx],
                  zIndex: idx + 1
                }}
              >
                {/* Left Column: Icon at top, Text + Pills at bottom with zero overlap */}
                <div style={styles.cardLeftCol}>
                  <div style={styles.cardIcon}>
                    {card.icon}
                  </div>
                  <div style={styles.cardContent}>
                    <div style={styles.cardTextGroup}>
                      <motion.h3 
                        style={{ ...styles.cardTitle, color: card.titleColor }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.5 }}
                        variants={{
                          visible: { transition: { staggerChildren: 0.05 } },
                          hidden: {}
                        }}
                      >
                        {card.title.split(" ").map((word, i, arr) => (
                          <React.Fragment key={i}>
                            <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                              <motion.span
                                variants={{
                                  hidden: { y: '100%', opacity: 0 },
                                  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                                }}
                              >
                                {word}
                              </motion.span>
                            </span>
                            {i < arr.length - 1 && ' '}
                          </React.Fragment>
                        ))}
                      </motion.h3>
                      <motion.p 
                        style={{ ...styles.cardDesc, color: card.descColor }}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        {card.desc}
                      </motion.p>
                    </div>
                    <motion.div 
                      style={styles.badgesRow}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      {card.badges.map(badge => (
                        <div key={badge} style={{ ...styles.badge, backgroundColor: card.badgeBg, color: card.badgeColor }}>
                          {badge}
                        </div>
                      ))}
                    </motion.div>
                  </div>
                </div>
                <div style={styles.cardImage}>
                  {card.rightSide}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

const styles = {
  scrollTrack: {
    width: '100%',
    height: '400vh',
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  stickyWindow: {
    position: 'sticky',
    top: 0,
    width: '100%',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  container: {
    width: '1600px',
    height: '946px',
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0, 
  },
  headerFrame: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    position: 'absolute',
    width: '900px',
    height: '240px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '65px',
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
    fontSize: '66px',
    lineHeight: '72px',
    textAlign: 'center',
    letterSpacing: '-0.02em',
    color: '#0F172A',
    margin: 0,
    width: '880px',
  },
  subTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textAlign: 'center',
    color: '#475569',
    margin: 0,
    width: '680px',
  },
  cardsContainer: {
    position: 'absolute',
    width: '1240px',
    height: '500px',
    left: '180px',
    top: '340px',
  },
  card: {
    width: '1240px',
    height: '500px',
    borderRadius: '24px',
    position: 'absolute',
    left: 0,
    top: 0,
    flexShrink: 0,
    boxShadow: '0px 14px 36px rgba(15, 23, 42, 0.06)',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    padding: '32px 36px',
    gap: '40px',
    boxSizing: 'border-box',
  },
  cardLeftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '580px',
    padding: '8px 0',
    boxSizing: 'border-box',
  },
  cardIcon: {
    width: '72px',
    height: '72px',
    borderRadius: '18px',
    backgroundColor: '#FFFFFF',
    boxShadow: '0 6px 18px rgba(37, 99, 235, 0.08)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '20px',
    width: '100%',
  },
  cardTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '10px',
    width: '100%',
  },
  cardTitle: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 700,
    fontSize: '36px',
    lineHeight: '42px',
    color: '#0F172A',
    margin: 0,
  },
  cardDesc: {
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '25px',
    color: '#334155',
    margin: 0,
    maxWidth: '520px',
  },
  badgesRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    flexWrap: 'wrap',
  },
  badge: {
    display: 'inline-flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '6px 14px',
    borderRadius: '999px',
    fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
    fontWeight: 600,
    fontSize: '13px',
    lineHeight: '18px',
    whiteSpace: 'nowrap',
  },
  cardImage: {
    flex: 1,
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
  }
} satisfies Record<string, React.CSSProperties>;

export default Services;
