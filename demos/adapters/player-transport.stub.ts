import type { PlayerTransport } from '@gamiflow/engage-core'

export class TransportHttpError extends Error {
  readonly status: number
  readonly code?: string

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'TransportHttpError'
    this.status = status
    this.code = code
  }
}

export function createPreviewPlayerTransport(): PlayerTransport {
  const blocked = (op: string) =>
    Promise.reject(new Error(`Preview isolation blocked player transport operation: ${op}`))
  return {
    openPlacement: () => blocked('openPlacement'),
    bindVisitCode: () => blocked('bindVisitCode'),
    submitForm: () => blocked('submitForm'),
    startAttempt: () => blocked('startAttempt'),
    completeAttempt: () => blocked('completeAttempt'),
    getQuizState: () => blocked('getQuizState'),
    submitQuizAnswer: () => blocked('submitQuizAnswer'),
    evaluateReward: () => blocked('evaluateReward'),
    createRecoveryLink: async () => ({ path: '/engage/coupon/preview-demo#preview' }),
    emailCoupon: async () => ({ status: 'sent' }),
  }
}

export function createHttpPlayerTransport(): PlayerTransport {
  return createPreviewPlayerTransport()
}
