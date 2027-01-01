import type { Metadata } from 'next';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy | Gamiflow',
  description:
    'How Gamiflow handles data for website visitors, merchant accounts, and game participants.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy | Gamiflow',
    description:
      'How Gamiflow handles data for website visitors, merchant accounts, and game participants.',
    url: 'https://gamiflow.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Privacy Policy"
      title="Privacy at Gamiflow"
      summary="How data is handled across three distinct flows: visitors browsing this website, merchants using the Gamiflow platform, and participants playing merchant-published experiences."
      activePath="/privacy"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Website Visitors</h2>
        <p className="m-0">
          You can browse this marketing website without an account. Plan and support inquiries use email. If you send an inquiry, Gamiflow receives your email address and the information you choose to include. Links to register or sign in open the separate Gamiflow application.
        </p>
        <p className="m-0">
          <strong>Interactive demos:</strong> The 15 isolated browser demos on this site (including Tap Reaction, Catch Drop, Brand Quiz, Lane Dash, Spin Wheel, Scratch Card, Mystery Box, Perfect Stack, Match Matrix, Flip Match, Guess Word, Product Finder, Poll &amp; Battle, Swipe It, and Advent Calendar) run locally inside your browser inside a sandboxed iframe with a strict <code>connect-src &apos;none&apos;</code> Content Security Policy. The demo loads its assets from this website and runs gameplay in your browser using sample rewards.
        </p>
        <p className="m-0">
          <strong>Website hosting and pricing:</strong> The website serves its fonts and artwork. The hosting service receives request details such as your IP address and browser user agent when serving pages or assets. Published pricing is read by the website server from private storage and included in the page sent to your browser.
        </p>
        <p className="m-0">
          <strong>Website analytics and performance:</strong> In production on <code>gamiflow.com</code>, this website uses Vercel Web Analytics and Vercel Speed Insights to collect aggregate page-view counts and Web Vitals performance metrics (such as load speed and layout stability). These tools do not set advertising cookies, run session replay, collect form inputs, or track visitors across other websites. Custom events are not collected, and isolated demo iframes enforce <code>connect-src &apos;none&apos;</code> so no analytics beacons are sent from inside demo gameplay. Local development and Preview deployments do not load these analytics scripts.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Merchant Accounts</h2>
        <p className="m-0">
          Businesses and teams who create a Gamiflow workspace provide account and workspace details needed to operate the platform, such as:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li>Account email address, display name, and optional avatar.</li>
          <li>Workspace membership, roles, and configuration settings.</li>
          <li>Experience designs, custom media uploads, coupon/reward inventories, and optional webhook endpoints.</li>
          <li>Optional custom email sender details where enabled on the workspace plan.</li>
        </ul>
        <p className="m-0">
          Workspace owners and admins can export campaign funnel, submission, and reward reports as CSV files (scoped to their workspace, up to 10,000 rows per export and 90 days per request). Profile display name and avatar can be updated inside the app.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Game Participants</h2>
        <p className="m-0">
          When a participant opens a merchant&apos;s QR code, direct link, or website embed, the merchant controls whether any form is displayed. Experiences can be published with no form step at all.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Optional form data:</strong> When a merchant enables a before-play or after-play form, participants submit the fields configured by that merchant, along with service or marketing consent selections when configured.</li>
          <li><strong>Gameplay &amp; session data:</strong> A pseudonymous per-browser token (hashed server-side) tracks session continuity, game attempts, and scores without requiring a participant login.</li>
          <li><strong>Rewards &amp; redemption:</strong> Issued claim codes and optional staff redemption notes record whether a reward has been granted, expired, or redeemed.</li>
          <li><strong>Optional reward email:</strong> Where reward email delivery is enabled, a participant&apos;s email address may be collected to deliver their reward link or code.</li>
        </ul>
        <p className="m-0">
          Because merchants choose what fields to request and how to use exported CSV data, participants should also review the privacy notice provided by the merchant running the promotion.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Retention &amp; Anonymization Controls</h2>
        <p className="m-0">
          Gamiflow supports configurable per-experience retention policies (30, 90, 180, or 365 days, or unset) and an anonymization routine that scrubs expired participant form submission data. Workspaces also include a manual anonymization control for write-permitted roles. Exported CSV files are no longer governed by in-product retention controls once downloaded by a merchant.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Infrastructure &amp; Optional Integrations</h2>
        <p className="m-0">
          The Gamiflow application uses core hosting, database, and authentication infrastructure to run workspaces, store campaign data, and serve public games. Optional features—such as bot protection on participant forms, transactional/reward email delivery, error monitoring, and merchant-configured outbound webhooks—may process data when enabled.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">6. Contact for Privacy &amp; Support</h2>
        <p className="m-0">
          For privacy questions or requests, email{' '}
          <a href="mailto:support@gamiflow.com" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>
          . For participant data collected inside a merchant&apos;s published experience, please also contact the merchant operating that promotion.
        </p>
      </section>
    </LegalPageShell>
  );
}
