'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { GAME_CARD_FOCUS_KEY } from '@/components/StaticDemoView';

interface CampaignCard {
  id: 'play-spin-wheel' | 'play-tap-reaction';
  campaignTitle: string;
  formatLabel: string;
  actionLabel: string;
  href: string;
  artworkSrc: string;
  artworkSrcSet: string;
  artworkWidth: number;
  artworkHeight: number;
  artworkAlt: string;
  cardBg: string;
  borderColor: string;
}

const CAMPAIGN_CARDS: CampaignCard[] = [
  {
    id: 'play-spin-wheel',
    campaignTitle: 'Morning Spin',
    formatLabel: 'Spin Wheel',
    actionLabel: 'Play Spin Wheel',
    href: '/play/spin-wheel',
    artworkSrc: '/demos/art/morning-spin.webp',
    artworkSrcSet: '/demos/art/morning-spin-640.webp 640w, /demos/art/morning-spin.webp 875w',
    artworkWidth: 875,
    artworkHeight: 656,
    artworkAlt: 'Roast & Bloom Café Morning Spin wheel with 15% Off and Try Again sectors',
    cardBg: '#FBF6F0',
    borderColor: '#E6D5C3',
  },
  {
    id: 'play-tap-reaction',
    campaignTitle: 'Coffee Rush',
    formatLabel: 'Tap Reaction',
    actionLabel: 'Play Tap Reaction',
    href: '/play/tap-reaction',
    artworkSrc: '/demos/art/coffee-rush.webp',
    artworkSrcSet: '/demos/art/coffee-rush-640.webp 640w, /demos/art/coffee-rush.webp 1216w',
    artworkWidth: 1216,
    artworkHeight: 912,
    artworkAlt: 'Roast & Bloom Café Coffee Rush Tap Reaction round in progress with active targets, timer, and score',
    cardBg: '#1E102B',
    borderColor: '#3B2352',
  },
];

const GamePreviewSection = () => {
  useEffect(() => {
    let timer: number | undefined;
    try {
      const targetId = window.sessionStorage.getItem(GAME_CARD_FOCUS_KEY);
      if (targetId === 'play-spin-wheel' || targetId === 'play-tap-reaction') {
        window.sessionStorage.removeItem(GAME_CARD_FOCUS_KEY);
        const focusCard = () => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ block: 'center', behavior: 'instant' });
            el.focus({ preventScroll: true });
          }
        };
        focusCard();
        requestAnimationFrame(() => {
          timer = window.setTimeout(focusCard, 120);
        });
      }
    } catch {
      // Safe ignore in restricted storage contexts
    }
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      id="game-preview"
      className="w-full bg-white flex flex-col items-center justify-center "
    >
      <section className="w-full max-w-[1440px] px-4 md:px-6 py-16 md:py-[110px] flex flex-col items-center mx-auto my-auto relative bg-white overflow-hidden">
        {/* Ambient Soft Blue Glows */}
        <div className="pointer-events-none absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-[#ddebfb] rounded-full blur-[100px] opacity-60" />
        <div className="pointer-events-none absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-[#2563EB]/10 rounded-full blur-[120px] opacity-40" />

        {/* Section Heading */}
        <div className="w-full flex flex-col items-center justify-center self-stretch z-10">
          <h2
            id="game-preview-heading"
            className="text-center tracking-normal text-[#0F172A] text-[34px] sm:text-[48px] md:text-[60px] lg:text-[70px] leading-[40px] sm:leading-[54px] md:leading-[66px] lg:leading-[74px]"
            style={{
              alignSelf: 'stretch',
              fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
            }}
          >
            Play a <span className="text-[#2563EB]">campaign</span>
          </h2>
        </div>

        {/* Two Artwork-Led Campaign Cards */}
        <div className="w-full max-w-[1040px] mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 z-10">
          {CAMPAIGN_CARDS.map((card) => (
            <article
              key={card.id}
              className="group flex flex-col rounded-[24px] border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_20px_52px_rgba(37,99,235,0.12)]"
            >
              <div
                className="relative w-full aspect-[4/3] overflow-hidden border-b"
                style={{
                  backgroundColor: card.cardBg,
                  borderColor: card.borderColor,
                }}
              >
                <img
                  src={card.artworkSrc}
                  srcSet={card.artworkSrcSet}
                  sizes="(max-width: 767px) calc(100vw - 32px), 504px"
                  width={card.artworkWidth}
                  height={card.artworkHeight}
                  loading="lazy"
                  decoding="async"
                  alt={card.artworkAlt}
                  className="block w-full h-full object-cover object-center transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-[1.015]"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3
                    className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] leading-tight m-0"
                    style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif" }}
                  >
                    {card.campaignTitle}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[#475569] m-0">
                    {card.formatLabel}
                  </p>
                </div>

                <Link
                  id={card.id}
                  href={card.href}
                  className="inline-flex items-center justify-center shrink-0 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold px-6 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {card.actionLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GamePreviewSection;
