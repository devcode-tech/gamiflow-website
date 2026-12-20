import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const gameIcons = [
  // 1: Gift
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  ),
  // 2: Wheel / Target
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2v20M2 12h20" />
      <circle cx="12" cy="12" r="4" fill="#2563EB" />
    </svg>
  ),
  // 3: Trophy
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.45 1-1 1H7" />
      <path d="M14 14.66V17c0 .55.45 1 1 1h2" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
    </svg>
  ),
  // 4: QR Code
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  // 5: Tag / Coupon
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  // 6: Sparkle / Star
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  // 7: Dice
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="4" />
      <circle cx="8" cy="8" r="1.5" fill="#2563EB" />
      <circle cx="16" cy="16" r="1.5" fill="#2563EB" />
      <circle cx="12" cy="12" r="1.5" fill="#2563EB" />
    </svg>
  ),
  // 8: Smartphone
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  // 9: Zap / Reward
  (props: any) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
];

const curvedPositions = [
  { rotate: '12.56deg', left: '-285px', top: '551px' },
  { rotate: '12.56deg', left: '-202px', top: '575px' },
  { rotate: '12.56deg', left: '-119px', top: '599px' },
  { rotate: '12.56deg', left: '-36px', top: '623px' },
  { rotate: '3.6deg', left: '47px', top: '647px' },
  { rotate: '1.56deg', left: '134px', top: '662px' },
  { rotate: '0deg', left: '220px', top: '665px' },
  { rotate: '0.09deg', left: '307px', top: '662px' },
  { rotate: '-9.48deg', left: '387px', top: '644px' },
  { rotate: '-14.55deg', left: '470px', top: '619px' },
  { rotate: '-21.55deg', left: '548px', top: '589px' },
  { rotate: '-26.7deg', left: '626px', top: '548px' },
  { rotate: '-35.98deg', left: '694px', top: '502px' },
  { rotate: '-37.93deg', left: '764px', top: '449px' },
  { rotate: '-37.93deg', left: '832px', top: '397px' },
  { rotate: '-37.93deg', left: '900px', top: '345px' },
  { rotate: '-36.97deg', left: '966px', top: '296px' },
  { rotate: '-36.43deg', left: '1035px', top: '249px' },
  { rotate: '-10.98deg', left: '1125px', top: '220px' },
  { rotate: '2.44deg', left: '1234px', top: '225px' },
  { rotate: '5.94deg', left: '1313px', top: '228px' },
  { rotate: '12deg', left: '1396px', top: '236px' },
  { rotate: '15.54deg', left: '1474px', top: '259px' },
  { rotate: '15.2deg', left: '1550px', top: '284px' },
  { rotate: '15.2deg', left: '1626px', top: '309px' },
  { rotate: '15.2deg', left: '1702px', top: '334px' },
  { rotate: '15.2deg', left: '1778px', top: '359px' }
].map((pos, idx) => ({ ...pos, IconComponent: gameIcons[idx % gameIcons.length] }));

