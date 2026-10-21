import { getPayload } from 'payload'
import config from '@payload-config'
import { timingSafeEqual } from 'node:crypto'
import { notifyLeasing, mailConfigured } from '@/leasing/notifications'
import { runPublishingJobs } from '@/forms/publishing'
import { notifyContact } from '@/leasing/contactNotifications'
export const runtime = 'nodejs'
export const maxDuration = 60
export async function GET(request: Request) {
  const expected = process.env.CRON_SECRET ? `Bearer ${process.env.CRON_SECRET}` : ''
  const actual = request.headers.get('authorization') || ''
  if (
    !expected ||
    Buffer.byteLength(actual) !== Buffer.byteLength(expected) ||
    !timingSafeEqual(Buffer.from(expected), Buffer.from(actual))
  )
    return Response.json({ error: 'Forbidden' }, { status: 403 })
  const payload = await getPayload({ config })
  await runPublishingJobs(payload)
  await payload.delete({
    collection: 'request-limits',
    overrideAccess: true,
    where: { expiresAt: { less_than: new Date().toISOString() } },
  })
  if (!mailConfigured()) return Response.json({ mail: 'not-configured' })
  const records = await payload.find({
    collection: 'leasing-requests',
    overrideAccess: true,
    depth: 0,
    limit: 5,
    where: {
      and: [
        { notificationStatus: { in: ['pending', 'failed', 'not-configured'] } },
        {
          or: [
            { nextAttemptAt: { exists: false } },
            { nextAttemptAt: { equals: null } },
            { nextAttemptAt: { less_than_equal: new Date().toISOString() } },
          ],
        },
      ],
    },
  })
  for (const record of records.docs) await notifyLeasing(payload, record.id)
  const contacts = await payload.find({
    collection: 'contact-requests',
    overrideAccess: true,
    depth: 0,
    limit: 5,
    where: {
      and: [
        { notificationStatus: { in: ['pending', 'failed', 'not-configured'] } },
        {
          or: [
            { nextAttemptAt: { exists: false } },
            { nextAttemptAt: { equals: null } },
            { nextAttemptAt: { less_than_equal: new Date().toISOString() } },
          ],
        },
      ],
    },
  })
  for (const contact of contacts.docs) await notifyContact(payload, contact.id)
  return Response.json({ processed: records.docs.length + contacts.docs.length })
}
