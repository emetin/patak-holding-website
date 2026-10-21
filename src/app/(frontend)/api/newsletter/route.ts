import { getPayload } from 'payload'
import config from '@payload-config'
import { consumeRequestSlot } from '@/leasing/rateLimit'
import { getServerSideURL } from '@/utilities/getURL'

export const runtime = 'nodejs'
export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const previewOrigin = process.env.NODE_ENV === 'development' && origin === 'https://bookmark-alex-rules-kai.trycloudflare.com'
  if (origin && !previewOrigin && origin !== new URL(request.url).origin && origin !== getServerSideURL())
    return Response.json({ error: 'Request origin is not allowed.' }, { status: 403 })
  if (!request.headers.get('content-type')?.includes('application/json'))
    return Response.json({ error: 'Use a JSON request.' }, { status: 415 })
  let input: Record<string, unknown>
  try {
    const body = await request.text()
    if (body.length > 2000)
      return Response.json({ error: 'Request is too large.' }, { status: 413 })
    input = JSON.parse(body)
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : ''
  if (
    input.website ||
    input.consent !== true ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  )
    return Response.json(
      { error: 'Enter a valid email address and agree to receive updates.' },
      { status: 400 },
    )
  try {
    const payload = await getPayload({ config })
    const address = process.env.VERCEL
      ? request.headers.get('x-real-ip') || 'unknown'
      : 'local-development'
    if (!(await consumeRequestSlot(payload, `newsletter:${address}`)))
      return Response.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    const footer = await payload.findGlobal({ slug: 'footer' })
    if (footer.newsletter?.enabled === false)
      return Response.json(
        { error: 'Newsletter sign-ups are currently unavailable.' },
        { status: 403 },
      )
    const existing = await payload.find({
      collection: 'newsletter-subscribers',
      where: { email: { equals: email } },
      limit: 1,
    })
    if (!existing.docs.length) {
      try {
        await payload.create({
          collection: 'newsletter-subscribers',
          data: {
            email,
            status: 'subscribed',
            consentedAt: new Date().toISOString(),
            consentText:
              footer.newsletter?.consent ??
              'I agree to receive project news and updates by email. I can unsubscribe at any time.',
            source: 'Website footer',
          },
        })
      } catch (error) {
        const duplicate = await payload.find({
          collection: 'newsletter-subscribers',
          where: { email: { equals: email } },
          limit: 1,
        })
        if (!duplicate.docs.length) throw error
      }
    }
    return Response.json({ saved: true })
  } catch {
    return Response.json({ error: 'Unable to subscribe. Please try again later.' }, { status: 503 })
  }
}
