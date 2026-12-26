import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Support & Product Documentation | Gamiflow',
  description:
    'Onboarding workflow, supported formats, Form Builder compatibility, QR/embed distribution, reward redemption, and support contact for Gamiflow.',
  alternates: { canonical: '/support' },
  openGraph: {
    title: 'Support & Product Documentation | Gamiflow',
    description:
      'Onboarding workflow, supported formats, Form Builder compatibility, QR/embed distribution, reward redemption, and support contact for Gamiflow.',
    url: 'https://gamiflow.com/support',
  },
};

export default function SupportPage() {
  return (
    <LegalPageShell
      eyebrow="Support & Documentation"
      title="Getting Started & Platform Reference"
      summary="Factual guide to creating experiences, configuring optional forms and rewards, distributing across QR/links/embeds, and contacting Gamiflow support."
      activePath="/support"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Support &amp; Workspace Onboarding</h2>
        <p className="m-0">
          Need help configuring an activation, custom embed origin, coupon CSV import, or workspace license access? Contact our team at{' '}
          <a href="mailto:support@gamiflow.com" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>
          .
        </p>
        <p className="m-0">
          Existing workspace members can sign in at{' '}
          <a href="https://app.gamiflow.com/auth/login" className="text-[#1D4ED8] font-semibold underline">
            app.gamiflow.com/auth/login
          </a>{' '}
          or create an account at{' '}
          <a href="https://app.gamiflow.com/auth/signup" className="text-[#1D4ED8] font-semibold underline">
            app.gamiflow.com/auth/signup
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Core Authoring Workflow</h2>
        <ol className="list-decimal pl-5 space-y-1.5 m-0">
          <li><strong>Choose or customize a format:</strong> Pick from 38 selectable formats across 6 collections — 18 customizable as reusable presets inside Game Studio plus 20 additional formats configured directly in Experience Builder.</li>
          <li><strong>Apply Brand Kit &amp; Themes:</strong> Configure light/dark palettes, typography, button styles, and reusable visual themes without breaking published campaigns.</li>
          <li><strong>Attach optional participant forms:</strong> Add published, version-pinned forms before play on any format, or after play on supported formats (Tap Reaction, Brand Quiz, Personality Test, Product Finder, Swipe It, Poll &amp; Battle, Advent Calendar, and Social &amp; Contest Hub).</li>
          <li><strong>Assign locations &amp; touchpoints:</strong> Map each branch or channel to one active Experience so permanent QR codes, direct links, and origin-locked website embeds update automatically.</li>
          <li><strong>Configure rewards &amp; verify at counter:</strong> Pair imported POS coupon CSV batches or Gamiflow-managed vouchers per branch and redeem single-use claim codes with branch validation.</li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Form Builder Supported Fields &amp; Logic</h2>
        <p className="m-0">
          Gamiflow&apos;s reusable Form Builder supports multi-column layouts, client and server validation, immutable published snapshots, and 10-operator show/hide conditional rules (<code>equals</code>, <code>not_equals</code>, <code>contains</code>, <code>not_contains</code>, <code>checked</code>, <code>not_checked</code>, <code>greater_than</code>, <code>less_than</code>, <code>is_empty</code>, and <code>is_not_empty</code>).
        </p>
        <p className="m-0">
          Supported field types include text, email, phone, URL, number, postal, long text, rich text, dropdown, radio, checkbox, multi-select, date/time, terms, signature, color, and separators. File upload, star rating, and range slider inputs are intentionally disabled in Engage forms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Licensing &amp; Commercial Availability</h2>
        <p className="m-0">
          Published public plans are shown on the <Link href="/#pricing" className="text-[#1D4ED8] font-semibold">Pricing section</Link> when active. Self-serve card checkout is not operated directly on this marketing site; paid workspaces are activated through direct onboarding or verified AppSumo license redemption inside the application.
        </p>
      </section>
    </LegalPageShell>
  );
}
