import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Security | Gamiflow',
  description:
    'A concise overview of how Gamiflow protects merchant workspaces, participant experiences, rewards, and customer data.',
  alternates: { canonical: '/security' },
  openGraph: {
    title: 'Security | Gamiflow',
    description:
      'A concise overview of how Gamiflow protects merchant workspaces, participant experiences, rewards, and customer data.',
    url: 'https://gamiflow.com/security',
  },
};

interface SecurityCategory {
  readonly title: string;
  readonly description: string;
}

const SECURITY_CATEGORIES: ReadonlyArray<SecurityCategory> = [
  {
    title: 'Secure workspace access',
    description:
      'Role-based permissions keep each team isolated inside its own workspace, ensuring only authorized members can manage campaigns, rewards, sender settings, and exports.',
  },
  {
    title: 'Built-in bot protection',
    description:
      'Cloudflare Turnstile and server-side verification, alongside rate limiting on sensitive actions, help protect published forms and eligible reward flows from automated abuse without prompting on every interaction.',
  },
  {
    title: 'Participant privacy',
    description:
      'Experiences can run with no form at all, or use optional published forms that keep required service consent separate from marketing opt-in. Expired form submissions are redacted in place according to your plan’s retention window.',
  },
  {
    title: 'Reward integrity',
    description:
      'Managed vouchers support single-use staff verification with location checks to help prevent repeat or misdirected redemptions, while game scores and quiz outcomes are validated server-side. Imported external CSV coupon codes are redeemed in your own checkout.',
  },
  {
    title: 'Customer data controls',
    description:
      'Authorized owners and admins can export workspace-scoped CSV reports with spreadsheet-safe formatting. Scheduled workspace deletion provides a 30-day recovery window and safeguards unexpired issued rewards.',
  },
  {
    title: 'Secure distribution',
    description:
      'Website embeds run in isolated browser frames restricted to domains you approve, keeping participant details out of your host page. Permanent QR links, encrypted HTTPS webhooks, and our browser-only website demos follow the same separation principle.',
  },
];

export default function SecurityPage() {
  return (
    <LegalPageShell
      eyebrow="Security Overview"
      title="Security & Trust at Gamiflow"
      summary="How Gamiflow helps protect merchant workspaces, participant experiences, reward fulfillment, and customer data — written clearly for brands, agencies, and evaluation teams."
      activePath="/security"
    >
      {/* Six Customer-Facing Security Categories */}
      <section className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#0F172A] m-0">
            Platform Safeguards
          </h2>
          <p className="m-0 text-sm text-[#475569]">
            Practical protections built into workspace management, campaign publishing, gameplay, and reward fulfillment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SECURITY_CATEGORIES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8]"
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
                <h3 className="m-0 text-[15.5px] font-bold text-[#0F172A] leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="m-0 text-[13.5px] leading-relaxed text-[#475569]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Infrastructure & Privacy Transparency */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">
          Infrastructure &amp; Privacy Transparency
        </h2>
        <p className="m-0">
          Gamiflow runs on established third-party infrastructure for hosting, database storage, authentication, bot protection, and optional platform services such as email delivery and error monitoring. Full details on service providers, processing purposes, data retention, and privacy rights are maintained in our{' '}
          <Link href="/privacy" className="text-[#1D4ED8] font-semibold underline">
            Privacy Policy
          </Link>
          .
        </p>
        <p className="m-0 text-[14px] text-[#475569]">
          Independent security programs maintained by infrastructure providers apply only to their own services and do not serve as certifications for Gamiflow.
        </p>
      </section>

      {/* Neutral Certification Disclosure */}
      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">
          Compliance Posture
        </h2>
        <p className="m-0 text-[14.5px] leading-relaxed text-[#334155]">
          Gamiflow does not currently hold independent ISO/IEC 27001, SOC 2, or GDPR certification, and no safeguard guarantees complete fraud prevention or absolute security. This overview describes the product controls currently available to help teams run promotions responsibly.
        </p>
      </section>

      {/* Security & Procurement Inquiries */}
      <section className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="m-0 text-lg font-bold text-[#0F172A]">
            Security &amp; Procurement Inquiries
          </h2>
          <p className="m-0 text-[14px] leading-relaxed text-[#334155]">
            For security questions, vendor questionnaires, or responsible vulnerability reports, email{' '}
            <a
              href="mailto:support@gamiflow.com?subject=Security%20%26%20Procurement%20Inquiry"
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
        </div>
        <a
          href="mailto:support@gamiflow.com?subject=Security%20%26%20Procurement%20Inquiry"
          className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold px-4 py-2.5 no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          Email support
        </a>
      </section>
    </LegalPageShell>
  );
}
