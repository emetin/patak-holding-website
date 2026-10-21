import { getPayload } from 'payload'
import config from '@payload-config'
import { randomUUID } from 'node:crypto'
import { consumeRequestSlot } from '@/leasing/rateLimit'
import { getServerSideURL } from '@/utilities/getURL'
import type { ContactRequest } from '@/payload-types'
import { after } from 'next/server'
import { mailConfigured } from '@/leasing/notifications'
import { notifyContact } from '@/leasing/contactNotifications'
export const runtime = 'nodejs'
export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const allowed = [getServerSideURL(), new URL(request.url).origin]
  if (process.env.NODE_ENV === 'development') {
    allowed.push(`http://127.0.0.1:${new URL(request.url).port || '3000'}`)
    allowed.push('https://bookmark-alex-rules-kai.trycloudflare.com')
  }
  if (origin && !allowed.includes(origin))
    return Response.json({ error: 'Request origin is not allowed.' }, { status: 403 })
  if (!request.headers.get('content-type')?.includes('application/json'))
    return Response.json({ error: 'Use a JSON request.' }, { status: 415 })
  let input: Record<string, unknown>
  try {
    const body = await request.text()
    if (body.length > 10000)
      return Response.json({ error: 'Request is too large.' }, { status: 413 })
    input = JSON.parse(body)
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const text = (key: string) =>
    typeof input[key] === 'string' ? (input[key] as string).trim() : ''
  if (text('website'))
    return Response.json({ error: 'Unable to submit this request.' }, { status: 400 })
  const name = text('name'),
    email = text('email'),
    phone = text('phone'),
    topic = text('topic'),
    message = text('message')
  if (
    name.length < 2 ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 30 ||
    message.length < 10 ||
    message.length > 2000 ||
    !['Project information', 'Commercial property', 'Partnership', 'General inquiry'].includes(
      topic,
    )
  )
    return Response.json(
      { error: 'Check your name, email, topic and message (10–2,000 characters).' },
      { status: 400 },
    )
  try {
    const payload = await getPayload({ config })
    const address = process.env.VERCEL
      ? request.headers.get('x-real-ip') || 'unknown'
      : 'local-development'
    if (!(await consumeRequestSlot(payload, `contact:${address}`)))
      return Response.json(
        { error: 'Too many requests. Please call our team or try again later.' },
        { status: 429, headers: { 'Retry-After': '900' } },
      )
    const reference = `PH-${randomUUID().slice(0, 8).toUpperCase()}`
    const saved = await payload.create({
      collection: 'contact-requests',
      overrideAccess: true,
      data: {
        name,
        email,
        phone,
        topic: topic as ContactRequest['topic'],
        message,
        reference,
        status: 'new',
        notificationStatus: mailConfigured() ? 'pending' : 'not-configured',
      },
    })
    if (mailConfigured()) after(() => notifyContact(payload, saved.id))
    return Response.json({ reference }, { status: 201 })
  } catch {
    return Response.json(
      { error: 'Unable to save your inquiry. Please try again or call our team.' },
      { status: 503 },
    )
  }
}
