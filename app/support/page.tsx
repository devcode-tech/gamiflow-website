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
          In the Gamiflow Experience Builder, each campaign moves through six guided steps:
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 m-0">
          <li><strong>Game:</strong> Browse available formats across 6 collections (38 total in the catalog; availability depends on your plan) or choose a saved game from <strong>My Games</strong>, with inline preview.</li>
          <li><strong>Appearance:</strong> Apply your Workspace Brand Kit, a compatible Reusable Theme, and supported styling controls (options vary by format).</li>
          <li><strong>Flow &amp; Forms:</strong> Attach a published form with a visible, required Email field and separate service consent and optional marketing opt-in. Before-play works in eligible flows; after-play depends on the selected game (not available on standalone Arcade, Skill, or Luck games).</li>
          <li><strong>Activations:</strong> Search and select participating physical locations or digital channels and check availability.</li>
          <li><strong>Rewards:</strong> Choose your reward policy, shared or location-specific offers, and supply.</li>
          <li><strong>Review &amp; Publish:</strong> Save your draft, resolve any readiness checks shown, and publish. Participants continue seeing the current live version until you republish.</li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Customizing a Game &amp; Brand Styling</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Game Studio vs. Experience Builder:</strong> 18 reusable formats (Tap Reaction, Brand Quiz, and 16 Arcade formats) can be customized and saved in <strong>Game Studio</strong> (exact rules, artwork, effects, audio, and screen controls vary by format). Save your draft before editing in Studio, then return with your saved version selected. The remaining 20 formats are configured directly inside Experience Builder.</li>
          <li><strong>Brand Kit &amp; Reusable Themes:</strong> Maintain reusable logo, palette, and typography defaults in your Brand Kit and searchable Reusable Themes. Compatible packs support undo, remove-pack artwork, and restore-defaults controls without losing unrelated custom assets.</li>
          <li><strong>Assets &amp; Library:</strong> Built-in artwork packs and your own uploads count separately toward storage; uploaded media counts toward your plan&apos;s storage limit.</li>
          <li><strong>Form Builder fields:</strong> Build multi-column forms with validation and show/hide rules, then select the published version you want to use inside Experience Builder.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Connecting Rewards &amp; Importing Coupon Codes</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Reusable reward types:</strong> Define percentage discounts, fixed discounts, free products, free services, gift vouchers, or custom prizes once and manage shared or location-specific supply.</li>
          <li><strong>Two fulfillment models:</strong> Use <strong>Gamiflow-managed vouchers</strong> (verified in person by authorized staff inside Gamiflow) or <strong>imported external coupons</strong> (CSV codes used in your own store or checkout). External coupons are redeemed in your originating system and are not automatically synced or reconciled.</li>
          <li><strong>Allocation rules:</strong> Eligible options depend on the selected format — finish-based (everyone wins), verified target score (supported score-based games), or chance-based rules derived from configured game settings.</li>
          <li><strong>Reviewed coupon CSV imports:</strong> Select the target location before uploading your CSV (no location column needed). Review matched offers, ambiguous names, or new reward proposals, check skipped duplicates and flagged rows, and confirm before adding codes to inventory.</li>
          <li><strong>Counter redemption:</strong> Authorized staff look up Gamiflow-managed claim codes in <strong>Redemption</strong>, confirm the issuing location and status (ready, already redeemed, or expired), and record fulfillment in person to help prevent wrong-location or repeat redemptions.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Publishing via QR Codes, Links &amp; Website Embeds</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Activations &amp; permanent QR touchpoints:</strong> Stores, venues, and digital channels are organized as Activations. Printed QR codes and short permanent links keep working across promotions while active.</li>
          <li><strong>Custom player domains &amp; smart sharing:</strong> A branded player domain requires a paid add-on and DNS verification. Ask support about eligibility and availability. Smart share links fall back to the permanent link if a branded domain is unavailable.</li>
          <li><strong>Website embeds:</strong> On eligible plans, add approved HTTPS sites in <strong>Workspace Settings → Sites</strong>, then paste the generated embed snippet into your webpage.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Viewing Results &amp; Exporting Data</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Analytics &amp; cadence:</strong> Review views, plays, completions, issued rewards, and managed redemptions by location and touchpoint where supported. Refresh cadence (daily or real-time) varies by plan.</li>
          <li><strong>Participants &amp; exports:</strong> Authorized roles can inspect participant journeys, see where entries came from when available, and export CSV reports within plan and request limits (separate from data retention settings).</li>
          <li><strong>Retention controls:</strong> Retention periods for participant submissions, gameplay records, and analytics follow your workspace&apos;s published plan terms (and any stricter setting preserved on an existing experience version). Expired participant form submissions are redacted in place (de-identified), while issued rewards and duplicate-prevention records remain preserved. Authorized roles can also run manual redaction for expired submissions.</li>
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

      <section className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-[#0F172A] m-0">Meet the founders</h2>
          <p className="m-0 text-[15px] leading-relaxed text-[#334155]">
            Gamiflow is an independently built customer engagement platform founded by Vimal and Prem.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-sm font-bold text-[#1D4ED8]"
            >
              V
            </span>
            <div>
              <p className="m-0 text-[15px] font-bold text-[#0F172A] leading-snug">Vimal</p>
              <p className="m-0 text-[13px] text-[#475569] leading-snug">Co-founder</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-sm font-bold text-[#1D4ED8]"
            >
              P
            </span>
            <div>
              <p className="m-0 text-[15px] font-bold text-[#0F172A] leading-snug">Prem</p>
              <p className="m-0 text-[13px] text-[#475569] leading-snug">Co-founder</p>
            </div>
          </div>
        </div>
      </section>
    </LegalPageShell>
  );
}
