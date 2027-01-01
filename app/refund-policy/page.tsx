import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Gamiflow',
  description:
    'Gamiflow subscription billing, cancellation, and refund policy covering monthly and annual paid plans.',
  alternates: { canonical: '/refund-policy' },
  openGraph: {
    title: 'Refund & Cancellation Policy | Gamiflow',
    description:
      'Gamiflow subscription billing, cancellation, and refund policy covering monthly and annual paid plans.',
    url: 'https://gamiflow.com/refund-policy',
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Refund & Cancellation Policy"
      title="Refund & Cancellation Policy"
      summary="Clear overview of billing, cancellations, renewals, and refund eligibility for Gamiflow monthly and annual paid subscriptions."
      activePath="/refund-policy"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">1. Paid Plans &amp; Pre-Purchase Demos</h2>
        <p className="m-0">
          Gamiflow is offered exclusively through paid monthly and annual subscription plans. There is no free subscription plan and no free trial period.
        </p>
        <p className="m-0">
          Before purchasing a plan, visitors can explore our 15 browser-only interactive game demos (under{' '}
          <Link href="/#game-preview" className="text-[#1D4ED8] font-semibold underline">
            Interactive Catalog
          </Link>
          ) to evaluate gameplay mechanics and formats using sample rewards only.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">2. Advance Billing</h2>
        <p className="m-0">
          Subscription fees are payable in advance for the selected monthly or annual billing period. Plan inquiry links on this website open an email draft and do not create an automated purchase, instant checkout, or automatic renewal.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">3. Generally Non-Refundable Payments</h2>
        <p className="m-0">
          Subscription payments are generally non-refundable. We do not offer ordinary prorated refunds or credits for unused portions of a billing period, mid-cycle cancellations, plan changes, or inactive workspaces.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">4. Cancellation &amp; Renewal</h2>
        <p className="m-0">
          To stop a future renewal, request cancellation before the start of your next billing period by emailing{' '}
          <a href="mailto:support@gamiflow.com?subject=Subscription%20Cancellation" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>
          . Cancellation prevents future renewals, and your paid access generally continues until the end of your current paid billing period.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">5. Billing Errors &amp; Statutory Rights</h2>
        <p className="m-0">
          If you believe a duplicate charge or billing error has occurred, contact{' '}
          <a href="mailto:support@gamiflow.com?subject=Billing%20Error%20Review" className="text-[#1D4ED8] font-semibold underline">
            support@gamiflow.com
          </a>{' '}
          with relevant invoice details so we can review and resolve verified billing errors.
        </p>
        <p className="m-0">
          Nothing in this policy limits or excludes any mandatory refund, cancellation, or consumer protection rights that apply to you under applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0F172A] m-0">6. Related Policies</h2>
        <p className="m-0">
          Please also review our{' '}
          <Link href="/terms" className="text-[#2563EB] font-semibold">
            Terms &amp; Conditions
          </Link>
          ,{' '}
          <Link href="/privacy" className="text-[#2563EB] font-semibold">
            Privacy Policy
          </Link>
          ,{' '}
          <Link href="/security" className="text-[#2563EB] font-semibold">
            Security Overview
          </Link>
          , and{' '}
          <Link href="/support" className="text-[#2563EB] font-semibold">
            Support &amp; Documentation
          </Link>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
