import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Gamiflow',
  description:
    'Product terms overview covering website visitors, merchant accounts, and interactive game experiences.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms & Conditions | Gamiflow',
    description:
      'Product terms overview covering website visitors, merchant accounts, and interactive game experiences.',
    url: 'https://gamiflow.com/terms',
  },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Terms & Conditions"
      title="Terms of Use Overview"
      summary="Plain-language overview of how this website, merchant workspaces, and participant-facing experiences are intended to be used."
      activePath="/terms"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Website &amp; Interactive Demos</h2>
        <p className="m-0">
          Gamiflow is the trading name used on this website. This site provides product information and a way to contact support. Pricing links that open email are inquiries about the selected plan and billing interval. The 15 interactive browser demos on this site (under <code>/play/*</code> and in the homepage catalog modal) use sample rewards only—playing a demo does not enter a sweepstakes, create an account, reserve inventory, or issue a redeemable coupon or discount.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Merchant Accounts &amp; Campaigns</h2>
        <p className="m-0">
          Merchants, agencies, and creators using Gamiflow are responsible for:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 m-0">
          <li>Keeping account details accurate, protecting sign-in credentials, and assigning appropriate workspace permissions.</li>
          <li>Providing lawful promotional rules, reward descriptions, redemption instructions, and consent language for any participant forms they enable.</li>
          <li>Honoring valid Gamiflow-managed vouchers issued through their campaigns and managing any external CSV coupon codes redeemed in their own store or checkout system.</li>
          <li>Using exported CSV participant data in accordance with applicable privacy and marketing laws.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Embedded Experiences, Touchpoints &amp; Acceptable Use</h2>
        <p className="m-0">
          Website embeds run inside cross-origin frames restricted to workspace-approved origins. Printed QR codes keep their placement links when a merchant changes the experience assigned to that placement. Users must not attempt to bypass embed origin controls, rate limits, bot protection checks, or reward allocation rules, or use Gamiflow to run unlawful or deceptive promotions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Game Participants</h2>
        <p className="m-0">
          Participants accessing a merchant&apos;s published experience interact with a promotion operated by that merchant. Reward eligibility follows the merchant&apos;s configured rules and available stock and is not unconditionally guaranteed on every visit. Claim expiration, redemption rules, and local availability are set by the merchant and enforced by the experience configuration. Screenshots of expired or already-redeemed codes are not valid proof of redemption.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Subscriptions, Renewal &amp; Cancellation</h2>
        <p className="m-0">
          Gamiflow offers monthly and annual paid subscription plans payable in advance. There is no free subscription plan and no free trial; visitors can explore our 15 interactive demos before subscribing. Plan inquiry links sent by email do not create an automated purchase contract or automatic renewal.
        </p>
        <p className="m-0">
          Subscription payments are generally non-refundable, without ordinary prorated refunds for unused periods. Cancellation prevents future renewals, and paid access generally continues through the end of the current paid billing period. Verified billing errors are reviewed, and mandatory statutory refund rights remain preserved. See our{' '}
          <Link href="/refund-policy" className="text-[#2563EB] font-semibold">
            Refund &amp; Cancellation Policy
          </Link>{' '}
          for full details.
        </p>
        <p className="m-0">
          This page provides a plain-language overview of how Gamiflow is intended to be used and does not constitute a complete subscription agreement. Additional commercial terms—including legal entity details, governing law, warranties, liability limits, intellectual property, termination, and data processing terms—apply as agreed when commercial subscriptions are offered.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">6. Related Policies &amp; Support</h2>
        <p className="m-0">
          Please review our <Link href="/privacy" className="text-[#2563EB] font-semibold">Privacy Policy</Link>,{' '}
          <Link href="/refund-policy" className="text-[#2563EB] font-semibold">Refund &amp; Cancellation Policy</Link>,{' '}
          <Link href="/security" className="text-[#2563EB] font-semibold">Security Overview</Link>, and{' '}
          <Link href="/support" className="text-[#2563EB] font-semibold">Support &amp; Documentation</Link> for details on how data and platform protections are implemented. For questions, email{' '}
          <a href="mailto:support@gamiflow.com" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
