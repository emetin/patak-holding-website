import { getPayload, type Payload } from 'payload'
import config from '@payload-config'
import { createHash, randomUUID } from 'node:crypto'
import { after } from 'next/server'
import { validateLeasingInput } from '@/leasing/validation'
import { consumeRequestSlot } from '@/leasing/rateLimit'
import { notifyLeasing, mailConfigured } from '@/leasing/notifications'
import { getServerSideURL } from '@/utilities/getURL'

export const runtime = 'nodejs'
export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const allowedOrigins = [new URL(request.url).origin, new URL(getServerSideURL()).origin]
  if (process.env.VERCEL_URL) allowedOrigins.push(`https://${process.env.VERCEL_URL}`)
  if (process.env.NODE_ENV === 'development') {
    allowedOrigins.push(`http://127.0.0.1:${new URL(request.url).port || '3000'}`)
    allowedOrigins.push('https://bookmark-alex-rules-kai.trycloudflare.com')
  }
  if (origin && !allowedOrigins.includes(origin))
    return Response.json({ error: 'Request origin is not allowed.' }, { status: 403 })
  if (!request.headers.get('content-type')?.includes('application/json'))
    return Response.json({ error: 'Use a JSON request.' }, { status: 415 })
  let input
  try {
    const body = await request.text()
    if (body.length > 10000)
      return Response.json({ error: 'Request is too large.' }, { status: 413 })
    input = validateLeasingInput(JSON.parse(body))
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof SyntaxError
            ? 'Invalid JSON request.'
            : error instanceof Error
              ? error.message
              : 'Invalid form.',
      },
      { status: 400 },
    )
  }
  let payload: Payload
  try {
    payload = await getPayload({ config })
  } catch {
    return Response.json(
      { error: 'Unable to save your request. Please try again or call our team.' },
      { status: 503 },
    )
  }
  const { idempotencyKey, ...fields } = input
  const hash = createHash('sha256').update(JSON.stringify(fields)).digest('hex')
  const findExisting = async () =>
    (
      await payload.find({
        collection: 'leasing-requests',
        overrideAccess: true,
        where: { idempotencyKey: { equals: idempotencyKey } },
        depth: 0,
        limit: 1,
      })
    ).docs[0]
  let existing
  try {
    existing = await findExisting()
  } catch {
    return Response.json(
      { error: 'Unable to save your request. Please try again or call our team.' },
      { status: 503 },
    )
  }
  if (existing)
    return existing.payloadHash === hash
      ? Response.json({ reference: existing.reference }, { status: 200 })
      : Response.json(
          { error: 'This request identifier was already used. Refresh the page.' },
          { status: 409 },
        )
  try {
    const address = process.env.VERCEL
      ? request.headers.get('x-real-ip') || 'unknown'
      : 'local-development'
    if (!(await consumeRequestSlot(payload, address)))
      return Response.json(
        { error: 'Too many requests. Please try again later or call our team.' },
        { status: 429, headers: { 'Retry-After': '900' } },
      )
    const project = (
      await payload.find({
        collection: 'projects',
        overrideAccess: false,
        where: {
          and: [
            { slug: { equals: fields.project } },
            { leasing: { equals: true } },
            { _status: { equals: 'published' } },
          ],
        },
        depth: 0,
        limit: 1,
      })
    ).docs[0]
    if (!project)
      return Response.json(
        { error: 'This project is not accepting leasing inquiries.' },
        { status: 400 },
      )
    if (fields.unit) {
      const unit = (
        await payload.find({
          collection: 'units',
          overrideAccess: false,
          where: {
            and: [
              { id: { equals: fields.unit } },
              { project: { equals: project.id } },
              { _status: { equals: 'published' } },
              { availability: { in: ['available', 'inquire'] } },
            ],
          },
          depth: 0,
          limit: 1,
        })
      ).docs[0]
      if (!unit)
        return Response.json(
          {
            error:
              'The selected residence is no longer accepting inquiries. Please choose the project instead.',
          },
          { status: 409 },
        )
    }
    const reference = `PH-${randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`
    const record = await payload.create({
      collection: 'leasing-requests',
      overrideAccess: true,
      data: {
        ...fields,
        project: project.id,
        idempotencyKey,
        payloadHash: hash,
        reference,
        status: 'new',
        notificationStatus: mailConfigured() ? 'pending' : 'not-configured',
      },
    })
    if (mailConfigured()) after(() => notifyLeasing(payload, record.id))
    return Response.json({ reference }, { status: 201 })
  } catch {
    // A racing retry may have won the unique idempotency key.
    const duplicate = await findExisting().catch(() => undefined)
    if (duplicate && duplicate.payloadHash === hash)
      return Response.json({ reference: duplicate.reference }, { status: 200 })
    payload.logger.error('Unable to save a leasing request.')
    return Response.json(
      { error: 'Unable to save your request. Please try again or call our team.' },
      { status: 503 },
    )
  }
}
