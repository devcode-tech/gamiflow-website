'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const FAQS = [
  {
    question: 'What is Gamiflow?',
    answer:
      'Gamiflow is a gamified engagement platform that lets businesses, agencies, creators, and publishers create branded mini-games, distribute rewards, and engage their audiences through interactive experiences.',
  },
  {
    question: 'Do I need coding skills to create games?',
    answer:
      'No. Gamiflow provides ready-to-use game formats and customization options so you can create and publish experiences without developing games yourself.',
  },
  {
    question: 'Can I use my own coupons and discount codes?',
    answer:
      'Yes. You can upload your existing coupon codes and configure their distribution through your experiences.',
  },
  {
    question: 'How can I distribute my games?',
    answer:
      'You can publish experiences through QR codes, shareable links, and website embeds, allowing you to reach audiences across digital and physical channels.',
  },
  {
    question: 'Can I use Gamiflow for multiple businesses or clients?',
    answer:
      'Yes. Agencies can use Gamiflow to create and manage branded experiences for different clients and distribution contexts.',
  },
  {
    question: 'Can I embed games on my website?',
    answer:
      'Yes. You can use the embed functionality to integrate experiences into supported websites and pages.',
  },
  {
    question: 'Do participants need to install an app?',
    answer:
      'No. Participants open published experiences directly in mobile or desktop browsers via QR codes, shareable links, or website embeds.',
  },
  {
    question: 'When can I show lead or consent forms around gameplay?',
    answer:
      'Optional published forms can run before play on any format. After-play forms are supported on Tap Reaction, Brand Quiz, Personality Test, Product Finder, Swipe It, Poll & Battle, Advent Calendar, and Social & Contest Hub. Service and optional marketing consent are tracked separately.',
  },
  {
    question: 'How are plans and workspace licenses activated?',
    answer:
      'Public plan details are published from workspace billing configuration when live. Workspaces are provisioned through onboarding or verified AppSumo license redemption inside the application rather than direct checkout on this marketing page. Contact support@gamiflow.com with licensing questions.',
  },
  {
    question: 'Where can I get documentation or help?',
    answer:
      'Visit gamiflow.com/support for workflow documentation or email support@gamiflow.com to reach the team directly.',
  },
  {
    question: 'Can I track how my games perform?',
    answer:
      'Yes. Gamiflow provides analytics to help you understand participation and engagement across your experiences and activations.',
  },
  {
    question: 'Who can use Gamiflow?',
    answer:
      'Gamiflow is designed for businesses, ecommerce brands, marketing agencies, creators, influencers, newsletter publishers, streamers, event organizers, and other organizations looking for interactive ways to engage their audiences.',
  },
];

const FAQ = () => {
  const [activeQuestion, setActiveQuestion] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="faq" className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <div className="gf-container max-w-[920px]">
        <div className="flex flex-col items-center text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,48px)]">
            Got questions? We&apos;ve got answers.
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((item, idx) => {
            const isOpen = activeQuestion === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-[#2563EB]/45 shadow-[0_10px_28px_rgba(37,99,235,0.08)]' : 'border-[#BFDBFE]/80'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveQuestion(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 min-h-[56px] bg-transparent border-0 cursor-pointer"
                >
                  <span className="text-[15.5px] sm:text-[17px] font-semibold text-[#0F172A] leading-snug">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'bg-[#2563EB] text-white rotate-45' : 'bg-[#EFF6FF] text-[#1D4ED8]'
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 px-5 sm:px-6 pb-5 pt-0 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#475569]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
