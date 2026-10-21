import type { Payload } from 'payload'
import { mailConfigured } from './notifications'

/** Contact messages remain saved independently of SMTP delivery and retry attempts. */
export async function notifyContact(payload: Payload, id: string) {
  const request = await payload.findByID({
    collection: 'contact-requests',
    id,
    depth: 0,
    overrideAccess: true,
  })
  if (request.notificationStatus === 'sent') return
  if (!mailConfigured()) {
    await payload.update({
      collection: 'contact-requests',
      id,
      overrideAccess: true,
      data: { notificationStatus: 'not-configured' },
    })
    return
  }
  let lockId: string
  try {
    lockId = (
      await payload.create({
        collection: 'request-limits',
        overrideAccess: true,
        data: { key: `contact-mail:${id}`, expiresAt: new Date(Date.now() + 300000).toISOString() },
      })
    ).id
  } catch {
    return
  }
  const attempts = (request.notificationAttempts || 0) + 1
  try {
    if (!request.teamNotifiedAt) {
      await payload.sendEmail({
        to:
          process.env.CONTACT_NOTIFY_EMAIL ||
          process.env.LEASING_NOTIFY_EMAIL ||
          'developer@globaltexusa.com',
        subject: `Contact inquiry ${request.reference}`,
        text: `Reference: ${request.reference}\nTopic: ${request.topic}\nName: ${request.name}\nEmail: ${request.email}\nPhone: ${request.phone || '-'}\n\n${request.message}`,
        messageId: `<${request.reference}-contact-team@patakholding.com>`,
      })
      await payload.update({
        collection: 'contact-requests',
        id,
        overrideAccess: true,
        data: { teamNotifiedAt: new Date().toISOString() },
      })
    }
    if (!request.customerNotifiedAt) {
      await payload.sendEmail({
        to: request.email,
        subject: `Your Patak Holdings inquiry ${request.reference}`,
        text: `Thank you for contacting Patak Holdings.\nYour reference is ${request.reference}. Our team will review your message and follow up using the details you provided.\n\nPatak Holdings\n+1 (305) 751 2343`,
        messageId: `<${request.reference}-contact-customer@patakholding.com>`,
      })
      await payload.update({
        collection: 'contact-requests',
        id,
        overrideAccess: true,
        data: { customerNotifiedAt: new Date().toISOString() },
      })
    }
    await payload.update({
      collection: 'contact-requests',
      id,
      overrideAccess: true,
      data: { notificationStatus: 'sent', notificationAttempts: attempts, nextAttemptAt: null },
    })
  } catch {
    await payload.update({
      collection: 'contact-requests',
      id,
      overrideAccess: true,
      data: {
        notificationStatus: 'failed',
        notificationAttempts: attempts,
        nextAttemptAt: new Date(
          Date.now() + Math.min(3600000, 60000 * 2 ** Math.min(attempts, 6)),
        ).toISOString(),
      },
    })
    payload.logger.warn('A contact notification failed; the inquiry remains saved for retry.')
  } finally {
    await payload
      .delete({ collection: 'request-limits', id: lockId, overrideAccess: true })
      .catch(() => payload.logger.warn('Contact notification lock cleanup will be retried.'))
  }
}
