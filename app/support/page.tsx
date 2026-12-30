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
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Creating an Experience</h2>
        <p className="m-0">
          In the Gamiflow Experience Builder, each campaign progresses through structured steps from format selection to immutable publication:
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 m-0">
          <li><strong>Select a format:</strong> Choose from 38 selectable formats across 6 collections (Luck &amp; Rewards, Arcade &amp; Reflex, Puzzles &amp; Memory, Quizzes &amp; Discovery, Interactive Experiences, and Seasonal &amp; Social), or pick a Saved Game from <strong>My Games</strong>.</li>
          <li><strong>Configure Flow &amp; Forms:</strong> Attach an optional published form before play on any format, or after play on supported formats (Tap Reaction, Brand Quiz, Personality Test, Product Finder, Swipe It, Poll &amp; Battle, Advent Calendar, and Social &amp; Contest Hub). Attached forms must be published and include a visible, required Email field, with service consent and optional marketing consent tracked separately.</li>
          <li><strong>Review &amp; Publish:</strong> Save your draft and click <strong>Activate changes</strong> to validate forms, rewards, appearance, and routing into an immutable published version while keeping future draft edits isolated.</li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Customizing a Game &amp; Brand Styling</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Game Studio vs. Experience Builder:</strong> 18 formats (Tap Reaction, Brand Quiz, and 16 Arcade formats) can be customized and saved as reusable presets in <strong>Game Studio</strong> (covering rules, objects, backdrops, surface, effects, audio, and 8 participant screen states). The remaining 20 formats are configured directly inside Experience Builder.</li>
          <li><strong>Brand Kit &amp; Reusable Themes:</strong> Define workspace-level brand colors and logos in your Brand Kit or save Reusable Themes with light and dark palettes, typography, and display surface modes (Open, Subtle, Framed, or Transparent for authorized website embeds).</li>
          <li><strong>Assets &amp; Library:</strong> Upload workspace logos, backdrops, and sprites (counted toward your plan&apos;s storage limit), or use built-in Gamiflow Theme Packs at <strong>0 MB</strong> storage quota.</li>
          <li><strong>Form Builder fields:</strong> Build multi-column forms with 10-operator show/hide rules (<code>equals</code>, <code>not_equals</code>, <code>contains</code>, <code>not_contains</code>, <code>checked</code>, <code>not_checked</code>, <code>greater_than</code>, <code>less_than</code>, <code>is_empty</code>, and <code>is_not_empty</code>). Supported inputs include text, email, phone, URL, number, postal, long text, rich text, dropdown, radio, checkbox, multi-select, date/time, terms, signature, color, and separators (file upload, star rating, and range sliders are excluded).</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Connecting Rewards &amp; Importing Coupon Codes</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Reward modes:</strong> Use <strong>Gamiflow-managed vouchers</strong> (generated automatically and redeemed by staff at your counter) or <strong>Imported POS / checkout codes</strong> (distributed from your uploaded CSV batches for redemption in your online checkout or POS).</li>
          <li><strong>Allocation rules:</strong> Configure <strong>Everyone wins</strong>, <strong>Target score</strong> (on supported numeric-score games), or <strong>Random chance</strong> (on luck formats such as Spin Wheel, Slot Machine, Roll Dice, Spin Bottle, and Lucky Number, where odds derive mathematically from your configured sectors, reels, faces, or rules).</li>
          <li><strong>Bulk CSV import workflow:</strong> Open <strong>Rewards → Import</strong> and select the target <strong>Activation</strong>. For a single Imported POS reward, upload a CSV with a <code>code</code> header and select the reward; for multiple rewards, include <code>reward</code> and <code>code</code> headers (plus optional <code>expires_at</code>) without a <code>location</code> column—all codes import into the selected Activation. Duplicate codes within the file or already in workspace inventory are skipped automatically while valid unique codes commit atomically.</li>
          <li><strong>Counter redemption:</strong> Staff verify Gamiflow-managed claim codes in <strong>Redemption</strong> using SHA-256 hashed lookup, single-use transactional locking, and activation checks that prevent redemptions at the wrong location.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Publishing via QR Codes, Links &amp; Website Embeds</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Activations &amp; permanent QR touchpoints:</strong> Each physical or digital Activation holds one live Experience. Printed QR codes and permanent links keep their placement identity when you swap the live Experience, updating new participant sessions without reprinting signage.</li>
          <li><strong>Custom player domains:</strong> Workspaces on eligible plans can configure a branded subdomain (for example, <code>play.yourbrand.com</code>) in <strong>Workspace Settings → Domains</strong> with guided DNS and HTTPS verification alongside Gamiflow&apos;s fallback share links.</li>
          <li><strong>Website embeds:</strong> Add approved HTTPS origins in <strong>Workspace Settings → Sites</strong>, then paste the generated <code>&lt;gamiflow-player&gt;</code> Web Component snippet into your webpage. Embeds enforce strict cross-origin framing controls (<code>frame-ancestors &apos;none&apos;</code> for non-authorized origins).</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Viewing Results &amp; Exporting Data</h2>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Analytics &amp; cadence:</strong> Track qualified views, gameplays, completions, and reward redemptions filtered by Activation, Touchpoint, or date range. Analytics update on a daily or real-time cadence depending on your workspace plan.</li>
          <li><strong>Participants &amp; CSV exports:</strong> Owners and admins can inspect participant journeys and export funnel, submission, and reward reports as CSV files (up to 10,000 rows and 90 days per request, with automatic formula-prefix escaping for spreadsheet safety).</li>
          <li><strong>Retention controls:</strong> Configure per-experience participant submission retention (30, 90, 180, or 365 days, or unset) or trigger manual workspace anonymization.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">6. Workspace Onboarding &amp; Support</h2>
        <p className="m-0">
          Need help configuring an activation, embed origin, coupon CSV import, or plan onboarding? Email our support team directly at{' '}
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
          or register an account at{' '}
          <a href="https://app.gamiflow.com/auth/signup" className="text-[#1D4ED8] font-semibold underline">
            app.gamiflow.com/auth/signup
          </a>
          . Public recurring plan tiers and limits are listed on our{' '}
          <Link href="/#pricing" className="text-[#1D4ED8] font-semibold underline">
            Pricing section
          </Link>
          ; paid workspaces are currently provisioned through guided onboarding rather than self-serve card checkout on this website.
        </p>
      </section>
    </LegalPageShell>
  );
}
