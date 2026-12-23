'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [scale, setScale] = useState(1);
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const faqs = [
    {
      question: 'What is Gamiflow?',
      answer: 'Gamiflow is a gamified engagement platform that lets businesses, agencies, creators, and publishers create branded mini-games, distribute rewards, and engage their audiences through interactive experiences.'
    },
    {
      question: 'Do I need coding skills to create games?',
      answer: 'No. Gamiflow provides ready-to-use game formats and customization options so you can create and publish experiences without developing games yourself.'
    },
    {
      question: 'Can I use my own coupons and discount codes?',
      answer: 'Yes. You can upload your existing coupon codes and configure their distribution through your experiences.'
    },
    {
      question: 'How can I distribute my games?',
      answer: 'You can publish experiences through QR codes, shareable links, and website embeds, allowing you to reach audiences across digital and physical channels.'
    },
    {
      question: 'Can I use Gamiflow for multiple businesses or clients?',
      answer: 'Yes. Agencies can use Gamiflow to create and manage branded experiences for different clients and distribution contexts.'
    },
    {
      question: 'Can I embed games on my website?',
      answer: 'Yes. You can use the embed functionality to integrate experiences into supported websites and pages.'
    },
    {
      question: 'Do participants need to install an app?',
      answer: 'No. Participants can access published games through supported links, QR codes, and website embeds.'
    },
    {
      question: 'Can I track how my games perform?',
      answer: 'Yes. Gamiflow provides analytics to help you understand participation and engagement across your experiences and activations.'
    },
    {
      question: 'Who can use Gamiflow?',
      answer: 'Gamiflow is designed for businesses, ecommerce brands, marketing agencies, creators, influencers, newsletter publishers, streamers, event organizers, and other organizations looking for interactive ways to engage their audiences.'
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        const availableWidth = window.innerWidth - 160;
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 850;
        newScale = Math.min(newScale, heightScale);
        setScale(Math.max(0.7, Math.min(newScale, 1)));
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>{`
        .faq-section-wrapper {
          width: 100%;
          min-height: 100vh;
          background: #ddebfb;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          position: relative;
          padding: 80px 0;
          box-sizing: border-box;
        }

        .faq-container {
          width: 1440px;
          min-height: 800px;
          position: relative;
          transform-origin: center center;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .faq-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          margin-bottom: 50px;
        }

        .faq-tag {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 6px;
        }

        .faq-tag-dot {
          width: 8px;
          height: 8px;
          background: #2563EB;
          border-radius: 2px;
        }

        .faq-tag-text {
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #1D4ED8;
        }

        .faq-title {
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 56px;
          line-height: 62px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #0F172A;
          margin: 0;
        }

        .faq-subtitle {
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          color: #475569;
          max-width: 540px;
          margin: 0;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 890px;
        }

        .faq-item {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 24px 30px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid rgba(37, 99, 235, 0.12);
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
        }

        .faq-item:hover {
          border-color: rgba(37, 99, 235, 0.35);
        }

        .faq-item.active {
          background: #1D4ED8;
          border-color: #1D4ED8;
        }

        .faq-question-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }

        .faq-question {
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-weight: 600;
          font-size: 19px;
          color: #0F172A;
          margin: 0;
          transition: color 0.3s ease;
        }

        .faq-item.active .faq-question {
          color: #FFFFFF;
        }

        .faq-icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #EFF6FF;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1D4ED8;
          flex-shrink: 0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .faq-item.active .faq-icon-btn {
          background: #FFFFFF;
          color: #1D4ED8;
          transform: rotate(45deg);
        }

        .faq-answer {
          margin-top: 14px;
          font-family: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          line-height: 24px;
          color: #475569;
          transition: color 0.3s ease;
        }

        .faq-item.active .faq-answer {
          color: #FFFFFF;
        }

        /* Mobile Layout */
        .mobile-faq-wrapper {
          width: 100%;
          background: #ddebfb;
          padding: 60px 20px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .mobile-faq-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 30px;
        }
      `}</style>

      {isMobile ? (
        <div id="faq" className="mobile-faq-wrapper">
          <div className="faq-tag">
            <div className="faq-tag-dot"></div>
            <span className="faq-tag-text">FAQ</span>
          </div>
          <h2 style={{
            fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: '34px',
            lineHeight: '40px',
            color: '#0F172A',
            textAlign: 'center',
            margin: '12px 0 16px 0'
          }}>
            Frequently Asked Questions
          </h2>
          <p style={{
            fontSize: '15px',
            lineHeight: '22px',
            color: '#475569',
            textAlign: 'center',
            margin: '0 0 24px 0'
          }}>
            Everything you need to know about creating games and distributing rewards with Gamiflow.
          </p>

          <div className="mobile-faq-list">
            {faqs.map((faq, idx) => {
              const isOpen = activeQuestion === idx;
              return (
                <button
                  type="button"
                  key={idx}
                  aria-expanded={isOpen}
                  className={`faq-item ${isOpen ? 'active' : ''}`}
                  style={{ width: '100%', textAlign: 'left', fontFamily: 'inherit' }}
                  onClick={() => setActiveQuestion(isOpen ? -1 : idx)}
                >
                  <div className="faq-question-row">
                    <h3 className="faq-question" style={{ fontSize: '16px' }}>{faq.question}</h3>
                    <div className="faq-icon-btn" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="6" y1="1" x2="6" y2="11"></line>
                        <line x1="1" y1="6" x2="11" y2="6"></line>
                      </svg>
                    </div>
                  </div>
                  {isOpen && (
                    <p className="faq-answer" style={{ marginBottom: 0 }}>{faq.answer}</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div id="faq" className="faq-section-wrapper">
          <div className="faq-container" style={{ transform: `scale(${scale})` }}>
            <div className="faq-header">
              <div className="faq-tag">
                <div className="faq-tag-dot"></div>
                <div className="faq-tag-text">FAQ</div>
              </div>
              <motion.h2
                className="faq-title"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.05 } },
                  hidden: {}
                }}
              >
                {"Frequently Asked Questions".split(" ").map((word, i, arr) => (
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
              <p className="faq-subtitle">
                Everything you need to know about creating games and distributing rewards with Gamiflow.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = activeQuestion === idx;
                return (
                  <button
                    type="button"
                    key={idx}
                    aria-expanded={isOpen}
                    className={`faq-item ${isOpen ? 'active' : ''}`}
                    style={{ width: '100%', textAlign: 'left', fontFamily: 'inherit' }}
                    onClick={() => setActiveQuestion(isOpen ? -1 : idx)}
                  >
                    <div className="faq-question-row">
                      <h3 className="faq-question">{faq.question}</h3>
                      <div className="faq-icon-btn" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <line x1="6" y1="1" x2="6" y2="11"></line>
                          <line x1="1" y1="6" x2="11" y2="6"></line>
                        </svg>
                      </div>
                    </div>
                    {isOpen && (
                      <motion.p
                        className="faq-answer"
                        style={{ marginBottom: 0 }}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25 }}
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FAQ;
