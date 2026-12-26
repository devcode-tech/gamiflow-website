'use client';

import React from 'react';

const INHERITANCE_STEPS = [
  {
    step: '01 · EXPERIENCE',
    title: 'One Experience, Many Locations',
    body: 'Build once in the Experience Builder and assign it to any number of branches.',
  },
  {
    step: '02 · ACTIVATION',
    title: 'One Live Experience Per Location',
    body: 'Each physical or digital location holds one active Experience — swap it anytime with zero reprinting.',
  },
  {
    step: '03 · TOUCHPOINTS',
    title: 'Inherited QR, Links & Embeds',
    body: 'Every QR code, direct link, and website embed at that location automatically serves the assigned Experience.',
  },
];

const APPROACH_ITEMS = [
  {
    text: 'Branded Hypercasual Game Library',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
      </svg>
    ),
  },
  {
    text: 'Upload & Manage Your Own Coupons',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a7 7 0 0 0 0 14h1a2 2 0 0 1 2 2 4 4 0 0 0 4-4 9 9 0 0 0-7-12z" />
      </svg>
    ),
  },
  {
    text: 'QR Codes, Links & Website Embeds',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    text: 'Switch Live Experiences Anytime',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
      </svg>
    ),
  },
  {
    text: 'Forms & Real-Time Analytics',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

const Whychooseus = () => {
  return (
    <section className="w-full bg-[#ddebfb] gf-section overflow-x-clip">
      <div className="gf-container">
        {/* Top Live Location Inheritance Banner */}
        <div className="rounded-[24px] bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-6 sm:p-8 lg:p-10 mb-12 md:mb-16 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {INHERITANCE_STEPS.map((card) => (
              <div
                key={card.step}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 text-white flex flex-col gap-3"
              >
                <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#93C5FD]">
                  {card.step}
                </span>
                <h3 className="m-0 text-[20px] lg:text-[22px] leading-[1.25] font-bold">
                  {card.title}
                </h3>
                <p className="m-0 text-[14.5px] lg:text-[15.5px] leading-[1.55] text-[#DBEAFE]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Two-Column Detail Band */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                Activations &amp; Touchpoints
              </span>
            </div>
            <h2 className="m-0 font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.1] text-[clamp(30px,4vw,46px)]">
              One experience. Multiple ways to play.
            </h2>
            <p className="mt-4 mb-0 text-[16px] leading-[1.6] text-[#334155] max-w-[540px]">
              Organize your distribution through Activations and Touchpoints. Publish an experience through QR codes, shareable links, and website embeds.
            </p>
            <a
              href="#pricing"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-bold px-7 min-h-[48px] no-underline transition-colors shadow-sm"
            >
              <span>Start Creating</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8h9M8.5 3.5L13 8l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
                Built-In Flexibility
              </span>
            </div>
            <ul className="w-full list-none m-0 p-0 flex flex-col gap-3">
              {APPROACH_ITEMS.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/85 border border-[#BFDBFE]/80 px-4 py-3.5"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-[15.5px] font-semibold text-[#0F172A]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 mb-0 text-[14.5px] leading-[1.6] text-[#334155]">
              Assign multiple touchpoints to an activation and switch its live experience without changing existing QR codes or links.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whychooseus;
