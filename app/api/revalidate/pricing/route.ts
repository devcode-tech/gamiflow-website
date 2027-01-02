import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import {
  createVercelPrivateBlobStore,
  resolveRevalidationConfig,
} from '@/lib/pricing-blob-client'
import {
  createPricingRevalidationHandler,
  MAX_REVALIDATION_BODY_BYTES,
} from '@/lib/pricing-revalidation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

let cachedHandlerKey: string | null = null
let cachedHandler: ReturnType<typeof createPricingRevalidationHandler> | null = null

function resolveHandler() {
  const resolution = resolveRevalidationConfig()
  if (resolution.status === 'unconfigured_prelaunch') {
    return { status: 'unconfigured' as const }
  }
  if (resolution.status === 'invalid') {
    return { status: 'invalid' as const }
  }
  const { config } = resolution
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
        revalidatePath('/pricing', 'page')
      },
    })
  }
  return { status: 'ready' as const, handler: cachedHandler }
}

export async function POST(request: Request) {
  const resolved = resolveHandler()
  if (resolved.status === 'unconfigured') {
    return NextResponse.json(
      { ok: false, code: 'PRICING_REVALIDATION_UNCONFIGURED' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }
  if (resolved.status === 'invalid') {
    return NextResponse.json(
      { ok: false, code: 'PRICING_CONFIG_INVALID' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }
  const handler = resolved.handler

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