const Header = () => {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      
      if (mobile) {
        setScale(1);
      } else {
        const availableWidth = window.innerWidth - 160; 
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 805; 
        newScale = Math.min(newScale, heightScale);
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={isMobile ? { ...styles.fullWidthWrapper, height: 'auto', minHeight: '100vh', padding: '20px', boxSizing: 'border-box', position: 'relative' } : styles.fullWidthWrapper}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap');
        
        
        .cta-btn:hover {
          opacity: 0.9;
        }

        @keyframes textSlideUp {
          0% { transform: translateY(0); opacity: 1; }
          40% { transform: translateY(-10px); opacity: 0; }
          50% { transform: translateY(10px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }

        .nav-item {
          cursor: pointer;
        }
        
        .nav-item span {
          display: inline-block;
        }

        .nav-item:hover span {
          animation: textSlideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes wheelSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spin-wheel-anim {
          animation: wheelSpin 14s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
        }
      `}</style>

      <div style={isMobile ? {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      } : { ...styles.container, transform: `scale(${scale})` }}>
        
        {/* Navigation Bar */}
        <div style={isMobile ? {
          display: 'flex',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          padding: '20px',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxSizing: 'border-box',
          zIndex: 50,
          backgroundColor: isMenuOpen ? '#ddebfb' : 'transparent'
        } : styles.navBar}>
          {/* Logo Group */}
          <div style={styles.logoGroup} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0L23.5 11L12 22L0.5 11L12 0Z" fill="#2563EB"/>
              <path d="M12 5L18 11L12 17L6 11L12 5Z" fill="#ddebfb"/>
              <circle cx="12" cy="11" r="2.5" fill="#2563EB" />
            </svg>
            <span style={styles.logoText}>Gamiflow</span>
          </div>

          {!isMobile && (
            <div style={styles.menuGroup}>
              {[
                { label: 'Preview', target: 'game-preview' },
                { label: 'Experiences', target: 'experiences' },
                { label: 'Use Cases', target: 'use-cases' },
                { label: 'Features', target: 'bento-features' },
                { label: 'How It Works', target: 'how-it-works' },
                { label: 'Pricing', target: 'pricing' },
                { label: 'FAQ', target: 'faq' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={styles.menuItem}
                  className="nav-item"
                  onClick={() => document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <div style={styles.menuDot}></div>
                  <span style={styles.menuText}>{item.label}</span>
                </div>
              ))}
            </div>
          )}

          {isMobile ? (
            <div style={{ cursor: 'pointer', padding: '8px' }} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              <a
                href="https://app.gamiflow.com/auth/login"
                style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: '15px', color: '#2563EB', cursor: 'pointer', textDecoration: 'none' }}
              >
                Log in
              </a>
              <div
                style={styles.startProject}
                className="nav-item"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <div style={{ ...styles.menuDot, backgroundColor: '#2563EB' }}></div>
                <span style={styles.startProjectText}>Start Creating</span>
                <div style={{ ...styles.menuDot, backgroundColor: '#2563EB' }}></div>
              </div>
            </div>
          )}

          {/* Mobile Dropdown Menu */}
          {isMobile && isMenuOpen && (
            <div style={{
              position: 'absolute',
              top: '72px',
              left: 0,
              width: '100%',
              backgroundColor: '#ddebfb',
              display: 'flex',
              flexDirection: 'column',
              padding: '20px',
              gap: '18px',
              boxSizing: 'border-box',
              borderBottom: '1px solid rgba(37, 99, 235, 0.15)',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
              zIndex: 100
            }}>
              {[
                { label: 'Experiences', target: 'experiences' },
                { label: 'Use Cases', target: 'use-cases' },
                { label: 'Features', target: 'bento-features' },
                { label: 'How It Works', target: 'how-it-works' },
                { label: 'Pricing', target: 'pricing' },
                { label: 'FAQ', target: 'faq' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                  onClick={() => {
                    setIsMenuOpen(false);
                    document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div style={{ width: '6px', height: '6px', backgroundColor: '#2563EB', borderRadius: '50%' }}></div>
                  <span style={{ fontFamily: 'Inter Tight', fontSize: '17px', fontWeight: 500, color: '#2563EB' }}>{item.label}</span>
                </div>
              ))}
              <a
                href="https://app.gamiflow.com/auth/login"
                onClick={() => setIsMenuOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}
              >
                <div style={{ width: '6px', height: '6px', backgroundColor: '#2563EB', borderRadius: '50%' }}></div>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '17px', fontWeight: 500, color: '#2563EB' }}>Log in</span>
              </a>
              <div
                style={{ ...styles.startProject, alignSelf: 'flex-start', marginTop: '10px' }}
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span style={styles.startProjectText}>Start Creating</span>
              </div>
            </div>
          )}
        </div>

        {/* Hero Content */}
        <div style={isMobile ? {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '20px',
          width: '100%',
          paddingTop: '112px',
          zIndex: 20
        } : styles.heroContent}>
          {/* Eyebrow Pill */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            borderRadius: '999px',
            marginBottom: '-12px'
          }}>
            <div style={{ width: '6px', height: '6px', backgroundColor: '#2563EB', borderRadius: '50%' }}></div>
            <span style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 600,
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#2563EB'
            }}>
              Playable Experiences Platform
            </span>
          </div>

          <motion.h1 
            style={isMobile ? {
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              fontSize: '42px',
              lineHeight: '1.1',
              color: '#2563EB'
            } : styles.heroTitle}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
              hidden: {}
            }}
          >
            {"Turn everyday interactions into playable experiences.".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'top' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '-100%', opacity: 0 },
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

          <motion.p 
            style={isMobile ? {
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 500,
              fontSize: '15px',
              lineHeight: '1.5',
              color: '#1E3A8A',
              opacity: 0.85
            } : styles.heroSubtitle}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.02, delayChildren: 0.3 } },
              hidden: {}
            }}
          >
            {"Create interactive mini-games that engage your audience, reward participation, and make every interaction more memorable. Whether you're a business, agency, or creator, Gamiflow turns engagement into play.".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'top' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '-100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.p>

          <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'center' : 'center', gap: '16px' }}>
            {/* Primary CTA */}
            <div
              className="animated-btn"
              style={isMobile ? { ...styles.ctaWrapper, marginTop: 0 } : styles.ctaWrapper}
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div style={styles.ctaIconCircle}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5L13 12L6 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                  <path d="M13 5L20 12L13 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                </svg>
              </div>
              <div style={styles.ctaTextPill}>
                <span style={styles.ctaText}>Start Creating</span>
              </div>
            </div>

            {/* Secondary CTA */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '14px 22px',
                borderRadius: '100px',
                border: '1.5px solid rgba(37, 99, 235, 0.3)',
                cursor: 'pointer',
                backgroundColor: 'transparent'
              }}
              onClick={() => document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 600,
                fontSize: '16px',
                color: '#2563EB'
              }}>
                Explore Experiences →
              </span>
            </div>
          </div>

          {/* Supporting Microcopy */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.9, marginTop: '-8px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: '13px', fontWeight: 500, color: '#1E3A8A' }}>
              No complicated development. No complex integrations. Just create, publish, and play.
            </span>
          </div>
        </div>

        {/* Floating Game Curved Icons */}
        {!isMobile && (
          <motion.div style={styles.iconsContainer}
            initial={{ y: 200, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {curvedPositions.map((item, idx) => {
              const N = curvedPositions.length;
              const startIdx = idx + 1; 

              const getSequence = (arr: any[], sIdx: number) => {
                const seq = [];
                for (let i = 0; i <= arr.length; i++) {
                  seq.push(arr[(sIdx + i) % arr.length]);
                }
                return seq;
              };

              const xSeq = getSequence(curvedPositions.map(s => parseInt(s.left)), startIdx);
              const ySeq = getSequence(curvedPositions.map(s => parseInt(s.top)), startIdx);
              const rotateSeq = getSequence(curvedPositions.map(s => s.rotate), startIdx);

              const segments = curvedPositions.map((p1, i) => {
                if (i === N - 1) return 0.0001;
                const p2 = curvedPositions[i + 1];
                const dx = parseInt(p2.left) - parseInt(p1.left);
                const dy = parseInt(p2.top) - parseInt(p1.top);
                return Math.sqrt(dx * dx + dy * dy);
              });
              
              const totalDistance = segments.reduce((sum, val) => sum + val, 0);
              const segmentTimes = segments.map(d => d / totalDistance);

              const times = [0];
              let currentTime = 0;
              for (let i = 0; i < N; i++) {
                const currentSegmentIdx = (startIdx + i) % N;
                currentTime += segmentTimes[currentSegmentIdx];
                if (currentTime > 1) currentTime = 1;
                times.push(currentTime);
              }
              times[times.length - 1] = 1;

              const Icon = item.IconComponent;

              return (
                <motion.div key={idx} style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '56px',
                  height: '56px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  boxShadow: '0 8px 24px rgba(37, 99, 235, 0.1)',
                  border: '1px solid rgba(37, 99, 235, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  opacity: 1
                }}
                animate={{ x: xSeq, y: ySeq, rotate: rotateSeq, opacity: 1 }}
                transition={{ duration: 42, repeat: Infinity, ease: "linear", times: times }}
                >
                  <Icon />
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Hero Interactive Smartphone Product Visualization */}
        <motion.div style={isMobile ? {
          width: '100%',
          height: '500px',
          backgroundColor: '#2563EB',
          borderRadius: '24px',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          boxSizing: 'border-box'
        } : styles.heroImageContainer}
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <div style={isMobile ? {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '6px 14px',
            position: 'absolute',
            right: '16px',
            top: '16px',
            backgroundColor: '#FEFFFE',
            borderRadius: '999px',
            zIndex: 30,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          } : styles.viewsBadge}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#2563EB', marginRight: '6px' }} />
            <span style={styles.viewsText}>Spin & Win • Live Game</span>
          </div>

          {/* Smartphone Frame */}
          <div style={{
            width: isMobile ? '280px' : '320px',
            height: isMobile ? '440px' : '560px',
            backgroundColor: '#0F172A',
            borderRadius: '40px',
            padding: '12px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            border: '3px solid #334154',
            zIndex: 16
          }}>
            {/* Phone Notch */}
            <div style={{
              position: 'absolute',
              top: '12px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '90px',
              height: '18px',
              backgroundColor: '#0F172A',
              borderBottomLeftRadius: '12px',
              borderBottomRightRadius: '12px',
              zIndex: 30
            }} />

            {/* Phone Screen */}
            <div style={{
              flex: 1,
              backgroundColor: '#ddebfb',
              borderRadius: '28px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '24px 16px 16px 16px',
              position: 'relative'
            }}>
              {/* Header inside phone */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px', marginTop: '10px' }}>
                <svg width="16" height="14" viewBox="0 0 24 22" fill="none">
                  <path d="M12 0L23.5 11L12 22L0.5 11L12 0Z" fill="#2563EB"/>
                </svg>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '13px', fontWeight: 700, color: '#2563EB' }}>Gamiflow Brand</span>
              </div>

              <h4 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '20px', color: '#2563EB', margin: '0 0 4px 0', textAlign: 'center' }}>
                Spin the Wheel!
              </h4>
              <p style={{ fontFamily: 'Inter Tight', fontSize: '10px', color: '#1E3A8A', opacity: 0.8, margin: '0 0 16px 0', textAlign: 'center' }}>
                Tap Spin below to reveal your prize
              </p>

              {/* Realistic Spinning Wheel */}
              <div style={{ position: 'relative', width: '180px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  zIndex: 25,
                  width: '0',
                  height: '0',
                  borderLeft: '9px solid transparent',
                  borderRight: '9px solid transparent',
                  borderTop: '16px solid #EF4444'
                }} />

                <div className="spin-wheel-anim" style={{
                  width: '170px',
                  height: '170px',
                  borderRadius: '50%',
                  boxShadow: '0 8px 24px rgba(37, 99, 235, 0.25)',
                  border: '6px solid #FEFEFE',
                  background: 'conic-gradient(#2563EB 0% 16.6%, #60A5FA 16.6% 33.3%, #38BDF8 33.3% 50%, #818CF8 50% 66.6%, #C084FC 66.6% 83.3%, #1D4ED8 83.3% 100%)',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#FEFEFE',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '11px',
                    color: '#2563EB'
                  }}>
                    WIN
                  </div>
                </div>
              </div>

              {/* Spin Now Button */}
              <div style={{
                marginTop: 'auto',
                width: '100%',
                padding: '10px 0',
                backgroundColor: '#2563EB',
                borderRadius: '999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 16px rgba(37, 99, 235, 0.3)',
                cursor: 'pointer'
              }}>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '13px', fontWeight: 700, color: '#FEFFFE' }}>
                  Spin Now 🎯
                </span>
              </div>
            </div>
          </div>

          {/* Floating Card 1: 10% OFF Coupon Card */}
          {!isMobile && (
            <motion.div 
              style={{
                position: 'absolute',
                left: '-40px',
                top: '180px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '14px 18px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                zIndex: 22,
                border: '1px solid rgba(37, 99, 235, 0.15)'
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/></svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '14px', fontWeight: 800, color: '#2563EB' }}>10% OFF UNLOCKED</span>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '11px', color: '#6A7381', fontWeight: 600 }}>Code: REWARD-10</span>
              </div>
            </motion.div>
          )}

          {/* Floating Card 2: QR Code Scan Card */}
          {!isMobile && (
            <motion.div 
              style={{
                position: 'absolute',
                right: '-30px',
                top: '320px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '12px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                zIndex: 22,
                border: '1px solid rgba(37, 99, 235, 0.15)'
              }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div style={{ width: '64px', height: '64px', backgroundColor: '#EFF6FF', borderRadius: '8px', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.8">
                  <rect x="2" y="2" width="8" height="8" rx="1" />
                  <rect x="14" y="2" width="8" height="8" rx="1" />
                  <rect x="2" y="14" width="8" height="8" rx="1" />
                  <rect x="14" y="14" width="4" height="4" />
                  <rect x="18" y="18" width="4" height="4" />
                </svg>
              </div>
              <span style={{ fontFamily: 'Inter Tight', fontSize: '10px', fontWeight: 700, color: '#2563EB' }}>Scan & Play</span>
            </motion.div>
          )}

          {/* Floating Card 3: Email Notification Card */}
          {!isMobile && (
            <motion.div 
              style={{
                position: 'absolute',
                left: '-20px',
                bottom: '40px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '10px 16px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                zIndex: 22,
                border: '1px solid rgba(37, 99, 235, 0.15)'
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#EFF6FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2563EB'
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '12px', fontWeight: 700, color: '#1E283B' }}>Your reward is ready!</span>
                <span style={{ fontFamily: 'Inter Tight', fontSize: '10px', color: '#2563EB', fontWeight: 600 }}>Sent to customer inbox</span>
              </div>
            </motion.div>
          )}

        </motion.div>

      </div>
    </div>
  );
};

const styles = {
  fullWidthWrapper: {
    width: '100%',
    height: '100vh',
    backgroundColor: '#ddebfb',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  container: {
    width: '1440px',
    height: '805px',
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0, 
  },
  navBar: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'absolute',
    width: '100%',
    height: '24px',
    top: '30px',
    left: '0px',
    zIndex: 20,
  },
  logoGroup: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer'
  },
  logoText: {
    fontFamily: "'Orbitron', sans-serif",
    fontWeight: 700,
    fontSize: '21px',
    letterSpacing: '-0.02em',
    color: '#2563EB',
  },
  menuGroup: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '32px',
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)'
  },
  menuItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  menuDot: {
    width: '6px',
    height: '6px',
    backgroundColor: '#2563EB',
    borderRadius: '1px',
  },
  menuText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    color: '#1E3A8A',
  },
  startProject: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  startProjectText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 600,
    fontSize: '16px',
    color: '#2563EB',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '22px',
    position: 'absolute',
    width: '660px',
    left: '0px',
    top: '115px',
    zIndex: 20
  },
  heroTitle: {
    width: '660px',
    fontFamily: "'Orbitron', sans-serif",
    fontStyle: 'normal',
    fontWeight: 700,
    fontSize: '52px',
    lineHeight: '60px',
    letterSpacing: '-0.02em',
    color: '#2563EB',
    margin: 0,
  },
  heroSubtitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16.5px',
    lineHeight: '1.55',
    color: '#1E3A8A',
    margin: 0,
    maxWidth: '580px'
  },
  ctaWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '6px',
    gap: '8px',
    border: '1.5px solid #2563EB',
    borderRadius: '100px',
    marginTop: '6px',
    cursor: 'pointer'
  },
  ctaIconCircle: {
    width: '54px',
    height: '54px',
    backgroundColor: '#2563EB',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaTextPill: {
    height: '54px',
    padding: '0 32px',
    backgroundColor: '#2563EB',
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaText: {
    fontFamily: "'Orbitron', sans-serif",
    fontWeight: 700,
    fontSize: '20px',
    color: '#FEFFFE',
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap'
  },
  iconsContainer: {
    position: 'absolute',
    width: '1600px',
    height: '805px',
    left: '-80px',
    top: '0px',
    pointerEvents: 'none'
  },
  heroImageContainer: {
    position: 'absolute',
    width: '480px',
    height: '660px',
    right: '0px',
    bottom: '0px',
    backgroundColor: '#2563EB',
    borderRadius: '40px 40px 0px 0px',
    zIndex: 15,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  viewsBadge: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '8px 18px',
    position: 'absolute',
    right: '24px',
    top: '24px',
    backgroundColor: '#FEFFFE',
    borderRadius: '999px',
    zIndex: 25,
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  },
  viewsText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 600,
    fontSize: '13px',
    color: '#2563EB',
  }
} satisfies Record<string, React.CSSProperties>;

export default Header;
