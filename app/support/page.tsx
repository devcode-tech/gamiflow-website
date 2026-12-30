import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Support & Product Documentation | Gamiflow',
  description:
    'Getting-started guide covering creating experiences, customizing games, connecting rewards, publishing via QR or embed, viewing results, and contacting Gamiflow support.',
  alternates: { canonical: '/support' },
  openGraph: {
    title: 'Support & Product Documentation | Gamiflow',
    description:
      'Getting-started guide covering creating experiences, customizing games, connecting rewards, publishing via QR or embed, viewing results, and contacting Gamiflow support.',
    url: 'https://gamiflow.com/support',
  },
};

export default function SupportPage() {
  return (
    <LegalPageShell
      eyebrow="Support & Documentation"
      title="Getting Started & Platform Guide"
      summary="Step-by-step documentation based on current Gamiflow platform workflows: creating an experience, customizing games and themes, connecting rewards, publishing touchpoints, viewing analytics, and reaching support."
      activePath="/support"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Creating an Experience (Six-Step Builder)</h2>
        <p className="m-0">
          In the Gamiflow Experience Builder (QA-verified workflow; subject to production promotion where applicable), each campaign moves through six guided steps:
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 m-0">
          <li><strong>Game:</strong> Browse entitled built-in formats across 6 collections (38 total in the portfolio; availability depends on plan and release scope) or choose a saved game from <strong>My Games</strong>, with inline preview.</li>
          <li><strong>Appearance:</strong> Apply your Workspace Brand Kit, a compatible Reusable Theme, and supported styling controls (options vary by format family).</li>
          <li><strong>Flow &amp; Forms:</strong> Attach a published form with a visible, required Email field and separate service consent and optional marketing opt-in. Before-play works in eligible flows; after-play is format-dependent (not universal across standalone Arcade, Skill, or Luck games).</li>
          <li><strong>Activations:</strong> Search and select eligible physical locations or digital channels and review live availability status.</li>
          <li><strong>Rewards:</strong> Choose applicable reward policy, shared or activation-specific offers, and eligible supply.</li>
          <li><strong>Review &amp; Publish:</strong> Save your draft, resolve any readiness issues shown, and publish. Participants keep seeing the last published version until you intentionally republish.</li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Customizing a Game &amp; Brand Styling</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Game Studio vs. Experience Builder:</strong> 18 reusable formats (Tap Reaction, Brand Quiz, and 16 Arcade formats) can be customized and saved in <strong>Game Studio</strong> (exact rules, objects, backdrops, effects, audio, and screen controls vary by format). Save your draft before editing in Studio, then return with your selected revision pinned. The remaining 20 formats are configured directly inside Experience Builder.</li>
          <li><strong>Brand Kit &amp; Reusable Themes:</strong> Maintain reusable logo, palette, and typography defaults in your Brand Kit and searchable Reusable Themes. Compatible packs support undo, remove-pack artwork, and restore-defaults controls without losing unrelated custom assets.</li>
          <li><strong>Assets &amp; Library:</strong> Built-in artwork packs and merchant uploads have separate storage treatment; uploaded media counts toward your workspace storage allowance and must remain compatible with player limits.</li>
          <li><strong>Form Builder fields:</strong> Build multi-column forms with validation and show/hide rules, then select the intended published version inside Experience Builder. Consent configuration helps organize participant choices and is not a blanket legal compliance guarantee.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Connecting Rewards &amp; Importing Coupon Codes</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Reusable reward types:</strong> Define percentage discounts, fixed discounts, free products, free services, gift vouchers, or custom prizes once and manage shared or activation-specific supply (no native cashback processing or automatic financial settlement).</li>
          <li><strong>Two fulfillment models:</strong> Use <strong>Gamiflow-managed vouchers</strong> (verified in person by authorized staff inside Gamiflow) or <strong>merchant-imported external coupons</strong> (CSV codes you already use in your store or online checkout). External imports are not a native POS integration and do not provide automatic external checkout reconciliation.</li>
          <li><strong>Allocation rules:</strong> Eligible options depend on the selected format — finish-based (everyone wins), verified target score (supported numeric-score formats), or chance-based rules derived from configured game settings. Controls keep supply within limits rather than guaranteeing winners or sales.</li>
          <li><strong>Reviewed coupon CSV imports:</strong> In the R8L QA-verified import workflow (pending production promotion), select the target Activation before uploading your CSV (no location/activation column). Review grouped matches, ambiguous names, or proposed new reward definitions, inspect skipped duplicates and invalid rows, and confirm before committing to inventory. Existing codes are checked across the workspace to prevent accidental re-imports.</li>
          <li><strong>Counter redemption:</strong> Authorized staff look up Gamiflow-managed claim references in <strong>Redemption</strong>, confirm issuing activation and status (ready, already redeemed, or expired), and record fulfillment in person to help prevent wrong-location or repeat redemptions.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Publishing via QR Codes, Links &amp; Website Embeds</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Activations &amp; permanent QR touchpoints:</strong> Physical venues and digital channels are organized as Activations. Printed QR codes and short permanent links remain usable across promotions when touchpoint identity is retained and active.</li>
          <li><strong>Custom player domains &amp; smart sharing:</strong> A branded player domain requires a paid add-on, DNS/TLS verification, and provider readiness. Platform-hosted smart share links fall back to the permanent link when a branded domain is unhealthy; direct branded links depend on DNS/TLS before reaching Gamiflow.</li>
          <li><strong>Website embeds:</strong> On eligible plans, add approved HTTPS origins in <strong>Workspace Settings → Sites</strong>, then paste the generated <code>&lt;gamiflow-player&gt;</code> embed snippet into your webpage. Embeds enforce cross-origin framing controls for non-authorized sites.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Viewing Results &amp; Exporting Data</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Analytics &amp; cadence:</strong> Review qualified views, gameplays, completions, issued rewards, and managed redemptions with Activation and Touchpoint context where supported. Reporting freshness (daily or eligible real-time) varies by plan. Gamiflow does not provide automatic external checkout revenue attribution.</li>
          <li><strong>Participants &amp; exports:</strong> Authorized roles can inspect participant journeys, admitted entry source (missing historical evidence appears as unknown), and export reports as CSV files within bounded request ranges (separate from workspace retention settings).</li>
          <li><strong>Retention controls:</strong> Configure per-experience submission retention (30, 90, 180, or 365 days, or unset) or trigger manual workspace anonymization.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">6. Workspace Onboarding &amp; Support</h2>
        <p className="m-0">
          Need help configuring an activation, embed origin, or coupon CSV import, or have a question about a plan? Email our support team directly at{' '}
          <a href="mailto:support@gamiflow.com" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>
          .
        </p>
        <p className="m-0">
          Existing workspace members can sign in at{' '}
          <a href="https://app.gamiflow.com/auth/login" className="text-[#1D4ED8] font-semibold underline">
            app.gamiflow.com/auth/login
          </a>.
          To create an account, register at{' '}
          <a href="https://app.gamiflow.com/auth/signup" className="text-[#1D4ED8] font-semibold underline">
            app.gamiflow.com/auth/signup
          </a>
          . Public recurring plan tiers and limits are listed on our{' '}
          <Link href="/#pricing" className="text-[#1D4ED8] font-semibold underline">
            Pricing section
          </Link>
          . Use a plan’s inquiry link to open an email draft with the plan and selected billing interval, or email support directly for general questions about plan availability and workspace access.
        </p>
      </section>
    </LegalPageShell>
  );
}
