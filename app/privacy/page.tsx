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
          <strong>Website hosting and pricing:</strong> This website bundles its typography at build time (<code>Plus Jakarta Sans</code>) rather than making live requests to external font CDNs. The hosting service (Vercel) receives standard request details such as your IP address and browser user agent when serving pages or assets. Published pricing is read by the website server from private storage and included in the page sent to your browser.
        </p>
        <p className="m-0">
          <strong>Website analytics and performance:</strong> When deployed and enabled in production on <code>gamiflow.com</code>, this website integrates Vercel Web Analytics and Vercel Speed Insights to collect aggregate page-view counts and Web Vitals performance metrics (such as load speed and layout stability). These tools do not set advertising cookies, run session replay, collect form inputs, or track visitors across other websites. Custom events are not collected, and isolated demo iframes enforce <code>connect-src &apos;none&apos;</code> so no analytics beacons are sent from inside demo gameplay. Local development and Preview deployments do not load these scripts.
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
          When a participant opens a merchant&apos;s QR code, direct link, or website embed, the merchant controls whether any form is displayed. Experiences can be published with no form step at all, in which case no form fields are collected (though pseudonymous session tracking and gameplay validation still apply).
        </p>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Optional form data:</strong> When a merchant enables a before-play or after-play form, participants submit the fields configured by that merchant, along with service or marketing consent selections when configured.</li>
          <li><strong>Bot &amp; abuse protection (Cloudflare Turnstile):</strong> Published participant form submissions (across hosted links, QR experiences, and authorized website embeds) and enabled reward-admission security checks use Cloudflare Turnstile with server-side verification to help reduce automated abuse. During verification, Cloudflare may process technical request data such as your IP address, browser signals, and the verification token to validate the hostname, action, and session binding. These checks do not guarantee complete fraud prevention and do not prompt on every interaction.</li>
          <li><strong>Gameplay &amp; session data:</strong> A pseudonymous per-browser token (hashed server-side) tracks session continuity, game attempts, and scores without requiring a participant login.</li>
          <li><strong>Rewards &amp; redemption:</strong> Issued claim codes and optional staff redemption notes record whether a Gamiflow-managed reward has been granted, expired, or redeemed. External CSV coupon codes imported by a merchant are redeemed inside the merchant&apos;s own store or checkout system, outside Gamiflow&apos;s redemption ledger.</li>
          <li><strong>Optional reward email:</strong> Where reward email delivery is enabled, a participant&apos;s email address may be collected to deliver their reward link or code. Delivery audit records retain a SHA-256 recipient digest rather than the raw email address, and raw contact emails are cleared when their applicable retention period expires.</li>
        </ul>
        <p className="m-0">
          Because merchants choose what fields to request and how to use exported CSV data, participants should also review the privacy notice provided by the merchant running the promotion.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Retention, De-Identification &amp; Deletion</h2>
        <p className="m-0">
          Retention durations for participant submissions, gameplay records, and analytics are governed by the workspace&apos;s commercial plan terms rather than a single universal period. Moving to a plan with shorter retention does not silently shorten previously purchased historical retention terms. Where an existing immutable experience version includes a stricter per-experience retention setting, the shorter deadline applies.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>In-place redaction (not full anonymization):</strong> Expired participant form submissions are redacted in place (de-identified / pseudonymized), clearing submitted form field values and consent payloads. Linkable identifiers (such as session and submission IDs), reward allocations, redemptions, and duplicate-prevention keys remain preserved so Gamiflow can honor issued coupons and prevent replay abuse. Redacted records are not claimed to be fully anonymous. Workspaces also include a manual redaction control for write-permitted roles.</li>
          <li><strong>Gameplay, email contacts &amp; analytics:</strong> Raw coupon delivery email addresses are cleared upon expiry (delivery records retain only a SHA-256 digest). Raw gameplay detail rows and metadata are pruned after gameplay retention while slimmed timestamped records and daily rollups remain within analytics retention. Authoritative luck-game attempts remain immutable for audit integrity.</li>
          <li><strong>Preserved records &amp; CSV exports:</strong> Valid issued rewards, redemption records, commercial subscription records, and platform audit logs are preserved independently of participant or gameplay expiry. Exported CSV files are no longer governed by in-product retention controls once downloaded by a merchant.</li>
          <li><strong>Workspace deletion &amp; backups:</strong> Scheduled workspace or organization deletion uses immediate suspension and a 30-day recovery window, and is blocked while unexpired issued rewards remain active. Provider-managed database backups age out according to the hosting provider&apos;s backup schedule rather than being purged immediately when a row is redacted or deleted.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Infrastructure &amp; Service Providers</h2>
        <p className="m-0">
          Gamiflow relies on third-party infrastructure providers to operate the marketing website and application platform. Depending on deployment configuration and enabled features, these include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li><strong>Vercel:</strong> Hosting for the marketing website and application, private pricing snapshot storage, scheduled maintenance jobs, and optional production Web Analytics / Speed Insights when enabled.</li>
          <li><strong>Supabase:</strong> Managed PostgreSQL database, authentication, and uploaded asset storage.</li>
          <li><strong>Cloudflare Turnstile:</strong> Built-in bot and abuse verification for published participant forms and enabled reward-admission flows.</li>
          <li><strong>Resend:</strong> Transactional and reward email delivery where enabled (including optional verified merchant sender domains on eligible plans).</li>
          <li><strong>Upstash Redis:</strong> Distributed rate limiting where configured in Production (database-backed rate limits remain active independently).</li>
          <li><strong>Sentry:</strong> Application error monitoring where configured in Production (configured with privacy sanitization and session replay disabled).</li>
          <li><strong>Merchant-configured webhooks:</strong> Outbound event deliveries sent only to public HTTPS endpoints configured by the merchant.</li>
        </ul>
        <p className="m-0">
          A formal customer-facing subprocessor list detailing hosting regions, transfer mechanisms, and change-notice practices will be published alongside our commercial data processing documentation.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">6. Responsibilities, Rights &amp; Contact</h2>
        <p className="m-0">
          <strong>Merchant vs. Gamiflow roles:</strong> For merchant-operated campaigns, the merchant determines what participant fields, promotional rules, rewards, and consent language to present, and how to use exported CSV data. Gamiflow provides the platform infrastructure that processes that campaign data on the merchant&apos;s behalf.
        </p>
        <p className="m-0">
          <strong>Privacy requests:</strong> Depending on applicable law, individuals may request access to, correction of, export of, or deletion/redaction of personal data. For participant data collected inside a merchant&apos;s published experience, please contact the merchant operating that promotion first. For platform-level privacy questions or requests, email{' '}
          <a href="mailto:support@gamiflow.com" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>
          . Requests are subject to identity verification and preserved integrity records (such as active issued rewards and redemption audit logs).
        </p>
        <p className="m-0 text-sm text-[#475569]">
          This page summarizes current implemented data-handling behavior and does not represent a formal compliance certification or executed Data Processing Agreement.
        </p>
      </section>
    </LegalPageShell>
  );
}
