import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      
      if (!mobile) {
        const availableWidth = window.innerWidth - 160; 
        let newScale = availableWidth / 1440;
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / scale;
      const y = (e.clientY - rect.top) / scale;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [scale]);

  const calculatePupilOffset = (eyeCenterX: number, eyeCenterY: number) => {
    const maxDist = 35;
    const dx = mousePos.x - eyeCenterX;
    const dy = mousePos.y - eyeCenterY;
    const distToMouse = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(distToMouse * 0.3, maxDist);
    
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist
    };
  };

  const leftPupilOffset = calculatePupilOffset(557, 1020);
  const rightPupilOffset = calculatePupilOffset(883, 1020);

  const floatingGameIcons = [
    { text: '🎯', left: '87px', top: '197px' },
    { text: '🎁', left: '369px', top: '104px' },
    { text: '🎟️', left: '219px', top: '456px' },
    { text: '📱', left: '14px', top: '614px' },
    { text: '🎰', left: '1056px', top: '259px' },
    { text: '⭐', left: '1325px', top: '129px' },
  ];

  return (
    <>
      <style>{`
        .footer-section-wrapper {
          width: 100%;
          background: #1B1B1B;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          overflow: hidden;
          font-family: 'Inter Tight', sans-serif;
          position: relative;
        }

        .footer-container {
          width: 1440px;
          height: 1793px;
          position: absolute;
          top: 0;
          transform-origin: top center;
          flex-shrink: 0;
        }

        .footer-ellipse {
          position: absolute;
          width: 1989px;
          height: 1989px;
          left: calc(50% - 1989px/2);
          top: 601px;
          background: #2563EB;
          border-radius: 50%;
        }

        .footer-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 860px;
          left: calc(50% - 860px/2);
          top: 100px;
        }

        .footer-title {
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 66px;
          line-height: 72px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin: 0;
        }

        .footer-subtitle {
          font-family: 'Inter Tight', sans-serif;
          font-weight: 400;
          font-size: 18px;
          line-height: 28px;
          text-align: center;
          color: #EFF6FF;
          opacity: 0.9;
          margin: 0;
          max-width: 640px;
        }

        .get-started-btn {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px;
          gap: 6px;
          border: 1.5px solid #FFFFFF;
          border-radius: 999px;
          cursor: pointer;
          transition: opacity 0.2s;
        }

        .get-started-btn:hover {
          opacity: 0.9;
        }

        .btn-text-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 10px 28px;
          background: #FFFFFF;
          border-radius: 999px;
        }

        .btn-text {
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 22px;
          color: #2563EB;
          margin: 0;
        }

        .btn-arrow-container {
          width: 52px;
          height: 52px;
          background: #FFFFFF;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .floating-icon {
          position: absolute;
          width: 64px;
          height: 64px;
          background: #EFF6FF;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          font-size: 28px;
          z-index: 5;
        }

        .eyes-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          gap: 62px;
          position: absolute;
          width: 590px;
          height: 438px;
          left: calc(50% - 590px/2);
          top: 801px;
          z-index: 10;
        }

        .eye {
          width: 264px;
          height: 438px;
          background: #FFFFFF;
          border-radius: 132px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .pupil {
          width: 142px;
          height: 142px;
          background: #2563EB;
          border-radius: 50%;
          position: absolute;
          transition: transform 0.1s ease-out;
        }

        .footer-links-row {
          position: absolute;
          width: 1200px;
          height: 160px;
          left: calc(50% - 1200px/2);
          top: 1450px;
          display: flex;
          justify-content: space-between;
          z-index: 20;
        }

        .col-title {
          font-family: 'Inter Tight', sans-serif;
          font-weight: 700;
          font-size: 16px;
          line-height: 24px;
          color: #FFFFFF;
          margin: 0 0 16px 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .col-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .link-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .link-dot {
          width: 5px;
          height: 5px;
          background: #DBEAFE;
          border-radius: 1px;
          opacity: 0.7;
        }

        .link-text {
          font-family: 'Inter Tight', sans-serif;
          font-weight: 500;
          font-size: 15px;
          color: #EFF6FF;
          margin: 0;
          opacity: 0.9;
          transition: opacity 0.2s ease;
        }

        .link-item:hover .link-text {
          opacity: 1;
        }

        .copyright-text {
          font-family: 'Inter Tight', sans-serif;
          font-size: 13px;
          color: #DBEAFE;
          opacity: 0.75;
          margin-top: 20px;
        }

        /* Mobile Layout */
        .mobile-footer-wrapper {
          width: 100%;
          background: #1B1B1B;
          padding: 80px 20px 40px 20px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
      `}</style>

      {isMobile ? (
        <div id="contact" className="mobile-footer-wrapper">
          <h2 style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 700,
            fontSize: '36px',
            lineHeight: '42px',
            color: '#FFFFFF',
            margin: '0 0 16px 0'
          }}>
            More than a game. A new way to engage.
          </h2>
          <p style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: '15px',
            lineHeight: '24px',
            color: '#EFF6FF',
            opacity: 0.85,
            margin: '0 0 30px 0'
          }}>
            Ready to make engagement more interesting? Give people something to play and start creating your first experience with Gamiflow.
          </p>

          <div
            className="get-started-btn animated-btn"
            style={{ marginBottom: '50px' }}
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="btn-text-container">
              <span className="btn-text" style={{ fontSize: '18px' }}>Get Started</span>
            </div>
            <div className="btn-arrow-container" style={{ width: '44px', height: '44px' }}>
              <svg width="12" height="16" viewBox="0 0 14 19" fill="none">
                <path d="M1.54 1.54L11.81 9.76L1.54 17.98" stroke="#2563EB" strokeWidth="2.5"/>
              </svg>
            </div>
          </div>

          {/* Mobile Footer Links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', width: '100%', textAlign: 'left' }}>
            <div>
              <h4 className="col-title">Product</h4>
              <div className="col-links">
                <span className="link-text" style={{ color: '#60A5FA', fontWeight: 700 }}>Gamification</span>
                <span className="link-text">Spin the Wheel</span>
                <span className="link-text">Scratch Cards</span>
              </div>
            </div>
            <div>
              <h4 className="col-title">Resources</h4>
              <div className="col-links">
                <span className="link-text">Documentation</span>
                <span className="link-text">Help Center</span>
                <span className="link-text">Contact</span>
              </div>
            </div>
            <div>
              <h4 className="col-title">Company</h4>
              <div className="col-links">
                <a href="/privacy" className="link-text" style={{ textDecoration: 'none' }}>Privacy Policy</a>
                <a href="/terms" className="link-text" style={{ textDecoration: 'none' }}>Terms &amp; Conditions</a>
                <a href="/security" className="link-text" style={{ textDecoration: 'none' }}>Security</a>
              </div>
            </div>
            <div>
              <h4 className="col-title">Social</h4>
              <div className="col-links">
                <span className="link-text">LinkedIn</span>
                <span className="link-text">X (Twitter)</span>
                <span className="link-text">YouTube</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '50px', borderTop: '1px solid rgba(250, 251, 220, 0.1)', paddingTop: '20px', width: '100%' }}>
            <p className="copyright-text" style={{ margin: 0 }}>
              © Gamiflow. All rights reserved.
            </p>
          </div>
        </div>
      ) : (
        <div 
          id="contact"
          className="footer-section-wrapper"
          style={{ height: `${1793 * scale}px` }}
        >
          <div className="footer-container" ref={containerRef} style={{ transform: `scale(${scale})` }}>
            <motion.div 
              className="footer-ellipse"
              initial={{ y: 800, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />

            {floatingGameIcons.map((icon, idx) => (
              <div 
                key={idx} 
                className="floating-icon"
                style={{
                  left: icon.left,
                  top: icon.top
                }}
              >
                <span>{icon.text}</span>
              </div>
            ))}

            <div className="footer-header">
              <motion.h1 
                className="footer-title"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.4 } },
                  hidden: {}
                }}
              >
                {"More than a game. A new way to engage.".split(" ").map((word, i, arr) => (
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

              <motion.p 
                className="footer-subtitle"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Ready to make engagement more interesting? Give people something to play and start creating your first experience with Gamiflow.
              </motion.p>
              
              <motion.div 
                className="get-started-btn animated-btn"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 1 }}
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <div className="btn-text-container">
                  <p className="btn-text">Get Started</p>
                </div>
                <div className="btn-arrow-container">
                  <svg width="14" height="19" viewBox="0 0 14 19" fill="none">
                    <path d="M1.54 1.54L11.81 9.76L1.54 17.98" stroke="#2563EB" strokeWidth="3.08" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3.08 3.08"/>
                  </svg>
                </div>
              </motion.div>
            </div>

            {/* Interactive Eye Elements */}
            <div className="eyes-container">
              <div className="eye">
                <div 
                  className="pupil" 
                  style={{ transform: `translate(${leftPupilOffset.x}px, ${leftPupilOffset.y}px)` }}
                />
              </div>
              <div className="eye">
                <div 
                  className="pupil" 
                  style={{ transform: `translate(${rightPupilOffset.x}px, ${rightPupilOffset.y}px)` }}
                />
              </div>
            </div>

            {/* Footer Navigation Columns */}
            <motion.div 
              className="footer-links-row"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
                hidden: {}
              }}
            >
              {/* Product Column */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h4 className="col-title">Product</h4>
                <div className="col-links">
                  <div className="link-item">
                    <div className="link-dot" style={{ backgroundColor: '#60A5FA', opacity: 1 }} />
                    <p className="link-text" style={{ color: '#60A5FA', fontWeight: 700 }}>Gamification (Current)</p>
                  </div>
                  <div className="link-item">
                    <div className="link-dot" />
                    <p className="link-text">Spin the Wheel</p>
                  </div>
                  <div className="link-item">
                    <div className="link-dot" />
                    <p className="link-text">Scratch Cards</p>
                  </div>
                </div>
              </div>

              {/* Resources Column */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h4 className="col-title">Resources</h4>
                <div className="col-links">
                  <div className="link-item">
                    <div className="link-dot" />
                    <p className="link-text">Documentation</p>
                  </div>
                  <div className="link-item">
                    <div className="link-dot" />
                    <p className="link-text">Help Center</p>
                  </div>
                  <div className="link-item">
                    <div className="link-dot" />
                    <p className="link-text">Contact</p>
                  </div>
                </div>
              </div>

              {/* Company Column */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h4 className="col-title">Company</h4>
                <div className="col-links">
                  <a href="/privacy" className="link-item" style={{ textDecoration: 'none' }}>
                    <div className="link-dot" />
                    <p className="link-text">Privacy Policy</p>
                  </a>
                  <a href="/terms" className="link-item" style={{ textDecoration: 'none' }}>
                    <div className="link-dot" />
                    <p className="link-text">Terms &amp; Conditions</p>
                  </a>
                  <a href="/security" className="link-item" style={{ textDecoration: 'none' }}>
                    <div className="link-dot" />
                    <p className="link-text">Security</p>
                  </a>
                </div>
              </div>

              {/* Social & Legal Column */}
              <div style={{ display: 'flex', flexDirection: 'column', width: '260px' }}>
                <h4 className="col-title">Social</h4>
                <div className="col-links" style={{ flexDirection: 'row', gap: '16px' }}>
                  <span className="link-text" style={{ cursor: 'pointer' }}>LinkedIn</span>
                  <span className="link-text" style={{ cursor: 'pointer' }}>X</span>
                  <span className="link-text" style={{ cursor: 'pointer' }}>YouTube</span>
                </div>
                <p className="copyright-text">
                  © Gamiflow. All rights reserved.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
