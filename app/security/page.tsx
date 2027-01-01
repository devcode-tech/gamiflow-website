import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Security | Gamiflow',
  description:
    'Overview of verified technical security controls, participant protections, infrastructure transparency, and compliance posture at Gamiflow.',
  alternates: { canonical: '/security' },
  openGraph: {
    title: 'Security | Gamiflow',
    description:
      'Overview of verified technical security controls, participant protections, infrastructure transparency, and compliance posture at Gamiflow.',
    url: 'https://gamiflow.com/security',
  },
};

interface Capability {
  readonly title: string;
  readonly summary: string;
  readonly detail: string;
}

const SECURITY_CAPABILITIES: ReadonlyArray<Capability> = [
  {
    title: 'Workspace-scoped authorization',
    summary: 'Strict role and tenant boundaries for every team.',
    detail:
      'Workspace permissions govern reward catalogs, custom email sender configuration, campaign management, and CSV exports so teams only access their own workspace data.',
  },
  {
    title: 'Participant bot protection',
    summary: 'Built-in protection against automated abuse.',
    detail:
      'Published participant flows apply security verification and fail-closed rate limiting to help reduce automated abuse without claiming complete fraud prevention or prompting on every interaction.',
  },
  {
    title: 'Cloudflare Turnstile verification',
    summary: 'Protected operations validated server-side.',
    detail:
      'Published participant form submissions across hosted links, QR experiences, and authorized embeds — plus enabled reward-admission flows — verify Cloudflare Turnstile tokens server-side against hostname, action, and session binding.',
  },
  {
    title: 'Consent-aware data collection',
    summary: 'Optional forms with explicit consent separation.',
    detail:
      'Experiences can run with no form at all. When enabled, published forms validate against immutable schemas and separate required service consent from optional marketing opt-in.',
  },
  {
    title: 'Server-side validation',
    summary: 'Core rules enforced outside the browser.',
    detail:
      'Attempt timing, bounds, and reward eligibility rules are checked on the server, and quiz answers are graded server-side rather than trusting client-submitted outcomes.',
  },
  {
    title: 'Protected rewards & redemption',
    summary: 'Hashed codes and single-use counter checks.',
    detail:
      'Gamiflow-managed claim codes and staff visit codes are normalized and hashed with SHA-256. Staff redemption uses workspace-scoped lookup, transactional locking, and optional location checks.',
  },
  {
    title: 'Data export & retention controls',
    summary: 'Safe CSV exports and plan-governed redaction.',
    detail:
      'Scoped CSV exports (up to 10,000 rows and 90 days per request) escape formula prefixes. Plan-governed retention redacts expired form submissions in place while preserving reward and duplicate-prevention keys.',
  },
  {
    title: 'Secure embedding & API protections',
    summary: 'Origin-locked iframes and hardened webhooks.',
    detail:
      'Embedded players use default-deny framing policies, workspace-approved HTTPS origins, and a verified MessageChannel bridge. Outbound webhooks require public HTTPS with encrypted signing secrets, and cron endpoints fail closed.',
  },
];

interface ProviderRow {
  readonly name: string;
  readonly role: string;
  readonly status: 'Active' | 'Conditional / Optional';
  readonly notes: string;
  readonly href: string;
  readonly linkLabel: string;
}

const INFRASTRUCTURE_PROVIDERS: ReadonlyArray<ProviderRow> = [
  {
    name: 'Vercel',
    role: 'Website & application hosting, private pricing snapshots, scheduled jobs',
    status: 'Active',
    notes: 'Core hosting in production. Web Analytics and Speed Insights are integrated for gamiflow.com production only when enabled.',
    href: 'https://vercel.com/security',
    linkLabel: 'Vercel Security',
  },
  {
    name: 'Supabase',
    role: 'Managed PostgreSQL database, authentication, uploaded asset storage',
    status: 'Active',
    notes: 'Stores workspace configurations, hashed session/reward identifiers, and uploaded campaign assets with role-scoped access.',
    href: 'https://supabase.com/security',
    linkLabel: 'Supabase Security',
  },
  {
    name: 'Cloudflare Turnstile',
    role: 'Built-in bot & abuse verification for protected participant flows',
    status: 'Active',
    notes: 'Verifies published participant form submissions and enabled reward-admission security checks server-side.',
    href: 'https://www.cloudflare.com/privacypolicy/',
    linkLabel: 'Cloudflare Privacy',
  },
  {
    name: 'Resend',
    role: 'Transactional & reward email delivery',
    status: 'Conditional / Optional',
    notes: 'Processes recipient addresses only when reward email delivery or account emails are sent. Optional custom sender domains apply on eligible plans.',
    href: 'https://resend.com/security',
    linkLabel: 'Resend Security',
  },
  {
    name: 'Upstash Redis',
    role: 'Distributed rate limiting',
    status: 'Conditional / Optional',
    notes: 'Configured for production alongside existing database-backed rate limits, which remain active independently.',
    href: 'https://trust.upstash.com',
    linkLabel: 'Upstash Trust',
  },
  {
    name: 'Sentry',
    role: 'Application error monitoring',
    status: 'Conditional / Optional',
    notes: 'Configured for production with privacy sanitization and session replay disabled; does not monitor isolated website demos.',
    href: 'https://sentry.io/security/',
    linkLabel: 'Sentry Security',
  },
];

