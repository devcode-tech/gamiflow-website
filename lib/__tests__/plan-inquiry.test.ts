import assert from 'node:assert/strict'
import test from 'node:test'
import { getPlanInquiryHref } from '../plan-inquiry'

test('plan inquiry drafts carry the displayed plan and selected billing interval', () => {
  for (const plan of ['Starter', 'Growth & Café']) {
    for (const cycle of ['monthly', 'annual'] as const) {
      const href = new URL(getPlanInquiryHref(plan, cycle))
      assert.equal(href.protocol, 'mailto:')
      assert.equal(href.pathname, 'support@gamiflow.com')
      const interval = cycle === 'monthly' ? 'Monthly' : 'Annual'
      assert.equal(href.searchParams.get('subject'), `Gamiflow plan inquiry: ${plan} (${interval} billing)`)
    }
  }
})

test('plan text remains in the subject and cannot add email fields', () => {
  const href = new URL(getPlanInquiryHref('Growth\r\n&bcc=someone@example.invalid', 'annual'))
  assert.deepEqual([...href.searchParams.keys()], ['subject'])
  assert.doesNotMatch(href.searchParams.get('subject') ?? '', /[\r\n]/)
})
