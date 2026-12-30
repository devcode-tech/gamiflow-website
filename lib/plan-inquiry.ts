export function getPlanInquiryHref(planName: string, cycle: 'monthly' | 'annual'): string {
  const name = planName.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()
  const interval = cycle === 'monthly' ? 'Monthly' : 'Annual'
  const query = new URLSearchParams({ subject: `Gamiflow plan inquiry: ${name} (${interval} billing)` })
  return `mailto:support@gamiflow.com?${query.toString().replace(/\+/g, '%20')}`
}
