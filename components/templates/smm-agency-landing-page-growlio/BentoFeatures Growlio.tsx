'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-semibold px-2 py-0.5 rounded-full border border-[#BFDBFE]/60">
    {children}
  </span>
);

const FilterPill = ({ children, active = false }: { children: React.ReactNode; active?: boolean }) => (
  <span
    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${
      active
        ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
        : 'bg-[#F4F5F5] text-[#475569] border-transparent'
    }`}
  >
    <span>⚙</span>
    {children}
  </span>
);

const CardFooter = ({
  title,
  description,
  prefersReducedMotion,
}: {
  title: string;
  description: string;
  prefersReducedMotion: boolean | null;
}) => (
  <div className="pt-4 mt-auto">
    <h3
      className="text-[#0F172A] text-[19px] font-bold tracking-[-0.015em] mb-1.5"
      style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif" }}
    >
      {title}
    </h3>
    <p className="text-[#475569] text-[14.5px] font-normal mb-3 leading-snug">{description}</p>
    <button
      type="button"
      onClick={() =>
        document.getElementById('how-it-works')?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        })
      }
      className="text-[#1D4ED8] text-[13.5px] font-semibold flex items-center gap-1.5 group hover:text-[#1E40AF] cursor-pointer bg-transparent border-0 p-0"
    >
      Learn More
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="transition-transform motion-reduce:transition-none group-hover:translate-x-0.5"
      >
        <path
          d="M12.9648 9.2832L15.8338 12.1522L12.9648 15.0213"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6671 12.1518H8.85418C6.26495 12.1518 4.16602 10.0528 4.16602 7.46444V4.98047"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  </div>
);

const BentoFeaturesSection = () => {
  const prefersReducedMotion = useReducedMotion();
  const donutRadius = 65;
  const donutCircumference = 2 * Math.PI * donutRadius;

  return (
    <section
      id="bento-features"
      className="w-full bg-[#ddebfb] pt-10 md:pt-12 pb-20 md:pb-24 px-6 md:px-[48px]"
    >
      <div className="max-w-[1248px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" />
              <span className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8]">
                Platform Architecture
              </span>
            </div>
            <h2
              className="text-[#0F172A] text-[36px] md:text-[50px] leading-[1.12] tracking-[-0.02em] max-w-[640px] m-0"
              style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}
            >
              Everything you need to create an engaging experience
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            onClick={() =>
              document.getElementById('game-preview')?.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
              })
            }
            className="md:self-end bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors text-white pl-7 pr-2 py-2 rounded-[14px] text-[15px] font-semibold flex items-center gap-5 shadow-lg active:shadow-inner group cursor-pointer border-0"
          >
            See it in action
            <span className="bg-white rounded-[10px] w-10 h-10 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[744fr_440fr] gap-4">
          {/* Card 1: Analytics & Insights (744fr) */}
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 pb-5 flex flex-col min-h-[380px] lg:h-[443px] overflow-hidden shadow-[0_8px_24px_rgba(37,99,235,0.04)]">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
              <div>
                <span className="text-[11px] text-[#64748B] uppercase tracking-wider font-semibold">Funnel Report (Example)</span>
                <div className="flex items-center gap-2.5 mt-0.5">
                  <span className="text-[22px] font-bold text-[#0F172A]">Branch Breakdown</span>
                  <Badge>Sample</Badge>
                </div>
                <div className="flex items-center gap-4 mt-1.5 text-[11px] text-[#64748B] font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#2563EB]" /> Opens &amp; Plays
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#93C5FD]" /> Rewards &amp; Redemptions
                  </span>
                </div>
              </div>

              <div className="bg-[#F1F5F9] p-1 rounded-lg flex items-center gap-1 text-[11px] font-semibold">
                {['Activation', 'Touchpoint', 'Experience'].map((tab, idx) => (
                  <span
                    key={tab}
                    className={`px-2.5 py-1 rounded-md ${
                      idx === 0 ? 'bg-[#1D4ED8] text-white shadow-sm' : 'text-[#475569]'
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="flex-1 relative min-h-[175px]"
              style={{ maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)' }}
            >
              <svg viewBox="0 0 580 190" className="w-full h-full overflow-visible">
                {[20, 80, 140, 190].map((y) => (
                  <line key={y} x1="0" y1={y} x2="580" y2={y} stroke="#F1F5F9" strokeWidth="1" />
                ))}
                <text x="0" y="16" fill="#94A3B8" fontSize="10">250k</text>
                <text x="0" y="76" fill="#94A3B8" fontSize="10">150k</text>
                <text x="0" y="136" fill="#94A3B8" fontSize="10">50k</text>

                <motion.path
                  d="M0,175 C60,168 110,155 170,162 S280,140 340,155 S460,125 520,148 S560,138 580,145"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="2"
                  pathLength={100}
                  strokeDasharray="100"
                  initial={prefersReducedMotion ? false : { strokeDashoffset: 30, opacity: 0.55 }}
                  whileInView={{ strokeDashoffset: 0, opacity: 0.78 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />

                <motion.path
                  d="M0,155 C40,140 70,90 120,105 S200,55 260,75 S360,35 420,90 S500,55 580,70"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2.8"
                  pathLength={100}
                  strokeDasharray="100"
                  initial={prefersReducedMotion ? false : { strokeDashoffset: 35, opacity: 0.75 }}
                  whileInView={{ strokeDashoffset: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />

                {[
                  { cx: 120, cy: 105 },
                  { cx: 260, cy: 75 },
                  { cx: 360, cy: 66.3 },
                  { cx: 420, cy: 90 },
                  { cx: 520, cy: 78.8 }
                ].map((pt, i) => (
                  <motion.circle
                    key={i}
                    cx={pt.cx}
                    cy={pt.cy}
                    r="5"
                    fill="#2563EB"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0.5 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.3, delay: 0.25 + i * 0.05 }}
                  />
                ))}

                <line x1="260" y1="68" x2="260" y2="185" stroke="#2563EB" strokeDasharray="3 3" strokeOpacity="0.35" />
                <g transform="translate(190, 14)">
                  <rect width="146" height="46" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
                  <text x="10" y="20" fill="#0F172A" fontSize="12" fontWeight="700">Example Trend</text>
                  <text x="102" y="20" fill="#2563EB" fontSize="10" fontWeight="700">CSV</text>
                  <text x="10" y="36" fill="#64748B" fontSize="9">FILTER BY LOCATION</text>
                </g>
              </svg>
            </div>

            <CardFooter
              prefersReducedMotion={prefersReducedMotion}
              title="Website Embeds & Analytics"
              description="Embed experiences on approved websites and track participation, completions, and reward activity by location or channel — daily or real-time by plan, with CSV export. (Illustrative chart.)"
            />
          </div>

          {/* Card 2: Activations & Touchpoints (440fr) */}
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 pb-5 flex flex-col min-h-[380px] lg:h-[443px] overflow-hidden shadow-[0_8px_24px_rgba(37,99,235,0.04)]">
            <div
              className="flex flex-col gap-2.5 flex-1"
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            >
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#2563EB] text-white text-[12px] flex items-center justify-center font-bold">
                    ✦
                  </span>
                  <span className="text-[13px] font-semibold text-[#0F172A]">Store Checkout QR Touchpoint</span>
                </div>
                <div className="w-9 h-5 bg-[#2563EB] rounded-full p-0.5 flex items-center justify-end">
                  <motion.div
                    initial={prefersReducedMotion ? false : { x: -12 }}
                    whileInView={{ x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-4 h-4 bg-white rounded-full shadow"
                  />
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[11px] font-bold flex items-center justify-center">
                    QR
                  </div>
                  <span className="text-[13px] font-medium text-[#334155]">Switch live game anytime</span>
                </div>
                <Badge>Dynamic</Badge>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-[14px] text-[#1D4ED8]">🔗</span>
                  <span className="text-[13px] font-medium text-[#334155]">Shareable creator link</span>
                </div>
                <FilterPill active>Live</FilterPill>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-[14px] text-[#475569]">✎</span>
                  <span className="text-[13px] font-medium text-[#334155]">Website Thank You embed</span>
                </div>
                <FilterPill>Ready</FilterPill>
              </div>
            </div>

            <CardFooter
              prefersReducedMotion={prefersReducedMotion}
              title="Activations, QR & Touchpoints"
              description="Reuse saved games, themes, and forms across physical and digital channels. Permanent QR codes and links keep working when you swap the live experience."
            />
          </div>

          {/* Row 2 Nested Grid */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-[364fr_364fr_440fr] gap-4">
            {/* Card 3: Flexible Reward Management (364fr) */}
            <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 pb-5 flex flex-col min-h-[380px] lg:h-[443px] overflow-hidden shadow-[0_8px_24px_rgba(37,99,235,0.04)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold text-[#0F172A]">Reward Inventory</span>
                <FilterPill>Rules</FilterPill>
              </div>

              <div
                className="flex-1 flex flex-col items-center justify-center"
                style={{ maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' }}
              >
                <div className="relative w-[150px] h-[150px] flex items-center justify-center">
                  <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
                    <circle cx="90" cy="90" r={donutRadius} fill="none" stroke="#EFF6FF" strokeWidth="20" />
                    <motion.circle
                      cx="90"
                      cy="90"
                      r={donutRadius}
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="20"
                      strokeDasharray={donutCircumference}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { strokeDashoffset: donutCircumference * (1 - 0.18) }
                      }
                      whileInView={{ strokeDashoffset: donutCircumference * (1 - 0.4) }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.circle
                      cx="90"
                      cy="90"
                      r={donutRadius}
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth="20"
                      strokeDasharray={donutCircumference}
                      strokeDashoffset={-donutCircumference * 0.4}
                      initial={prefersReducedMotion ? false : { opacity: 0.45 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: 0.15 }}
                    />
                    <motion.circle
                      cx="90"
                      cy="90"
                      r={donutRadius}
                      fill="none"
                      stroke="#A5B4FC"
                      strokeWidth="20"
                      strokeDasharray={donutCircumference}
                      strokeDashoffset={-donutCircumference * 0.75}
                      initial={prefersReducedMotion ? false : { opacity: 0.45 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: 0.25 }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-[14px] font-bold text-[#0F172A]">Per-Store</span>
                    <div className="text-[9px] uppercase text-[#64748B] font-semibold">Example Stock</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 w-full mt-3 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#0F172A]">
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" /> Limits
                    </div>
                    <div className="text-[9px] text-[#64748B] uppercase">Cap Stock</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#0F172A]">
                      <span className="w-2 h-2 rounded-full bg-[#60A5FA]" /> Pause
                    </div>
                    <div className="text-[9px] text-[#64748B] uppercase">By Branch</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#0F172A]">
                      <span className="w-2 h-2 rounded-full bg-[#A5B4FC]" /> CSV
                    </div>
                    <div className="text-[9px] text-[#64748B] uppercase">Batches</div>
                  </div>
                </div>
              </div>

              <CardFooter
                prefersReducedMotion={prefersReducedMotion}
                title="Reusable Rewards & Local Supply"
                description="Define rewards once and manage shared or activation-specific supply. Offer Gamiflow-managed vouchers or import external coupon codes you already use — reviewed before adding codes to inventory."
              />
            </div>

            {/* Card 4: Forms & Participant Collection (364fr) */}
            <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 pb-5 flex flex-col min-h-[380px] lg:h-[443px] overflow-hidden shadow-[0_8px_24px_rgba(37,99,235,0.04)]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] font-semibold text-[#0F172A]">Staff Redemption</span>
                <span className="text-[10px] font-bold text-[#1D4ED8] bg-[#EFF6FF] px-2 py-0.5 rounded-full">Example</span>
              </div>

              <div
                className="flex flex-col gap-3 flex-1"
                style={{ maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)' }}
              >
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2563EB] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                      SR
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[#0F172A]">Sample Claim Lookup</div>
                      <div className="text-[11px] text-[#64748B]">Managed voucher verification</div>
                    </div>
                  </div>

                  <div className="h-[1px] bg-[#E2E8F0] my-2.5" />

                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-mono font-bold text-[#0F172A]">SAMPLE-CODE</span>
                    <span className="flex items-center gap-1.5 font-semibold text-[#1D4ED8]">
                      <motion.span
                        initial={prefersReducedMotion ? false : { scale: 0.5 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.25, delay: 0.2 }}
                        className="w-2 h-2 rounded-full bg-[#2563EB]"
                      />
                      Ready
                    </span>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-[11px] text-[#475569] font-semibold">
                    <span className="text-[#1D4ED8]">✓</span> Activation checked
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[14px] font-bold text-[#0F172A]">Wrong location blocked</span>
                    <Badge>Verified</Badge>
                  </div>
                </div>
              </div>

              <CardFooter
                prefersReducedMotion={prefersReducedMotion}
                title="Staff-Verified Redemption"
                description="Verify and redeem Gamiflow-managed vouchers in person with activation checks and status tracking. External imported coupons are redeemed in your own POS or checkout system."
              />
            </div>

            {/* Card 5: Tall Product Evidence Tile (440fr) */}
            <div className="relative rounded-[20px] overflow-hidden group min-h-[380px] lg:h-[443px] w-full flex flex-col justify-between p-7 shadow-[0_12px_30px_rgba(37,99,235,0.16)] bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD]" />
                  App Catalog
                </span>
                <span className="text-[11px] text-[#BFDBFE] font-semibold">6 Collections</span>
              </div>

              <div className="flex flex-wrap gap-2 my-auto py-4">
                {['Core Classics & Arcade', 'Pastel Skill', 'Pastel Luck', 'Interactive Formats', 'Scheduled Engagement', 'Community Hub'].map((col) => (
                  <span key={col} className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white text-[12px] font-medium">
                    {col}
                  </span>
                ))}
              </div>

              <div className="relative z-10">
                <div
                  className="text-[52px] text-white leading-none mb-2"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}
                >
                  38
                </div>
                <p className="text-white text-[15px] font-normal opacity-90 max-w-[290px] m-0 leading-snug">
                  Formats across 6 collections — 18 reusable in Game Studio and 20 configured in Experience Builder (availability varies by plan). Try 15 interactive browser demos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoFeaturesSection;
