import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import {
  createVercelPrivateBlobStore,
  getConfiguredRevalidationConfig,
} from '@/lib/pricing-blob-client'
import {
  createPricingRevalidationHandler,
  MAX_REVALIDATION_BODY_BYTES,
} from '@/lib/pricing-revalidation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

let cachedHandlerKey: string | null = null
let cachedHandler: ReturnType<typeof createPricingRevalidationHandler> | null = null

function getHandler() {
  const config = getConfiguredRevalidationConfig()
  if (!config) return null
  const key = `${config.storeId}:${config.environment}`
  if (!cachedHandler || cachedHandlerKey !== key) {
    const store = createVercelPrivateBlobStore(config.token)
    cachedHandlerKey = key
    cachedHandler = createPricingRevalidationHandler({
      store,
      environment: config.environment,
      revalidateSecret: config.revalidateSecret,
      revalidatePricingCache: () => {
        revalidateTag('pricing-snapshot')
        revalidatePath('/', 'page')
      },
    })
  }
  return cachedHandler
}

export async function POST(request: Request) {
  const handler = getHandler()
  if (!handler) {
    return NextResponse.json(
      { ok: false, code: 'PRICING_REVALIDATION_UNCONFIGURED' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0')
  if (Number.isFinite(contentLength) && contentLength > MAX_REVALIDATION_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, code: 'PAYLOAD_TOO_LARGE' },
      { status: 413, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const rawBody = await request.text()
  const forwardedFor = request.headers.get('x-forwarded-for')
  const clientIp = forwardedFor ? forwardedFor.split(',')[0]?.trim() ?? null : null

  try {
    const result = await handler({
      rawBody,
      headers: {
        timestamp: request.headers.get('x-gamiflow-timestamp'),
        nonce: request.headers.get('x-gamiflow-nonce'),
        signature: request.headers.get('x-gamiflow-signature'),
        clientIp,
      },
    })
    return NextResponse.json(result.body, {
      status: result.status,
      headers: result.headers,
    })
  } catch {
    return NextResponse.json(
      { ok: false, code: 'REVALIDATION_ERROR' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
