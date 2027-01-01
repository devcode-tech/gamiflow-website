import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Security | Gamiflow',
  description:
    'Plain-language overview of the technical security controls implemented in Gamiflow.',
  alternates: { canonical: '/security' },
  openGraph: {
    title: 'Security | Gamiflow',
    description:
      'Plain-language overview of the technical security controls implemented in Gamiflow.',
    url: 'https://gamiflow.com/security',
  },
};

export default function SecurityPage() {
  return (
    <LegalPageShell
      eyebrow="Security Overview"
      title="How Gamiflow Protects Experiences"
      summary="Factual summary of the technical controls implemented in the Gamiflow platform and on this website’s interactive demos."
      activePath="/security"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Isolated Website Demos</h2>
        <p className="m-0">
          The 15 interactive demos on this website (under <code>/play/*</code> and in the catalog preview modal) are static client-side bundles served from sandboxed iframes with a strict <code>connect-src &apos;none&apos;</code> Content Security Policy. That policy blocks connection APIs such as fetch and WebSocket. Demo scripts and artwork load as website assets, and gameplay runs in the browser.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Origin-Locked Website Embeds</h2>
        <p className="m-0">
          When merchants embed live experiences using the <code>&lt;gamiflow-player&gt;</code> Web Component, the player renders in a cross-origin iframe with a default-deny framing policy (<code>frame-ancestors &apos;none&apos;</code>). Active website placements can authorize workspace-approved origins.
        </p>
        <p className="m-0">
          Host-page communication uses a verified <code>MessageChannel</code> handshake. Numeric scores, claim codes, client tokens, session IDs, and participant personal information do not cross the embed bridge.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Reward &amp; Visit-Code Protections</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Hashed codes:</strong> Reward claim codes and staff visit codes are normalized and hashed with SHA-256 for lookup and redemption checks.</li>
          <li><strong>Single-use redemption:</strong> Staff redemption uses workspace-scoped lookup, transactional locking, and optional location checks that reject codes issued for another activation.</li>
          <li><strong>Rate limiting:</strong> Sensitive staff redemption and public submission endpoints apply fail-closed rate limiting to help reduce brute-force lookup and automated abuse. Database-backed rate limits remain active independently of optional distributed rate limiting.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Merchant Account, Retention &amp; Export Controls</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Role-based permissions:</strong> Workspace permissions govern reward catalog changes, custom email sender configuration, and CSV exports.</li>
          <li><strong>CSV formula escaping:</strong> Exported CSV files escape formula-prefix characters to help protect spreadsheets opened by merchants.</li>
          <li><strong>Webhook safeguards:</strong> Outbound webhook destinations are validated for public HTTPS, and signing secrets are encrypted at rest.</li>
          <li><strong>Retention &amp; deletion safeguards:</strong> Plan-governed retention routines redact expired participant form submissions in place while preserving issued reward and duplicate-prevention keys. Scheduled workspace deletion applies a 30-day recovery window and blocks purge while unexpired issued rewards remain active.</li>
          <li><strong>Scheduled job protection:</strong> Background retention, media, webhook, and deletion cron endpoints require secret-based authorization and fail closed when unconfigured.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Participant Forms, Bot Protection &amp; Game Integrity</h2>
        <p className="m-0">
          Published participant forms validate against immutable published schemas and record explicit consent selections separately when configured. Built-in bot protection using Cloudflare Turnstile with server-side verification helps protect published participant form submissions (across hosted links, QR experiences, and authorized website embeds) and enabled reward-admission flows from automated abuse. These checks do not guarantee complete fraud prevention and do not prompt on every interaction. Server-side validation checks attempt timing and bounds, and quiz answers are graded server-side rather than trusting client-submitted answers.
        </p>
        <p className="m-0">
          No third-party security certifications (such as SOC 2 or ISO 27001) are claimed. For security inquiries, contact{' '}
          <a href="mailto:support@gamiflow.com" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
