/**
 * Build-time zero-network transport stub for static Website playable demos.
 * Guarantees zero `fetch()` calls and zero live API strings inside demo bundles.
 */
function previewBlocked(name: string): never {
  throw new Error(`Preview demo isolation blocked live transport call: ${name}`)
}

export function startPublicGameAttempt(): Promise<never> {
  return Promise.reject(previewBlocked('startPublicGameAttempt'))
}

export function completePublicGameAttempt(): Promise<never> {
  return Promise.reject(previewBlocked('completePublicGameAttempt'))
}

export function fetchPublicQuizState(): Promise<never> {
  return Promise.reject(previewBlocked('fetchPublicQuizState'))
}

export function submitPublicQuizAnswer(): Promise<never> {
  return Promise.reject(previewBlocked('submitPublicQuizAnswer'))
}
