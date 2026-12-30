'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const FAQS = [
  {
    question: 'What is Gamiflow?',
    answer:
      'Gamiflow is a playable customer engagement platform that lets physical and digital businesses, marketing agencies, and creators build branded mini-games, collect optional participant data with consent, distribute rewards, and publish across QR codes, links, and website embeds.',
  },
  {
    question: 'How many game formats and interactive demos are available?',
    answer:
      'Gamiflow includes 38 selectable formats across 6 collections: 18 reusable formats customizable in Game Studio (Rules, Style, Assets, Effects, and Audio) plus 20 additional formats configured directly inside Experience Builder. You can try 15 isolated interactive demos right on this website.',
  },
  {
    question: 'Do I need coding skills to create and launch campaigns?',
    answer:
      'No. Choose an existing format, apply your Workspace Brand Kit or a Reusable Theme, attach optional published forms, connect rewards, and publish without writing game code.',
  },
  {
    question: 'Can I use my own POS or ecommerce coupon codes?',
    answer:
      'Yes. You can import external coupon codes via CSV directly into a selected Activation (with automatic duplicate skipping and expiry tracking) or let Gamiflow generate single-use claim codes for staff counter redemption.',
  },
  {
    question: 'How do reward odds and allocation work?',
    answer:
      'Depending on the format, experiences support Everyone wins, Target score (on supported numeric-score formats), or Random chance. On luck formats such as Spin Wheel, Slot Machine, Roll Dice, Spin Bottle, and Lucky Number, odds are derived mathematically from your configured sectors, reels, faces, or rules.',
  },
  {
    question: 'How can I distribute experiences across physical and digital channels?',
    answer:
      'Map each location or channel as an Activation with permanent QR codes, shareable links, custom player domains (on eligible plans), and origin-locked website embeds. Updating an Activation’s live Experience automatically updates its inherited touchpoints without reprinting signage.',
  },
  {
    question: 'Can I embed games safely on my website?',
    answer:
      'Yes. Website touchpoints generate a <gamiflow-player> embed snippet restricted exclusively to HTTPS origins you authorize in Workspace Settings → Sites, using an isolated iframe handshake.',
  },
  {
    question: 'Do participants need to install an app?',
    answer:
      'No. Participants open published experiences directly in mobile or desktop browsers via QR codes, shareable links, or website embeds.',
  },
  {
    question: 'When can I show lead or consent forms around gameplay?',
    answer:
      'Optional published forms can run before play on any format. After-play forms are supported on Tap Reaction, Brand Quiz, Personality Test, Product Finder, Swipe It, Poll & Battle, Advent Calendar, and Social & Contest Hub. Service consent and optional marketing consent are tracked separately.',
  },
  {
    question: 'How are subscription plans and workspace onboarding handled?',
    answer:
      'Public recurring plans and usage limits are shown in the Pricing section above. Paid workspaces are currently activated through direct onboarding with our team rather than self-serve card checkout on this marketing page. Select a plan or email support@gamiflow.com to get started.',
  },
  {
    question: 'Can I track campaign performance and export results?',
    answer:
      'Yes. Gamiflow tracks qualified views, gameplays, completions, and reward issuance by Activation and Touchpoint, with CSV exports (up to 10,000 rows and 90 days per request). Analytics update on a daily or real-time cadence depending on your plan.',
  },
  {
    question: 'Where can I find documentation or contact support?',
    answer:
      'Read our step-by-step platform guide at gamiflow.com/support or email support@gamiflow.com for onboarding, technical questions, or workspace assistance.',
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