export default function SecurityPage() {
  return (
    <LegalPageShell
      eyebrow="Security Overview"
      title="How Gamiflow Protects Experiences"
      summary="A clear, factual overview of the technical controls, participant protections, and infrastructure providers supporting Gamiflow — written for brands, agencies, and evaluation teams."
      activePath="/security"
    >
      {/* Honest Posture Summary Band */}
      <section
        aria-label="Security posture summary"
        className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/65 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1.5 max-w-xl">
          <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#1D4ED8]">
            Verified Product Posture
          </p>
          <p className="m-0 text-[14.5px] leading-relaxed text-[#1E293B]">
            Gamiflow focuses on practical, verifiable application controls — workspace isolation, server-side validation, origin-locked embeds, and protected reward fulfillment. We do not claim independent ISO/IEC 27001, SOC 2, or GDPR certification.
          </p>
        </div>
        <a
          href="mailto:support@gamiflow.com?subject=Security%20Inquiry"
          className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold px-4 py-2.5 no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          Contact security team
        </a>
      </section>

      {/* Core Product-Security Capabilities Grid */}
      <section className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#0F172A] m-0">
            Core Security Capabilities
          </h2>
          <p className="m-0 text-sm text-[#475569]">
            Key safeguards implemented across merchant workspaces, participant flows, reward fulfillment, and API boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SECURITY_CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col gap-1.5"
            >
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8]"
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2L4.9 8.6L9.5 3.6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="m-0 text-[15px] font-bold text-[#0F172A] leading-snug">
                    {cap.title}
                  </h3>
                  <p className="m-0 text-[12.5px] font-semibold text-[#1D4ED8] leading-snug">
                    {cap.summary}
                  </p>
                </div>
              </div>
              <p className="m-0 pt-1 text-[13.5px] leading-relaxed text-[#475569]">
                {cap.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Preserved Technical Detail Sections */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">
          1. Isolated Website Demos &amp; Origin-Locked Embeds
        </h2>
        <p className="m-0">
          The 15 interactive demos on this website (under <code>/play/*</code> and in the catalog preview modal) are static client-side bundles served from sandboxed iframes with a strict <code>connect-src &apos;none&apos;</code> Content Security Policy. That policy blocks connection APIs such as fetch and WebSocket; demo scripts and artwork load as website assets, and gameplay runs strictly in the browser.
        </p>
        <p className="m-0">
          When merchants embed live experiences using the <code>&lt;gamiflow-player&gt;</code> Web Component, the player renders in a cross-origin iframe with a default-deny framing policy (<code>frame-ancestors &apos;none&apos;</code>). Active website placements can authorize workspace-approved HTTPS origins. Host-page communication uses a verified <code>MessageChannel</code> handshake — numeric scores, claim codes, client tokens, session IDs, and participant personal information do not cross the embed bridge.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">
          2. Rewards, Visit Codes &amp; Rate Limiting
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Hashed codes:</strong> Reward claim codes and staff visit codes are normalized and hashed with SHA-256 for lookup and redemption checks.</li>
          <li><strong>Single-use redemption:</strong> Staff redemption uses workspace-scoped lookup, transactional locking, and optional location checks that reject codes issued for another activation. External CSV coupon codes are redeemed in the merchant&apos;s own checkout, outside Gamiflow&apos;s redemption ledger.</li>
          <li><strong>Fail-closed rate limiting:</strong> Sensitive staff redemption and public submission endpoints apply fail-closed rate limiting to help reduce brute-force lookup and automated abuse. Database-backed rate limits remain active independently of optional distributed rate limiting.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">
          3. Merchant Account, Retention &amp; Export Controls
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Role-based permissions:</strong> Workspace permissions govern reward catalog changes, custom email sender configuration, and CSV exports.</li>
          <li><strong>CSV formula escaping:</strong> Exported CSV files escape formula-prefix characters to help protect spreadsheets opened by merchants.</li>
          <li><strong>Webhook safeguards:</strong> Outbound webhook destinations are validated for public HTTPS, and signing secrets are encrypted at rest.</li>
          <li><strong>Retention &amp; deletion safeguards:</strong> Plan-governed retention routines redact expired participant form submissions in place while preserving issued reward and duplicate-prevention keys. Scheduled workspace deletion applies a 30-day recovery window and blocks purge while unexpired issued rewards remain active.</li>
          <li><strong>Scheduled job protection:</strong> Background retention, media, webhook, and deletion cron endpoints require secret-based authorization and fail closed when unconfigured.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">
          4. Participant Forms, Bot Protection &amp; Game Integrity
        </h2>
        <p className="m-0">
          Published participant forms validate against immutable published schemas and record explicit consent selections separately when configured. Built-in bot protection using Cloudflare Turnstile with server-side verification helps protect published participant form submissions (across hosted links, QR experiences, and authorized website embeds) and enabled reward-admission flows from automated abuse. These checks do not guarantee complete fraud prevention and do not prompt on every interaction. Server-side validation checks attempt timing and bounds, and quiz answers are graded server-side rather than trusting client-submitted answers.
        </p>
      </section>

      {/* Infrastructure Transparency */}
      <section className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#0F172A] m-0">
            5. Infrastructure Transparency
          </h2>
          <p className="m-0 text-sm text-[#475569]">
            Overview of core active production providers and optional or conditional integrations. Links lead to each provider&apos;s official security or privacy documentation.
          </p>
        </div>

        {/* Mobile stacked cards (zero horizontal scroll) */}
        <div className="md:hidden space-y-3">
          {INFRASTRUCTURE_PROVIDERS.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[14.5px] font-bold text-[#0F172A]">{p.name}</span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                    p.status === 'Active'
                      ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
                      : 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <div className="text-[13px] font-medium text-[#1E293B] leading-snug">{p.role}</div>
              <div className="text-[12.5px] text-[#475569] leading-relaxed">{p.notes}</div>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-0.5 text-[13px] text-[#1D4ED8] font-semibold underline hover:text-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
              >
                {p.linkLabel} ↗
              </a>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0]">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <caption className="sr-only">
              Gamiflow infrastructure providers, status, and official security documentation
            </caption>
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F172A]">
                <th scope="col" className="px-4 py-3 font-bold">Provider</th>
                <th scope="col" className="px-4 py-3 font-bold">Status</th>
                <th scope="col" className="px-4 py-3 font-bold">Purpose &amp; Scope</th>
                <th scope="col" className="px-4 py-3 font-bold">Official Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] bg-white">
              {INFRASTRUCTURE_PROVIDERS.map((p) => (
                <tr key={p.name}>
                  <td className="px-4 py-3.5 align-top font-semibold text-[#0F172A] whitespace-nowrap">
                    {p.name}
                  </td>
                  <td className="px-4 py-3.5 align-top whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                        p.status === 'Active'
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
                          : 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top text-[#475569] leading-relaxed">
                    <div className="font-medium text-[#1E293B]">{p.role}</div>
                    <div className="text-[12.5px] mt-0.5">{p.notes}</div>
                  </td>
                  <td className="px-4 py-3.5 align-top whitespace-nowrap">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1D4ED8] font-semibold underline hover:text-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                    >
                      {p.linkLabel} ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="m-0 text-[13px] leading-relaxed text-[#475569]">
          <strong>Important note on provider credentials:</strong> Any security audits, reports, or compliance programs published by the providers above apply solely to their respective infrastructure platforms and do <strong>not</strong> automatically extend to Gamiflow. Merchant-configured outbound webhooks deliver data only to public HTTPS endpoints selected by each merchant.
        </p>
      </section>

      {/* Compliance Guardrails & Security Inquiries */}
      <section className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#0F172A] m-0">
          6. Compliance Posture &amp; Security Inquiries
        </h2>
        <p className="m-0 text-[14px] leading-relaxed text-[#334155]">
          Gamiflow has not established its own independent ISO/IEC 27001, SOC 2, or GDPR certification. Nothing on this page should be interpreted as a certification claim, a guarantee of regulatory compliance, absolute security, or complete fraud prevention. Instead, Gamiflow documents the privacy-supporting and technical safeguards currently implemented inside the product.
        </p>
        <p className="m-0 text-[14px] leading-relaxed text-[#334155]">
          For security questionnaires, responsible vulnerability disclosures, or technical review questions, contact{' '}
          <a
            href="mailto:support@gamiflow.com?subject=Security%20%2F%20Vulnerability%20Inquiry"
            className="text-[#1D4ED8] font-semibold underline"
          >
            support@gamiflow.com
          </a>
          . You can also review our{' '}
          <Link href="/privacy" className="text-[#1D4ED8] font-semibold underline">
            Privacy Policy
          </Link>
          ,{' '}
          <Link href="/terms" className="text-[#1D4ED8] font-semibold underline">
            Terms &amp; Conditions
          </Link>
          , and{' '}
          <Link href="/support" className="text-[#1D4ED8] font-semibold underline">
            Support &amp; Documentation
          </Link>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
